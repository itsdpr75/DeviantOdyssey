import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import electronPath from 'electron';

const timeoutMs = 45_000;
let nextCommandId = 0;

async function freePort() {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address();
  await new Promise((resolve) => server.close(resolve));
  return port;
}

async function waitForPage(port) {
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const pages = await response.json();
      const page = pages.find((candidate) => candidate.type === 'page' && candidate.url.includes('dist/index.html'));
      if (page) return page;
    } catch {
      // Chromium todavía está iniciando el puerto de depuración.
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error('No apareció la página de Deviant Odyssey en DevTools.');
}

function connect(webSocketUrl) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(webSocketUrl);
    socket.addEventListener('open', () => resolve(socket), { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
}

function command(socket, method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextCommandId;
    const timer = setTimeout(() => {
      socket.removeEventListener('message', onMessage);
      reject(new Error(`${method} agotó el tiempo.`));
    }, 30_000);

    function onMessage(event) {
      const message = JSON.parse(event.data);
      if (message.id !== id) return;
      clearTimeout(timer);
      socket.removeEventListener('message', onMessage);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    }

    socket.addEventListener('message', onMessage);
    socket.send(JSON.stringify({ id, method, params }));
  });
}

const port = await freePort();
const electron = spawn(electronPath, [`--remote-debugging-port=${port}`, '.'], {
  stdio: ['ignore', 'inherit', 'inherit'],
  env: { ...process.env, ELECTRON_ENABLE_LOGGING: '1' },
});

let stopping = false;
let gracefulCloseRequested = false;
function stop() {
  if (stopping || gracefulCloseRequested) return;
  stopping = true;
  if (electron.exitCode === null && electron.signalCode === null) electron.kill('SIGTERM');
}
const electronExited = new Promise((resolve) => electron.once('exit', resolve));
const forceStopTimer = setTimeout(stop, timeoutMs);

try {
  const page = await waitForPage(port);
  const socket = await connect(page.webSocketDebuggerUrl);
  const runtimeErrors = [];

  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') {
      const details = message.params.exceptionDetails;
      runtimeErrors.push(details.exception?.description ?? details.text);
    }
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      runtimeErrors.push(message.params.args.map((arg) => arg.value ?? arg.description).join(' '));
    }
  });

  await command(socket, 'Runtime.enable');
  const response = await command(socket, 'Runtime.evaluate', {
    expression: `new Promise((resolve) => {
      const started = performance.now();
      let readyAt = null;
      function inspect() {
        const now = performance.now();
        const panel = document.querySelector('#boot-panel');
        const state = panel?.dataset.state ?? 'missing';
        if (state === 'ready' && readyAt === null) readyAt = now;
        const readyLongEnough = readyAt !== null && now - readyAt >= 2000;
        if (state === 'error' || readyLongEnough || now - started > 25000) {
          resolve({
            state,
            status: document.querySelector('#render-status')?.textContent,
            detail: document.querySelector('#render-detail')?.textContent,
            diagnostics: document.querySelector('#runtime-info')?.textContent,
            hasWebGPU: Boolean(navigator.gpu),
          });
        } else {
          setTimeout(inspect, 100);
        }
      }
      inspect();
    })`,
    awaitPromise: true,
    returnByValue: true,
  });

  const result = response?.result?.value;
  if (response?.exceptionDetails || !result) {
    throw new Error(`No se pudo inspeccionar el renderer: ${JSON.stringify(response)}`);
  }

  try {
    const diagnostics = JSON.parse(result.diagnostics);
    result.graphics = diagnostics.graphics;
    result.frame = diagnostics.frame;
    delete result.diagnostics;
  } catch {
    runtimeErrors.push('El panel de diagnóstico no contiene JSON válido.');
  }
  result.controls = { pointerLock: false, moved: false, rotated: false };
  if (result.state === 'ready') {
    await command(socket, 'Input.dispatchMouseEvent', {
      type: 'mousePressed', x: 640, y: 400, button: 'left', clickCount: 1,
    });
    await command(socket, 'Input.dispatchMouseEvent', {
      type: 'mouseReleased', x: 640, y: 400, button: 'left', clickCount: 1,
    });
    await command(socket, 'Runtime.evaluate', {
      expression: 'new Promise((resolve) => setTimeout(resolve, 200))',
      awaitPromise: true,
    });

    const lockResponse = await command(socket, 'Runtime.evaluate', {
      expression: 'document.pointerLockElement === document.querySelector("#game-canvas")',
      returnByValue: true,
    });
    result.controls.pointerLock = Boolean(lockResponse?.result?.value);

    if (result.controls.pointerLock) {
      await command(socket, 'Input.dispatchMouseEvent', {
        type: 'mouseMoved', x: 700, y: 420, button: 'none', buttons: 0,
      });
      await command(socket, 'Runtime.evaluate', {
        expression: 'window.dispatchEvent(new KeyboardEvent("keydown", { code: "KeyW" }))',
      });
      await command(socket, 'Runtime.evaluate', {
        expression: 'new Promise((resolve) => setTimeout(resolve, 800))',
        awaitPromise: true,
      });
      await command(socket, 'Runtime.evaluate', {
        expression: 'window.dispatchEvent(new KeyboardEvent("keyup", { code: "KeyW" }))',
      });
      await command(socket, 'Runtime.evaluate', {
        expression: 'new Promise((resolve) => setTimeout(resolve, 1100))',
        awaitPromise: true,
      });
      const controlsResponse = await command(socket, 'Runtime.evaluate', {
        expression: 'document.querySelector("#runtime-info").textContent',
        returnByValue: true,
      });
      const current = JSON.parse(controlsResponse.result.value).frame;
      const before = result.frame;
      result.controls.moved = Math.hypot(
        current.position[0] - before.position[0],
        current.position[2] - before.position[2],
      ) > 0.15;
      result.controls.rotated = Math.abs(current.yaw - before.yaw) > 0.01;
      result.controls.positionBefore = before.position;
      result.controls.positionAfter = current.position;
      result.controls.yawBefore = before.yaw;
      result.controls.yawAfter = current.yaw;
      await command(socket, 'Runtime.evaluate', { expression: 'document.exitPointerLock()' });
    }
  }

  result.runtimeErrors = runtimeErrors;
  console.log(`\n[Smoke] ${JSON.stringify(result, null, 2)}`);

  if (
    result.state !== 'ready' ||
    !(result.frame?.fps > 0) ||
    !result.controls.pointerLock ||
    !result.controls.moved ||
    !result.controls.rotated ||
    runtimeErrors.length > 0
  ) {
    process.exitCode = 1;
  }

  gracefulCloseRequested = true;
  try {
    await command(socket, 'Page.close');
  } catch {
    gracefulCloseRequested = false;
  }
  socket.close();
} catch (error) {
  console.error(`[Smoke] ${error.stack || error}`);
  process.exitCode = 1;
} finally {
  clearTimeout(forceStopTimer);
  stop();
  await Promise.race([
    electronExited,
    new Promise((resolve) => setTimeout(resolve, 5_000)),
  ]);
  if (electron.exitCode === null && electron.signalCode === null) {
    electron.kill('SIGKILL');
    await electronExited;
  }
}

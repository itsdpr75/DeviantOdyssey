import { spawn } from 'node:child_process';
import electronPath from 'electron';

const host = '127.0.0.1';
const port = 5173;
const serverUrl = `http://${host}:${port}`;
const vite = spawn(
  process.execPath,
  ['node_modules/vite/bin/vite.js', '--host', host, '--port', String(port), '--strictPort'],
  { stdio: 'inherit', env: process.env },
);

let electron = null;
let closing = false;

function stopChildren() {
  if (closing) return;
  closing = true;
  if (electron && !electron.killed) electron.kill('SIGTERM');
  if (!vite.killed) vite.kill('SIGTERM');
}

async function waitForVite() {
  for (let attempt = 0; attempt < 150; attempt += 1) {
    if (vite.exitCode !== null) throw new Error('Vite se detuvo antes de iniciar Electron.');
    try {
      const response = await fetch(serverUrl);
      if (response.ok) return;
    } catch {
      // El servidor todavía está arrancando.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('Vite no respondió dentro del tiempo de espera.');
}

try {
  await waitForVite();
  electron = spawn(electronPath, ['.'], {
    stdio: 'inherit',
    env: { ...process.env, DEVIANT_DEV_SERVER_URL: serverUrl },
  });
  electron.on('exit', (code) => {
    stopChildren();
    process.exitCode = code ?? 0;
  });
} catch (error) {
  console.error(error);
  stopChildren();
  process.exitCode = 1;
}

vite.on('exit', () => {
  if (!closing) {
    if (electron && !electron.killed) electron.kill('SIGTERM');
    process.exitCode = 1;
  }
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    stopChildren();
    process.exitCode = 0;
  });
}

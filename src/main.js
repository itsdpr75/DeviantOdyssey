import { DeviantRender } from './engine/DeviantRender.js';

const canvas = document.querySelector('#game-canvas');
const panel = document.querySelector('#boot-panel');
const status = document.querySelector('#render-status');
const detail = document.querySelector('#render-detail');
const runtimeInfo = document.querySelector('#runtime-info');
const retryButton = document.querySelector('#retry-button');
const controlsHint = document.querySelector('#controls-hint');
const crosshair = document.querySelector('#crosshair');

let engine;
let latestStats = {};

function updateRuntimeInfo() {
  runtimeInfo.textContent = JSON.stringify(
    {
      runtime: window.deviantRuntime ?? 'solo disponible dentro de Electron',
      graphics: engine?.diagnostics ?? 'pendiente',
      frame: latestStats,
    },
    null,
    2,
  );
}

async function boot() {
  retryButton.hidden = true;
  panel.dataset.state = 'loading';
  status.textContent = 'Inicializando WebGPU…';
  detail.textContent = 'Comprobando adaptador gráfico';

  engine = new DeviantRender({
    canvas,
    onStatus(message) {
      status.textContent = message;
      detail.textContent = 'Three.js 0.187.0 // simulación fija 60 Hz';
    },
    onStats(stats) {
      latestStats = stats;
      detail.textContent = `${stats.fps} fps · ${stats.calls} draw calls · ${stats.triangles.toLocaleString('es-ES')} triángulos`;
      updateRuntimeInfo();
    },
    onLockChange(locked) {
      controlsHint.hidden = locked;
      crosshair.hidden = !locked;
      if (locked) canvas.focus();
    },
    onInputError(error) {
      controlsHint.hidden = false;
      crosshair.hidden = true;
      detail.textContent = `${error.message} Haz clic en la escena para reintentarlo.`;
    },
  });

  try {
    const diagnostics = await engine.initialize();
    panel.dataset.state = 'ready';
    detail.textContent = `${diagnostics.vendor} ${diagnostics.architecture}`.trim();
    updateRuntimeInfo();
    controlsHint.hidden = false;
    engine.start();

    if (import.meta.env.DEV) window.deviantRender = engine;
  } catch (error) {
    console.error('[DeviantRender] Fallo de inicialización:', error);
    panel.dataset.state = 'error';
    status.textContent = 'No se pudo iniciar DeviantRender';
    detail.textContent = error instanceof Error ? error.message : String(error);
    retryButton.hidden = false;
    controlsHint.hidden = true;
    crosshair.hidden = true;
    await engine.dispose();
  }
}

if (window.deviant) {
  window.deviant.getRuntimeInfo().then((info) => {
    window.deviantRuntime = info;
    updateRuntimeInfo();
  });
} else {
  updateRuntimeInfo();
}

retryButton.addEventListener('click', () => window.location.reload());
window.addEventListener('pagehide', () => void engine?.dispose(), { once: true });

if (import.meta.hot) {
  import.meta.hot.dispose(() => void engine?.dispose());
}

await boot();

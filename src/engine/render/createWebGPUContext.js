import * as THREE from 'three/webgpu';

export async function createWebGPUContext(canvas) {
  if (!navigator.gpu) {
    throw new Error(
      'WebGPU no está disponible. Comprueba Electron, el driver NVIDIA y la aceleración por hardware.',
    );
  }

  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
  if (!adapter) {
    throw new Error('No se encontró un adaptador WebGPU de alto rendimiento.');
  }

  const renderer = new THREE.WebGPURenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance',
  });
  await renderer.init();

  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.88;

  const info = adapter.info ?? {};
  return {
    renderer,
    diagnostics: {
      api: 'WebGPU',
      vendor: info.vendor || 'no expuesto',
      architecture: info.architecture || 'no expuesta',
      device: info.device || 'no expuesto',
      description: info.description || 'no expuesta',
    },
  };
}

# Estado del proyecto

Actualizado: 17 de diciembre de 2026.

## Completado

- Git inicializado en rama `main`; sin commits ni archivos staged.
- Node 26.13.1, pnpm 12.23.0, Electron 45.8.0 y Vite 8.4.4.
- Three 0.187.0 y dependencias principales instaladas sin peers inválidos.
- Repositorios Fast-SDF-AO, Sierra Water, Volume Renderer y RADIANT descargados con SHA verificado.
- Shell Electron seguro y escena diagnóstica WebGPU operativa.
- Controles WASD/ratón, pointer lock, Shift y colisiones básicas.
- Rig de iluminación revisado: focos cenitales, sombras PCF dinámicas, materiales rugosos y relleno difuso provisional.
- Migración completa a pnpm 12.23.0 con lockfile propio y políticas de supply chain verificadas.
- Reloj fijo, semillas derivadas, chunks cúbicos y controlador FPS con 14 pruebas unitarias.
- Build de producción generada correctamente.
- Smoke test real: ~60 fps, sombras activas, pointer lock, movimiento WASD y giro de ratón verificados, con 0 errores runtime en NVIDIA/Blackwell.
- Documentación inicial completa en `docs/`.

## Advertencias conocidas

- Vite informa de un chunk inicial de unos 824 kB minificados (224 kB gzip), principalmente Three/WebGPU. Se abordará code splitting cuando crezca la aplicación; no se oculta el aviso.
- Chromium emite una advertencia Vulkan/Wayland, pero la prueba renderiza con NVIDIA. Forzar X11 elimina el adaptador en este equipo; no hacerlo.
- Las fuentes no registry se gestionan con `vendor.lock.json` y commits fijados.
- `electron-winstaller` está denegado explícitamente en `pnpm-workspace.yaml`; no es necesario para Linux. Las skills de Drawcall permanecen sin aprobar.
- Hay dependencias transitivas deprecated del toolchain de empaquetado. Revisar al actualizar Electron Builder.

## No implementado todavía

- Menú funcional de mundos y persistencia.
- Generador arquitectónico, splines y streaming real.
- Físicas Rapier completas y controlador cinematográfico definitivo.
- GI, agua, POM, partículas, volúmenes y postprocesado TSL.
- Pipeline de assets, audio e inventario.
- Benchmarks de las GI candidatas.

## Siguiente paso recomendado

Fase 1: pool de workers, graybox mínimo con streaming y sustitución progresiva de las colisiones básicas por el controlador Rapier. En paralelo pueden prepararse benchmarks aislados de GI sin comprometer el bundle principal.

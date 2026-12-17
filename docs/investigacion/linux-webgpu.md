# WebGPU en Garuda Linux — resultado inicial

Fecha de prueba: 17 de diciembre de 2026.

## Entorno detectado

- `DISPLAY=:0`
- `WAYLAND_DISPLAY=wayland-1`
- Electron 45.8.0
- Chromium 156.0.8078.149
- Node del proceso Electron 24.24.0
- Adaptador WebGPU: vendor `nvidia`, arquitectura `blackwell`

## Resultado válido

Con la plataforma por defecto (Wayland), `pnpm smoke` completó:

- Estado `DeviantRender operativo`.
- WebGPU disponible y adaptador hardware NVIDIA/Blackwell.
- Aproximadamente 60 fps en la escena diagnóstica.
- Sombras estáticas, pointer lock, avance WASD y giro de ratón verificados en la versión actual.
- 0 pasos de simulación descartados.
- 0 excepciones o errores de consola JavaScript.
- Cierre controlado sin dejar Electron ejecutándose.

Estas cifras solo prueban el bootstrap sencillo; no son un benchmark de GI, mundo procedural o gameplay.

## Advertencias de plataforma

Chromium escribe una advertencia de que `--ozone-platform=wayland` no es compatible con Vulkan y sugiere X11. Sin embargo, la ejecución Wayland obtiene el adaptador NVIDIA y renderiza correctamente en la prueba.

Al forzar `--ozone-platform=x11` se produjo:

- `MESA-LOADER: failed to open dri: /usr/lib/gbm/dri_gbm.so: permission denied`.
- `No available adapters`.
- Fallo de inicialización de WebGPU.

**Decisión actual:** no forzar X11. Mantener la selección por defecto/Wayland y revisar la advertencia con futuras versiones de driver/Electron. No cambiar permisos de librerías del sistema ni instalar componentes globales para ocultarla.

## Limpieza del smoke test

La primera versión terminaba Electron abruptamente y podía dejar procesos o provocar cierres anómalos de GPU. La versión actual:

- Espera al menos dos segundos de ejecución en estado ready.
- Exige estadísticas de frames y ausencia de errores runtime.
- Usa `Page.close` mediante DevTools para cierre controlado.
- Espera la salida y solo utiliza señales como fallback.

No se capturan ni analizan imágenes durante la prueba.

# Pruebas y benchmarks

## Niveles

### Unitarias

Node `node:test` + `assert/strict`, sin framework adicional.

Actuales:

- Reloj fijo, acumulador, interpolación y límite tras pausas.
- Coordenadas cúbicas, negativos, origen y claves reversibles.
- Semillas derivadas por chunk, streams y reproducibilidad del PRNG.
- Controlador FPS: avance, sprint, diagonales normalizadas, colisión/deslizamiento y límites de mirada.

### Propiedades del generador

Cuando exista worldgen:

- Mismo hash para semilla y coordenadas independientemente del orden.
- Conectividad de rutas obligatorias.
- Puertos compatibles y ausencia de solapamientos no autorizados.
- Pendiente, altura y cápsula válidas.
- Costuras de splines/chunks.
- Estabilidad ante añadir streams de decoración.

Se probarán muchas semillas con fallos reproducibles e impresión de semilla/coordenada.

### Persistencia

- Round-trip de mundo, jugador, inventario y deltas.
- IDs estables.
- Migraciones de versión.
- Anomalías y variantes que no cambian al cargar.

### Gameplay

- Stacks, límites y recetas atómicas.
- Munición, recarga y daño.
- Guardado durante streaming.
- Muerte/reaparición sin duplicar entidades.

### Integración Electron

- Main/preload sin Node expuesto.
- Navegación externa bloqueada.
- Build `file://` capaz de arrancar.
- WebGPU real, no SwiftShader.
- Recuperación/control de errores de dispositivo cuando sea viable.

## Build y arranque

```bash
pnpm test
pnpm run build
pnpm start
# O validación automatizada de arranque/WebGPU y controles:
pnpm run smoke
```

La compilación no demuestra que WebGPU funcione. La prueba gráfica debe ejecutarse en el equipo real y revisar el panel Diagnóstico.

Resultado inicial verificado: NVIDIA/Blackwell, aproximadamente 60 fps y cero errores runtime. Con sombras y controles, el smoke también valida pointer lock, desplazamiento con W y giro de cámara. Es una escena de bootstrap, no una prueba de carga. Las advertencias Wayland/X11 están documentadas en `investigacion/linux-webgpu.md`.

## Benchmarks

Escenas fijas con semilla/cámara repetibles y resultados JSON en `artifacts/` (ignorados por Git). Registrar versión de Three, Electron, driver, GPU, resolución, preset y commit.

Medidas: mediana/p95/p99, 1% low, GPU timestamps, main thread, memoria y long tasks. Soak test de streaming de 30–60 minutos.

## Revisión visual sin visión del proveedor

No introducir capturas en el contexto del modelo ni intentar analizarlas directamente. Se pueden guardar para el usuario, comparar hashes/métricas automáticamente o procesarlas con OCR/modelo local para obtener texto. Los cambios de composición, iluminación o artefactos se validan con descripción del usuario.

## Criterios iniciales de aceptación

- `pnpm test` y `pnpm run build` exitosos.
- Sin dependencias inválidas en `pnpm list --depth=0`.
- DeviantRender llega a estado operativo con WebGPU hardware.
- No quedan workers, listeners o recursos GPU tras cerrar/cambiar de mundo.
- Ningún fallo procedural carece de semilla y coordenadas para reproducirlo.

# ADR-0001 — WebGPU y TSL como ruta principal

- Estado: **Aceptada**
- Fecha: 2026-12-17

## Contexto

POM, partículas compute, varias GI candidatas y NTC para Three utilizan WebGPU/TSL. Sierra Water, Volume Renderer y `postprocessing` están orientados a WebGL/GLSL. Mantener dos backends completos duplicaría shaders, pruebas y efectos.

## Decisión

Usar Three `0.187.0`, `WebGPURenderer` y TSL en Electron. WebGL2 será, como mucho, un fallback reducido posterior. El postprocesado principal usará TSL.

## Consecuencias

- Sierra Water se descompone y se adapta; no se integra su demo completa.
- Los volúmenes GLSL sirven como referencia para una implementación WebGPU.
- `pmndrs/postprocessing` no es dependencia principal.
- Speedball GI requiere banco aislado por sus peers actuales.
- Deben ofrecerse perfiles de calidad y diagnóstico explícito de adaptador.
- No se declara soporte de una escena hasta probarla en hardware real.

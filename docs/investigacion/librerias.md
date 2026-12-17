# Investigación de librerías

Fecha: 17 de diciembre de 2026. Las versiones se fijan para evitar actualizaciones accidentales.

## Stack instalado

| Paquete | Versión | Licencia declarada | Uso previsto |
| --- | ---: | --- | --- |
| `three` | 0.187.0 | MIT | WebGPU, TSL, escena y materiales. |
| `@drawcall/physics` | 0.20.0 | MIT | Objetos/contratos de física para Three. |
| `@drawcall/physics-rapier` | 0.20.0 | MIT | Backend Rapier. |
| `@dimforge/rapier3d-compat` | 0.21.0 | Apache-2.0 | WASM de física 3D. |
| `three-mesh-bvh` | 0.10.1 | MIT | Raycasts, generación y consultas aceleradas. |
| `@promontis/threejs-pom` | 0.1.0 | MIT | POM WebGPU/TSL para superficies cercanas. |
| `threejs-particles` | 0.1.0 | Apache-2.0 | Partículas GPU WebGPU. |
| `threejs-weathering` | 0.1.0 | Apache-2.0 | Humedad, daño y estados de material. |
| `omnitone` | 2.0.0 | Apache-2.0 | Ambisonics FOA/HOA sobre Web Audio. |
| `maath` | 0.10.8 | MIT | Utilidades matemáticas selectivas. |
| `three-ntc` | 0.2.0 | MIT | Experimento NTC/TSL. |
| `electron` | 45.8.0 | MIT | Shell de escritorio. |
| `vite` | 8.4.4 | MIT | Desarrollo y bundling. |
| `electron-builder` | 26.18.0 | MIT | Empaquetado. |

`threejs-particles` exige Three `>=0.186`; weathering también y declara React/R3F como peers opcionales. No se instala React intencionadamente como framework de aplicación.

## Fuentes vendorizadas

Commits exactos en `vendor.lock.json`:

| Repositorio | Commit | Motivo |
| --- | --- | --- |
| `wrong-nebula/Fast-SDF-AO` | `78811c3b223273c4866ca6bda732567106ceafcb` | SDF AO/GI, WebGPU/TSL y bake. |
| `rehan/sierra-water` | `263fa89ec0531773bd45fc50d42858929b2a5e01` | Hidrología y shading de agua. |
| `Donitzo/three.js-volume-renderer` | `5bce88363582e5ac6f70b167f08a798d8094312e` | Raymarching y volúmenes. |
| `wrong-nebula/radiant` | `43784223b520773c5ed17c0d76a6a6abcbb82d37` | GI neuronal experimental. |

`vendor/` no se versiona. Los clones conservan sus licencias y notices. La instalación usa pnpm 12 con `pnpm-lock.yaml` y políticas de cadena de suministro; las fuentes externas se sincronizan mediante Git explícito y commits fijados.

## Incompatibilidades y hallazgos

### Speedball GI

`speedball-gi@0.8.0`:

- Three `>=0.185.0 <0.187.0`.
- `three-mesh-bvh >=0.9.11 <0.10.0`.
- WebGPU, sin fallback WebGL.

No se instala con `--force` ni `--legacy-peer-deps`. El showcase útil es `norio/speedball-gi`; el upstream enlazado es `cl0nazepamm/speedball`. Se evaluará en un workspace aislado o cuando exista una versión compatible.

### Sierra Water

El README de referencia describe WebGL2 y Three r180. `createSierra()` posee canvas, cámara, escena y render passes. No es un material independiente. Se reutilizarán algoritmos concretos (`hydro.js`, probes) y se adaptará la superficie, no la demo completa. Código MIT; arte/capturas originales CC BY 4.0 y assets de terceros con notices propios.

### Volume Renderer

El repositorio real localizado es `Donitzo/three.js-volume-renderer`, no un paquete npm `three.js-volume-render`. Usa GLSL, `ShaderMaterial`, atlas 3D y depth testing. Algunos assets de su demo tienen licencias CC BY-NC: no se copiarán al juego. Se usa como referencia técnica, no como paquete runtime directo.

### RADIANT

`three-radiant-gi` aparece como `private: true` y fija Three `0.187.0`. Usa WebGPU/WGSL/TSL y pesos de modelo. Sus mediciones de demo no garantizan rendimiento o calidad en un mundo procedural. No se detectó `LICENSE`/`COPYING` en la raíz del commit descargado: se mantiene solo como referencia local y no se redistribuye ni integra en producción hasta aclarar permisos.

### Fast-SDF-AO

El paquete declara MIT, Three `>=0.170`, entry points WebGL/WebGPU/TSL y baker. El benchmark debe considerar bake por chunk, memoria, objetos dinámicos y relights. Se fija el commit, no una rama flotante.

### Postprocessing

`postprocessing@6.39.6` declara peer Three `>=0.168 <0.188`, pero su documentación y ejemplos usan `WebGLRenderer`. No se incorpora al stack WebGPU principal sin prueba. El pipeline principal usa TSL.

### Audio

- Omnitone: ambisonics y binaural rendering, Apache-2.0, versión 2.0.0.
- Resonance Audio Web SDK: archivado el 19 de abril de 2026. Diferido.
- Web Audio `PannerNode`: mejor base para fuentes puntuales; Omnitone no sustituye todo el motor de audio.

### NTC

La tecnología recordada es NVIDIA RTX Neural Texture Compression. El SDK oficial trabaja con D3D12/Vulkan; `three-ntc` implementa una variante para Three/TSL. NTC on-sample consume shader; on-load no implica el mismo ahorro VRAM. KTX2/Basis sigue siendo baseline.

### Partículas y weathering

`threejs-particles` utiliza compute WebGPU; en WebGL sus sistemas se ocultan. Weathering incluye clima de superficie que no se usará, pero aporta estados de material. Evaluar el peso de dependencias transitivas antes de integrarlo en producción.

## Assets y condiciones

- Poly Haven: assets CC0; API con User-Agent único y atribución cuando se integra en software. Términos consultados en `https://github.com/Poly-Haven/Public-API/blob/master/ToS.md`.
- ambientCG: assets CC0 y API v3 documentada en `https://docs.ambientcg.com/api/v3/`.
- Megascans: biblioteca local del usuario; importación por ruta y auditoría de licencia, sin asumir una API pública.

## Fuentes primarias

- `https://github.com/wrong-nebula/Fast-SDF-AO`
- `https://git.patch.gg/rehan/sierra-water.git`
- `https://github.com/Donitzo/three.js-volume-renderer`
- `https://github.com/wrong-nebula/radiant`
- `https://github.com/norio/speedball-gi`
- `https://github.com/GoogleChrome/omnitone`
- `https://github.com/resonance-audio/resonance-audio-web-sdk`
- `https://github.com/bhouston/three-ntc`
- `https://github.com/NVIDIA-RTX/RTXNTC`
- `https://polyhaven.com/license` y `https://polyhaven.com/our-api`
- `https://docs.ambientcg.com/license/`

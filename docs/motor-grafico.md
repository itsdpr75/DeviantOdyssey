# Motor gráfico

## Backend

DeviantRender usa `THREE.WebGPURenderer`, TSL y Three `0.187.0` fijado. El bootstrap solicita explícitamente un adaptador de alto rendimiento y muestra diagnósticos de vendor/arquitectura cuando el navegador los expone. No se acepta silenciosamente un adaptador software como validación de rendimiento.

WebGL2 se considera fallback reducido y posterior, no una segunda rama equivalente desde el inicio.

## Escena diagnóstica actual

La escena inicial valida:

- Inicialización WebGPU dentro del renderer.
- Materiales `MeshStandardNodeMaterial` y `MeshBasicNodeMaterial`.
- Hormigón, columnas bicolor, pintura y cartel emisor.
- Luces frías, sodio y fluorescente con parpadeo determinista.
- Luminarias con carcasa y emisión visible; tres focos cenitales con conos amplios para evitar lavados laterales incoherentes.
- Sombras PCF dinámicas durante el diagnóstico, sin point lights ni shadow cubemaps. Se revisan bias, normal bias y resolución antes de volver a cachearlas.
- Materiales no metálicos de alta rugosidad y exposición reducida para evitar especular excesivo.
- Relleno Hemisphere/Ambient provisional para techo y paredes, sin especular directo; será sustituido gradualmente por GI local.
- Escena cerrada, cartel montado en pared y columnas con colisión.
- Controles WASD/ratón, Shift para correr y pointer lock.
- Niebla exponencial básica.
- Reloj fijo de 60 Hz y métricas de draw calls/triángulos.

No representa el render final ni incorpora todavía GI, POM, agua o postprocesado. El relleno ambiental actual es una aproximación temporal para hacer legible la escena cerrada, no la solución de iluminación indirecta definitiva.

## Pipeline previsto

Orden conceptual, sujeto al benchmark:

1. Scene pass con color HDR, profundidad, normales y velocidad.
2. AO/GI seleccionada.
3. Volúmenes y composición de agua cuando corresponda.
4. TRAA/TAA.
5. Bloom selectivo.
6. Exposure, tone mapping y color grading.
7. Lente, croma, ruido, VHS y artefactos digitales.
8. UI DOM separada.

Canvas MSAA queda desactivado si TRAA lo sustituye. Los buffers intermedios usan HDR donde sea necesario para evitar banding en escenas oscuras.

## Iluminación global

Se evaluará una solución principal con la misma escena: túnel oscuro, sala grande, conexión vertical, linterna, luz parpadeante y agua.

| Candidata | Motivo | Riesgo |
| --- | --- | --- |
| Fast-SDF-AO & GI | Chunks estáticos permiten bake SDF; WebGPU/TSL y WebGL2. | Bakes, memoria y actualización de luces/geometría por chunk. |
| Speedball GI | DDGI world-space y geometría/luces dinámicas. | Versión actual incompatible con Three 0.187 y BVH 0.10; evaluación aislada. |
| RADIANT | GI sin bake, WebGPU/WGSL y actualización presupuestada. | Experimental, generalización y coste de inferencia/tokens. |

Ninguna se integra como definitiva sin medir fuga de luz, tiempo de convergencia, linterna, objetos dinámicos y coste a 1080p.

Fallback de calidad: AO más iluminación indirecta simplificada/probes. Las zonas oscuras no deben recibir luz ambiental por conveniencia técnica.

## Luces y visibilidad

- Manager de luces por importancia, cercanía y portales.
- Número limitado de luces con sombra.
- Emisores pequeños sin luz real asociada cuando su aportación sería insignificante.
- Culling por frustum, distancia, chunks y celdas/portales.
- Instancing de repetidos y merge estático por material/chunk.
- Rebuild de GI y BVH presupuestado, nunca masivo en un frame.

## Agua

Sierra Water se conserva como referencia, no como drop-in. Su demo es WebGL2/r180 y controla canvas/cámara/passes. Se estudiará reutilizar hidrología, corrientes y probes, adaptando la superficie a TSL.

Capas previstas:

- Superficie con flow, olas y normales.
- Reflexión/refracción y absorción según profundidad.
- Espuma y salpicaduras selectivas.
- Corriente como volumen de fuerza simplificado.
- Interacción con linterna y materiales mojados.

No se simulará todo el cauce con fluido completo.

## Volúmenes y partículas

El renderer Donitzo sirve como referencia GLSL para atlas, raymarching y depth testing. La integración principal debe ser WebGPU/TSL.

- Niebla global analítica barata.
- Volúmenes locales con depth-aware y resolución controlada.
- `threejs-particles` para humo, llamas, chispas, polvo y spray.
- `threejs-weathering` solo para humedad, daño, quemado, ceniza y estados útiles bajo tierra.

## POM y LOD

`@promontis/threejs-pom` requiere WebGPU/TSL. El coste se limita mediante:

- POM cerca, normal mapping a media distancia y material simplificado lejos.
- Histéresis para evitar popping.
- Profundidad y pasos reducidos en ángulos rasantes.
- Geometría real en bordes/siluetas.
- Cápsula, near plane y offsets bodycam coherentes para evitar proximidad extrema.

Experimentos posteriores: march adaptativo, bisección/secante, cone-step mapping y corrección de profundidad. No se bloquea el vertical slice por inventar un POM nuevo.

## Texturas

Baseline KTX2/Basis con mipmaps y transcodificación GPU. Se estudiará `three-ntc` contra KTX2 midiendo VRAM, calidad, ALU y carga. Los 16 GB de la RTX 5070 Ti hacen que NTC sea optimización posterior, no requisito inicial.

Texturas no cuadradas de ambientCG conservan aspecto y escala física mediante UV, sin deformarlas.

## Postprocesado

`pmndrs/postprocessing` está documentado alrededor de `WebGLRenderer`; no se presupone compatible con la rama principal. La ruta WebGPU utiliza TSL y passes de Three salvo prueba específica que justifique otra integración.

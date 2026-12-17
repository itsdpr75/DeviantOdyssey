# Rendimiento

## Equipo y objetivo

Referencia: **RTX 5070 Ti 16 GB, i5-12400, 32 GB DDR4, Garuda Linux kernel zen**. Objetivo inicial: 1920×1080, 60 fps, bodycam/VHS sutil y escena de estrés representativa.

No se promete 60 fps únicamente por la potencia de GPU. Deben medirse frame time, hitches de streaming, compilación de shaders, física e IA.

## Métricas

- CPU y GPU por sistema.
- Mediana, p95, p99 y 1% low.
- Tiempo de generación por chunk y tamaño de colas.
- Draw calls, triángulos y luces con sombra.
- VRAM/RAM y recursos tras descargas.
- Tiempo de subida a GPU y compilaciones.
- Frames perdidos y pasos de simulación descartados.

El HUD actual muestra fps aproximados, draw calls, triángulos y pasos descartados. Las métricas GPU con timestamp se añadirán en el banco de pruebas.

## Riesgos principales

### CPU/main thread

- Draw calls y demasiados objetos JS.
- Generación síncrona.
- Subidas masivas a GPU.
- IA activa fuera del entorno.
- Física de chunks lejanos.
- Serialización o copias grandes de buffers.

### GPU

- GI y fugas de luz.
- Volúmenes y overdraw de partículas.
- Demasiadas luces/sombras.
- POM cercano en grandes superficies.
- Agua con passes duplicados.
- Postprocesado HDR y ancho de banda.

## Estrategia

- Chunks cúbicos con streaming e histéresis.
- Pool de 3–5 workers inicial, ajustado por benchmark.
- Transferables en lugar de copias.
- Culling por celdas/portales además de frustum/distancia.
- Instancing y merge por material/chunk.
- LOD de geometría, materiales y partículas.
- POM solo cerca; normal mapping después.
- Presupuesto de luces y sombras por importancia.
- Actualizaciones de GI/SDF distribuidas entre frames.
- Shaders precalentados durante cargas controladas.
- Resolución dinámica como calidad opcional, no para ocultar problemas estructurales.

## Memoria

Los 16 GB VRAM no eliminan la necesidad de streaming. Se establecerán presupuestos después del primer benchmark. Toda descarga libera geometría, render targets, texturas no compartidas, cuerpos físicos y nodos de audio de forma explícita.

KTX2 es el baseline. NTC se pospone hasta demostrar una ventaja real en VRAM sin perder el objetivo de frame time.

## Escenas de benchmark

1. **Parking frío:** columnas, señales, POM y muchas repeticiones.
2. **Túnel curvo:** luces coloreadas, GI, partículas y visibilidad portal.
3. **Cruce agua/carretera:** dos niveles, reflejos, niebla y pasarela.
4. **Combate:** arma, decals, física, humano, entidad, fuego y humo.
5. **Streaming:** recorrido continuo arriba/abajo durante 30–60 minutos.

## Calidad y accesibilidad

Presets de render separados de efectos de cámara. Reducir VHS, parpadeo o movimiento no debe cambiar la visibilidad jugable ni revelar/ocultar amenazas de forma distinta.

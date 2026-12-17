# ADR-0003 — Rutas 3D, splines y sweeps

- Estado: **Aceptada**
- Fecha: 2026-12-17

## Contexto

Hay túneles y pasillos curvos, rampas, cambios de rasante y cruces diagonales. Las splines arbitrarias sin planificación producirían intersecciones y espacios intransitables.

## Decisión

Generar primero una ruta sobre rejilla 3D con restricciones; suavizarla con una spline; remuestrear por longitud de arco; barrer perfiles con parallel transport frames; validar geometría y colisiones.

## Consecuencias

- Más segmentos en curvas y menos en rectas.
- UV basadas en distancia recorrida.
- Intersecciones y bifurcaciones como módulos explícitos.
- Cruces permitidos con suficiente separación vertical.
- Costuras deterministas entre chunks.
- La misma estrategia sirve para carretera, mantenimiento y agua con perfiles distintos.

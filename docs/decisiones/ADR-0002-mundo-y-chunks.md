# ADR-0002 — Mundo mixto y chunks cúbicos

- Estado: **Aceptada**
- Fecha: 2026-12-17

## Contexto

Se busca un mundo muy grande, procedural en tres ejes y con transiciones directas entre tipos de lugares. Los biomas estancos y la generación solo descendente contradirían la visión.

## Decisión

Usar un grafo 3D conectado, complejos anclados y gramáticas de transición. Los chunks son cúbicos y uniformes, indexados `(cx, cy, cz)`, con streaming independiente para render, física e IA. La semilla y las coordenadas determinan cada resultado sin depender del orden de carga.

## Consecuencias

- Los parkings pueden ocupar múltiples chunks y plantas.
- Se genera hacia `+Y` y `-Y`.
- Las estructuras que cruzan chunks necesitan ancla y bordes coherentes.
- Se requiere floating origin si las distancias lo justifican.
- La persistencia guarda deltas, no el mundo entero.
- El tamaño definitivo del cubo se decide por benchmark; 16 m es el punto de partida experimental.

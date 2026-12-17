# Documentación de Deviant Odyssey

Esta documentación recoge el diseño acordado y distingue decisiones aceptadas de hipótesis que deben validarse con prototipos. La fuente de verdad ejecutable es el código; los cambios de arquitectura deben reflejarse aquí.

## Lectura recomendada

1. [Visión y alcance](vision.md)
2. [Arquitectura de DeviantRender](arquitectura.md)
3. [Generación de mundos](generacion-mundos.md)
4. [Dirección artística, iluminación y cámara](direccion-artistica.md)
5. [Motor gráfico](motor-grafico.md)
6. [Gameplay, inventario y terror](gameplay.md)
7. [Audio](audio.md)
8. [Pipeline de assets](pipeline-assets.md)
9. [Rendimiento](rendimiento.md)
10. [Pruebas y benchmarks](pruebas.md)
11. [Roadmap](roadmap.md)

## Investigación y decisiones

- [Compatibilidad de librerías](investigacion/librerias.md)
- [WebGPU en Garuda Linux](investigacion/linux-webgpu.md)
- [Estado actual del proyecto](estado.md)
- [ADR-0001: WebGPU y TSL](decisiones/ADR-0001-webgpu.md)
- [ADR-0002: mundo mixto y chunks cúbicos](decisiones/ADR-0002-mundo-y-chunks.md)
- [ADR-0003: rutas 3D y splines](decisiones/ADR-0003-splines.md)
- [ADR-0004: Electron seguro y JavaScript](decisiones/ADR-0004-electron-javascript.md)

## Convenciones

- **Aceptada**: decisión que guía la implementación actual.
- **Propuesta**: dirección preferida pendiente de validación.
- **Experimental**: librería o técnica que no puede bloquear el vertical slice.
- **Diferida**: fuera del MVP, pero registrada para no perder contexto.

Fecha de la investigación inicial: **17 de diciembre de 2026**. Las versiones y condiciones de terceros deben revisarse al actualizar dependencias o incorporar assets.

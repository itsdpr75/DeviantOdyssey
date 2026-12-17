# ADR-0004 — Electron seguro y JavaScript sin framework

- Estado: **Aceptada**
- Fecha: 2026-12-17

## Contexto

El juego usa Electron y Three.js, pero no una aplicación web/framework convencional. Se necesita Node para tooling, empaquetado y operaciones locales sin exponerlo al mundo 3D.

## Decisión

JavaScript ESM, HTML/CSS/DOM vanilla y Vite como herramienta. Electron se divide en main, preload y renderer con `contextIsolation`, sandbox y `nodeIntegration: false`. IPC expone operaciones concretas.

## Consecuencias

- No React, TypeScript ni framework UI.
- Main/preload usan CommonJS de forma acotada.
- El renderer no accede directamente a filesystem.
- Los assets se empaquetan localmente.
- Los mundos se guardarán mediante IPC específico con validación y rutas controladas.

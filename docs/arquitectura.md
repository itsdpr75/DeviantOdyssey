# Arquitectura de DeviantRender

## Separación de responsabilidades

```text
Deviant Odyssey (juego)
├── Gameplay, inventario, IA, progresión y contenido
└── DeviantRender (motor)
    ├── Core: tiempo, eventos, configuración y lifecycle
    ├── Render: WebGPU/TSL, materiales, luces y postprocesado
    ├── World: semillas, grafos, chunks, streaming y workers
    ├── Physics: Rapier y controlador de personaje
    ├── Audio: Web Audio, Omnitone y zonas acústicas
    ├── Assets: loaders, cachés y manifiestos
    ├── Persistence: mundos, cambios y migraciones
    └── Debug: métricas, semillas y visualización del mundo
```

`src/engine/` no debe importar sistemas de `src/game/`. El motor puede ofrecer eventos y contratos; el juego decide reglas, contenido y balance.

## Procesos Electron

### Main (`electron/main.cjs`)

- Ciclo de vida de ventanas.
- Carga del origen Vite en desarrollo o `dist/index.html` en producción.
- IPC estrecho para información del runtime y, posteriormente, operaciones de guardado.
- Bloqueo de navegación no prevista y apertura externa controlada.

### Preload (`electron/preload.cjs`)

Expone una API mínima mediante `contextBridge`. No se expone filesystem, `ipcRenderer`, Node ni una interfaz IPC genérica.

### Renderer (`src/`)

- Canvas WebGPU, DOM de UI y workers.
- Sin `nodeIntegration`, con sandbox y `contextIsolation`.
- Sin descargas remotas de assets durante gameplay.

## Lenguaje y build

- Aplicación y herramientas: JavaScript ESM.
- Main/preload: CommonJS por simplicidad de Electron.
- Vite solo como servidor de desarrollo y bundler.
- HTML/CSS/DOM vanilla para menús, HUD e inventario.
- Node 26 fijado en `.nvmrc` para reproducibilidad.
- Dependencias con versiones exactas, pnpm 12 y `pnpm-lock.yaml`.

Las librerías pueden contener TypeScript, Rust o WASM internamente; el proyecto no incorpora TypeScript propio.

## Bucle de ejecución

La simulación trabaja a **60 Hz fijos**, con acumulador, límite de pasos por frame e interpolación visual. Una pausa no puede desencadenar una espiral de recuperación. `FixedStepClock` implementa esta base.

Orden conceptual por frame:

1. Leer input.
2. Ejecutar cero o más pasos fijos de gameplay/física.
3. Consumir resultados de workers y presupuestar subidas GPU.
4. Actualizar cámara, audio y efectos dependientes del frame.
5. Renderizar escena y postprocesado.
6. Actualizar diagnósticos sin leer GPU síncronamente.

## Estados de un chunk

```text
ausente → descriptor → generando → listo para GPU → residente
                                      ├─ visible
                                      ├─ física activa
                                      ├─ IA activa
                                      └─ hibernado
residente → pendiente de descarga → ausente
```

Render, física e IA tienen radios y presupuestos distintos. La histéresis evita cargas y descargas repetidas al cruzar una frontera.

## Paralelismo

- Pool inicial estimado de 3–5 workers en el i5-12400.
- Workers para worldgen, meshing, rutas, SDF y navegación.
- Main thread para input, física cercana, llamadas WebGPU y presentación.
- `ArrayBuffer` transferibles y datos orientados a arrays.
- IDs de trabajo y versión de chunk para descartar respuestas obsoletas.
- WASM solo donde el profiling justifique su uso; Rapier ya lo utiliza.
- No crear workers por chunk ni llenar todos los hilos lógicos sin medir.

## Persistencia

Cada mundo contiene semilla, versión del generador, ajustes, jugador y deltas por chunk. No se serializa el mundo entero. Los IDs de entidades derivan de semilla, ancla y coordenadas para sobrevivir a la regeneración.

La versión del generador forma parte del guardado. Los cambios incompatibles requieren migración explícita o un mundo nuevo, nunca una alteración silenciosa de zonas ya visitadas.

## Recursos y lifecycle

Todo sistema que reserve GPU, workers, audio, listeners o física expone `dispose()`. La descarga de chunks comparte geometría y materiales mediante cachés con referencias, evitando tanto fugas como liberaciones en uso.

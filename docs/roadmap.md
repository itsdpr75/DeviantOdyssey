# Roadmap

El motor se desarrolla primero, pero no como proyecto genérico aislado. Cada fase produce algo ejecutable y termina en una vertical slice que combina rendering, mundo, físicas, audio y gameplay.

## Fase 0 — Bootstrap e investigación — EN CURSO

- [x] Repositorio Git inicializado, sin commit.
- [x] Electron, Vite y JavaScript ESM.
- [x] Three.js/WebGPU y escena diagnóstica.
- [x] Dependencias principales fijadas.
- [x] Fuentes de referencia en `vendor/` con commits.
- [x] Documentación inicial del diseño acordado.
- [x] Pruebas de reloj, semillas y chunks cúbicos.
- [x] Verificación de arranque WebGPU y frames en el equipo real.
- [ ] Benchmarks aislados de GI, agua, volúmenes y POM.

**Salida:** aplicación que arranca con WebGPU real y decisiones de compatibilidad confirmadas.

## Fase 1 — Núcleo del motor

- [x] Input WASD/ratón, pointer lock, Shift y cámara FPS con colisiones básicas.
- [ ] Ventana de mundos y configuración local.
- [ ] Cargadores GLTF/KTX2 y materiales base.
- [ ] Pool de workers y streaming mínimo.
- [ ] Diagnóstico de CPU/GPU, shaders y memoria.
- [ ] Escena reproducible por semilla.

**Salida:** recorrido manual por una escena estática estable.

## Fase 2 — Graybox procedural

- Grafo mixto y anclas deterministas.
- Chunks cúbicos en tres ejes.
- Parking irregular, mantenimiento, carretera y colector inicial.
- Rutas 3D, splines y sweeps.
- Cápsula, rampas, escaleras y colisiones.
- Validación de conectividad sobre muchas semillas.

**Salida:** parking de varias plantas con rutas hacia arriba/abajo, curvas y retorno en bucle.

## Fase 3 — Vertical slice visual

- Elección de GI mediante benchmark.
- Iluminación por circuitos y oscuridad real.
- Señales emisoras, fotoluminiscentes y retrorreflectantes.
- Bodycam/VHS sutil.
- Agua, niebla, partículas y POM con LOD.
- Audio posicional, reverberación y música ambiental escasa.
- Objetivo 1080p60 medido en escena de estrés.

**Salida:** trayecto visual completo con una falsa salida y repetición persistente.

## Fase 4 — Combate e interacción

- Arma de fuego: disparo, recarga, recoil, dispersión, munición y daño.
- Impactos, decals y props físicos.
- Puertas, contenedores, botín e interacción.
- Granada o molotov.
- Un humano y una entidad con comportamientos diferenciados.

**Salida:** encuentro completo sin placeholders de input o daño.

## Fase 5 — Supervivencia e inventario

- Cuadrícula, stacks, filtros y panel de detalles.
- Recursos, curación, munición y arrojadizos.
- Recetas y crafteo.
- Guardado de inventario, entidades y deltas del mundo.
- Muerte y reaparición.

**Salida:** bucle de exploración → botín → preparación → riesgo → guardado.

## Fase 6 — Expansión y producción

- Metro, garajes privados, servicios urbanos, minas y catacumbas.
- Más conexiones imposibles y motivos recurrentes.
- Facciones humanas y variedad de entidades.
- Navegación local, enlaces verticales, vista, oído y cobertura.
- Progresión y balance procedural.
- Optimización, soak tests y empaquetado.

## Puertas de calidad

Ninguna fase se considera terminada solo porque compile. Debe superar pruebas funcionales, estabilidad de recursos y, cuando afecte al render, benchmark en la RTX 5070 Ti con WebGPU real.

# Audio

## Objetivo

El audio debe construir espacio, orientación y tensión sin actuar como detector infalible de enemigos. La ventilación, el agua, la electricidad y la estructura pueden sostener largos periodos sin música.

## Arquitectura prevista

- Web Audio API como base.
- `PannerNode`/HRTF para fuentes puntuales mono.
- Omnitone para campos ambisónicos FOA/HOA reales.
- Buses separados para música, ambiente, SFX, UI y grabación/VHS.
- `ConvolverNode` o estrategia equivalente para respuestas por tipo de espacio.
- Filtros, ganancia y envíos de reverb para oclusión y transiciones por portales.
- Actualización de listener con cámara y floating origin sincronizados.

Resonance Audio Web SDK está archivado desde el 19 de abril de 2026; no es la dependencia principal. Omnitone 2.0.0 se mantiene instalado para su propósito específico.

## Material proporcionado

Inventario inicial de `music/`, consultado solo mediante metadatos el 17 de diciembre de 2026:

| Archivo | Formato/canales | Duración aproximada | Observación técnica |
| --- | --- | ---: | --- |
| `ambient-tuneles.wav` | PCM32 estéreo, 44.1 kHz | 9:06 | ~193 MB; generar versión runtime optimizada. |
| `Cave.ogg` | Vorbis estéreo, 44.1 kHz | 1:00 | Ya comprimido. |
| `cave-temple-atmo-orchestral-drone-thriller-9357_mp3cut.net.ogg` | Vorbis estéreo, 48 kHz | 0:46 | Ya comprimido. |
| `cave-with-ambience-275424_mp3cut.net.ogg` | Vorbis estéreo, 44.1 kHz | 1:13 | Ya comprimido. |
| `creepy-atmosphere-145465_1.ogg` | Vorbis estéreo, 44.1 kHz | 1:29 | Ya comprimido. |
| `REPULSIVE - Akane's Regret … .ogg` | Vorbis estéreo, 44.1 kHz | 4:53 | Verificar fuente y licencia real. |
| `REPULSIVE - I'll Hide My Scars … .opus` | Opus estéreo, 48 kHz | 3:22 | Verificar fuente y licencia real. |
| `ruido-blanco.wav` | PCM32 estéreo, 48 kHz | 0:21 | ~8.2 MB; candidato a ruido procesado o fuente procedural. |
| `specter-howling-428201.ogg` | Vorbis mono, 44.1 kHz | 0:11 | Adecuado técnicamente para fuente puntual. |

No se ha valorado el contenido sonoro ni se ha modificado ningún archivo.

## Organización futura

- Originales preservados fuera del pipeline destructivo.
- `music`, `ambience`, `sfx` e `impulses` separados.
- Manifiesto con procedencia, licencia, duración, canales, sample rate, loudness y loops.
- OGG/Opus existentes no se recomprimen sin necesidad.
- WAV grandes se mantienen como fuente y se generan versiones Opus/Vorbis apropiadas.

Las pistas estéreo no se etiquetan como ambisónicas. Omnitone solo recibe contenido multicanal compatible; un upmix estéreo no se presenta como audio 3D real.

## Música y tensión

- Crossfades y capas, sin reinicios obvios.
- Silencio musical frecuente.
- Música no diegética separada de ambiente posicional.
- Zumbidos de reactancia sincronizados con luces.
- Ruido VHS/cinta en bus propio y a volumen contenido.
- No asociar siempre un esting musical a una aparición.

## Pruebas futuras

- Continuidad de loops y ausencia de clics.
- Oclusión entre espacios y plantas.
- Estabilidad al descargar chunks.
- Suspensión/reanudación por autoplay y foco de ventana.
- Ausencia de nodos huérfanos tras cambiar de mundo.

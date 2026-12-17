# Pipeline de assets

## Principios

- Assets locales, curados y versionados mediante manifiestos.
- Sin descargas durante gameplay.
- Originales preservados y fuera de Git salvo decisión explícita.
- Procedencia y licencia registradas antes de distribuir.
- Prioridad: **Poly Haven → ambientCG → Megascans local**.
- Estructura procedural; fotogrametría para detalle, no para construirlo todo.

## Poly Haven

Los assets son CC0. La API pública tiene condiciones propias:

- `User-Agent` único identificable por aplicación.
- Atribución visible si se integra la API viva en software para presentar contenido.
- Uso razonable del servicio.

El importador usará un identificador como `DeviantOdyssey-AssetPipeline/0.1`. Se conservarán créditos en la herramienta y en la documentación aunque los assets descargados sean CC0.

Endpoints útiles: `/assets`, `/info/{id}` y `/files/{id}`. Guardar ID, hash, autores, archivos elegidos y URL de procedencia.

## ambientCG

Assets CC0 y API v3 en `https://ambientcg.com/api/v3/`. El endpoint `/assets` permite filtros, `include=downloads`, dimensiones y metadatos.

Las texturas con relación no 1:1 no se estiran. Se conserva su aspecto y se ajusta escala física/UV; si se recorta o reencuadra, debe ser una decisión registrada del material.

## Megascans

No se necesita una API para la biblioteca local del usuario. Se creará posteriormente un importador que reciba una ruta configurada y lea únicamente los exports autorizados.

Uso recomendado:

- Metal oxidado, rejillas y pasarelas.
- Hormigón, manchas y humedad.
- Tuberías, válvulas y props industriales.
- Detalles cercanos y landmarks.

No copiar toda la biblioteca al proyecto. Conservar licencias asociadas a la versión de los assets y no redistribuir fuentes brutas sin revisión.

## Tipos de asset

### Materiales

- Albedo, normal, roughness, metalness, AO y height.
- Channel packing documentado.
- KTX2/Basis y mipmaps como baseline.
- 2K como referencia general; 4K solo cuando el tamaño en pantalla lo justifique.
- Anisotropía limitada por calidad.

### Modelos

- GLTF/GLB para intercambio.
- LODs, colisiones simplificadas y pivotes coherentes.
- Instancing para repetición.
- meshopt/Draco se evaluarán para disco/red local; no sustituyen compresión de texturas GPU.

### Señalización

- Atlas propios de pictogramas y dígitos.
- Decals instanciados.
- Materiales emisor, fotoluminiscente, retrorreflectante y pintura diferenciados.
- Texto derivado del grafo y del idioma, no texturas únicas por cartel.

### Audio

Originales fuera del pipeline destructivo, manifiesto con licencia y versiones optimizadas sin recompresión innecesaria.

## NTC

NVIDIA RTX Neural Texture Compression comprime conjuntos PBR. `three-ntc` ofrece runtime TSL. Se evaluará después de KTX2 comparando:

- VRAM real incluyendo pesos/latentes.
- Coste ALU y frame time.
- Calidad de normales/roughness.
- Tiempo de entrenamiento/codificación y carga.
- Compatibilidad con mipmapping/filtering y LOD.

NTC on-load puede ahorrar disco sin reducir VRAM respecto a BCn; NTC on-sample puede reducir VRAM a cambio de shader. No asumir que es siempre beneficioso.

## Capturas y revisión

Las capturas no se envían al modelo para análisis visual. La validación automática puede usar métricas/hashes sin introducir imágenes en el contexto; OCR o un modelo local generan texto cuando sea necesario. La apreciación artística se contrasta con el usuario.

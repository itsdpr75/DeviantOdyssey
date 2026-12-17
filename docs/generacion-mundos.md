# Generación de mundos

## Principio general

El mundo es una **mezcla continua de arquitecturas conectadas**, no una sucesión de grandes biomas. Los sectores pueden existir como unidades administrativas de streaming, culling o IA, pero el jugador no debe percibir fronteras temáticas rígidas.

Una puerta puede separar un parking de mantenimiento; una galería técnica puede desembocar en metro; un colector puede cruzar diagonalmente bajo una carretera. Las transiciones se justifican mediante puertas de servicio, drenajes, pozos, galerías, roturas, rampas y conexiones de infraestructura.

## Jerarquía determinista

```text
Semilla del mundo
├── Regiones y bandas de profundidad (estadísticas, no fronteras visibles)
├── Esqueleto 3D conectado
├── Complejos anclados
│   ├── Parkings de una o varias plantas
│   ├── Redes de mantenimiento
│   ├── Tramos de metro o carretera
│   └── Sistemas de agua
├── Grafos locales de salas y puertos
├── Chunks cúbicos
├── Geometría estructural
└── Decoración, señalización, loot y entidades
```

La generación no puede depender del orden de exploración. Cada complejo extenso tiene un **ancla determinista** y un ID derivado; cualquier chunk puede reconstruir su descriptor sin saber cuál se cargó primero.

Los streams aleatorios se separan por propósito —topología, geometría, materiales, loot, IA y anomalías— para que añadir una farola no cambie el mapa completo. Está prohibido usar `Math.random()` en worldgen.

## Conectividad

El esqueleto 3D proporciona conectividad base y el generador añade bucles, atajos y secretos. Cada arista puede subir, bajar o mantener cota.

Validaciones mínimas:

- Spawn y objetivos alcanzables.
- Puertos compatibles en tamaño, orientación, cota y tipo.
- Volumen libre para suelo, paredes, techo y cápsula.
- Pendiente y altura libre transitables.
- Conexiones verticales utilizables.
- Ausencia de solapamientos no autorizados.
- Cruces permitidos cuando existe separación vertical suficiente.
- Misma topología con distinto orden de carga.

Las conexiones imposibles son una excepción explícita, no un fallo de validación.

## Chunks cúbicos

Los chunks tienen tamaño uniforme y coordenadas enteras `(cx, cy, cz)`. El valor inicial de referencia es 16 m y se comparará con 32 m antes de fijar el formato de mundo. La implementación actual expone `CHUNK_SIZE_METERS = 16` como constante experimental.

La conversión usa `Math.floor`, incluidos negativos. Un punto en `y = -0.001` pertenece al chunk `-1`, no al `0`.

Reglas:

- Los complejos pueden abarcar muchos chunks.
- Las splines comparten una definición global y se recortan por chunk.
- Los bordes incluyen halo de vóxeles o vértices cuando sea necesario.
- Normales, UV y colisiones deben coincidir en las costuras.
- Render, física e IA se activan por separado.
- La prioridad considera distancia, dirección y portales potencialmente visibles.

## Verticalidad

El spawn no representa la parte superior del mundo. Puede haber generación por encima y por debajo.

Elementos estructurales:

- Plantas superiores e inferiores de parkings.
- Rampas rectas, curvas o helicoidales.
- Entresuelos y pasarelas.
- Carreteras que pasan sobre colectores u otros túneles.
- Salas de varias alturas.
- Escaleras, escaleras de mano y pozos.
- Túneles con cambio de rasante.
- Puentes a cualquier ángulo horizontal.

La navegación usa enlaces verticales explícitos. No basta con que dos pisos sean geométricamente cercanos.

## Gramáticas y puertos

Cada módulo describe puertos con metadatos como:

```text
id, posición local, orientación, cota, anchura, altura,
tipo de paso, pendiente permitida, familia arquitectónica,
transiciones permitidas y volumen de aproximación
```

Las reglas de transición crean coherencia sin aislamiento. Por ejemplo:

- Parking → puerta cortafuegos → mantenimiento.
- Parking → rampa → carretera → parking.
- Mantenimiento → escalera → galería de cables.
- Colector → escalera → cámara de válvulas.
- Metro → puerta técnica → ventilación o mantenimiento.
- Cimientos → abertura → mina, catacumba o cueva modificada.

## Parkings: circulación antes que plazas

No se parte de un rectángulo lleno de coches. El proceso es:

1. Crear una huella irregular.
2. Insertar accesos y puertos.
3. Resolver circulación y rampas.
4. Reservar bolsas de aparcamiento.
5. Añadir recorridos peatonales y núcleos de servicio.
6. Colocar estructura y limitaciones de altura.
7. Subdividir garajes privados cuando corresponda.
8. Aplicar señalización, pintura y detalles.

Variaciones:

- Muros curvos, biselados o no ortogonales.
- Calles estrechas, de un sentido o sin salida.
- Retículas estructurales inclinadas.
- Vigas, ductos y zonas de techo más bajo.
- Plazas incómodas entre pilares.
- Desniveles parciales.
- Ampliaciones de distintas épocas.

Tipologías: garaje residencial pequeño, parking público, supermercado/centro comercial, disuasorio de estación, garajes comunitarios, recintos privados de una o dos plazas y parking atravesado por una vía.

Las carreteras conectan principalmente parkings. Un parking puede ser terminal, estar en mitad de una ruta o compartir accesos con otros parkings adosados.

## Túneles y curvas

Las curvas se resuelven en cuatro pasos:

### 1. Ruta gruesa 3D

A* o equivalente sobre una rejilla de ocupación, penalizando giros, cambios de cota y proximidad a volúmenes ocupados. Considera radio mínimo, pendiente y espacio para la sección completa.

### 2. Suavizado

Catmull-Rom, Bézier o Hermite. Se remuestrea por longitud de arco para que segmentos y props no dependan del parámetro original.

### 3. Sweep de sección

Perfiles rectangulares, circulares, herradura, carretera con arcén o canal con pasarelas. Se utilizan **parallel transport frames** para evitar volteos de orientación en curvas problemáticas.

### 4. Adaptación y validación

Teselado por curvatura, LOD, UV por distancia, colisiones simplificadas y validación del volumen barrido. Los cruces y bifurcaciones se resuelven como módulos explícitos, no como meshes superpuestas sin tratamiento.

## Agua y cruces

Los túneles de agua pueden incluir:

- Pasarela a uno o ambos lados.
- Aceras que cambian de anchura o desaparecen.
- Escaleras al cauce o a una galería inferior.
- Canales parcialmente cubiertos.
- Puentes, tuberías y pasos a distinta cota.
- Tramos abiertos con pasarela metálica oxidada y barandillas.

Cuando una carretera cruza una galería en diagonal, ambas conservan su orientación y pendiente. Si la separación vertical es suficiente, se inserta un puente alineado con la carretera, con apoyos compatibles con el cauce. El agua conserva continuidad de rasante y flujo salvo anomalía explícita.

## Falsas salidas y repetición

La sensación de escapar sin salir se construye mediante:

- Escaleras «SALIDA» que llegan a otra planta del mismo complejo.
- Luces aparentemente exteriores que revelan otra carretera cubierta.
- Estaciones repetidas con el andén en el lado incorrecto.
- Un hito conocido con numeración o detalles alterados.
- Recorridos ascendentes que llegan a una cota inferior.

Se combinan **motivos repetidos con variantes** y **aristas anómalas** del grafo. Las aristas anómalas son poco frecuentes, persistentes y precargan el destino para evitar popping. Curvas, puertas y cambios de luz ocultan la transición; VHS solo se usa como apoyo puntual.

## Persistencia

El mundo guarda:

- Semilla y versión del generador.
- Configuración y fecha de creación.
- Jugador, inventario y progresión.
- Deltas por chunk y estados de entidades.
- Puertas, contenedores, loot, cadáveres y cambios relevantes.
- Anomalías ya activadas y variantes conocidas.

Las anomalías no se vuelven a sortear al cargar. El jugador debe dudar de su memoria, no de si el juego cambió el mundo arbitrariamente.

## Pruebas obligatorias

- Determinismo de miles de coordenadas y orden de carga.
- Conectividad de grafos y rutas de retorno.
- Ausencia de intersecciones no autorizadas.
- Costuras entre chunks y splines.
- Tránsito de cápsula por todas las conexiones.
- Guardar/cargar sin alterar topología ni anomalías.

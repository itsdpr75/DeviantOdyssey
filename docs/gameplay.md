# Gameplay, inventario y terror

## Modalidad

Single-player offline de supervivencia libre. Desde el menú principal se pueden crear mundos con semilla aleatoria o introducida, cargar mundos existentes y consultar su información básica. Cada mundo conserva semilla, versión del generador y guardados propios.

No se plantea permadeath como regla inicial ni regeneración del mundo al morir.

## Amenazas

Existen humanos y entidades. Los humanos pueden usar cobertura, vista, oído, rutas y relaciones de facción. Las entidades deben tener reglas de comportamiento diferenciadas y no limitarse a perseguir al jugador al entrar en radio.

La IA lejana duerme o simula a muy baja frecuencia. La navegación combina grafo de alto nivel, navegación local y enlaces verticales.

## Combate

- Armas de fuego como categoría principal.
- Curación, granadas, molotovs y otros objetos coherentes.
- Sin trampas ni armas cuerpo a cuerpo.
- Hitscan para la mayoría de disparos; físicas para proyectiles y props.
- Dirección real de disparo precisa pese a la inercia visual bodycam.
- Recarga, retroceso, dispersión, munición, daño, impactos y decals antes de ampliar arsenal.

La degradación de armas, munición crafteable, modificaciones y batería de linterna son decisiones de balance posteriores; no se dan por incluidas sin prototipo.

## Inventario

Referencia funcional: cuadrícula y panel, no cuadrícula espacial tipo Tetris.

Elementos:

- Objetos apilables.
- Panel de detalles y acciones.
- Categorías y filtros.
- Armas, munición, recursos, curación y arrojadizos.
- Arrastrar/soltar y accesos rápidos cuando se diseñe la interacción.
- UI oscura, sobria y legible, sin copiar assets de otros juegos.

Los datos de objetos y recetas deben ser declarativos y validados. Las pruebas cubren stacks, límites, consumo atómico y guardado/carga.

## Crafteo

Primeras familias:

- Curación.
- Munición si el balance lo admite.
- Granadas y molotovs.
- Recursos intermedios y mantenimiento.

Las estaciones o refugios mejorables se evaluarán después del crafteo básico. La construcción libre de bases queda fuera del MVP.

## Supervivencia

El primer modelo se centra en salud, recursos, munición, luz y riesgo de exploración. Hambre y sed no se añaden por defecto; solo se considerarán si aportan decisiones y no trabajo repetitivo.

## Director de ritmo

El director no es un generador de jumpscares. Mantiene fases de calma, anticipación, manifestación y recuperación, con memoria para evitar repetir trucos.

Puede coordinar:

- Eventos sonoros anclados al espacio.
- Circuitos de luz.
- Cambios ambientales.
- Aparición de motivos o anomalías.
- Presencia de enemigos dentro de reglas justas.

No debe teletransportar enemigos detrás del jugador de forma arbitraria ni convertir cada efecto en un detector fiable de amenazas.

## Terror psicológico

- Señalización y hitos para jugar con la memoria.
- Cambios pequeños y persistentes al revisitar.
- Información incompleta.
- Recursos y rutas que obligan a decidir.
- Sonidos ambiguos con explicación posible.

## Terror analógico

Bodycam/VHS sutil, grabaciones, monitores, interferencias y registros que contradicen la percepción. Los artefactos pueden intensificarse en eventos, pero no deben ser una capa permanente que fatigue la vista.

## Terror cósmico

- Escala incompatible con la ciudad.
- Topologías y cotas contradictorias.
- Construcciones anteriores a la infraestructura humana.
- Entidades indiferentes o reglas que no giran alrededor del jugador.
- Poca exposición: el jugador observa patrones antes de recibir explicaciones.

## Accesibilidad

Opciones independientes para movimiento de cámara, roll, inercia, FOV, grano, distorsión, tracking, motion blur, parpadeo y exposición. Los destellos intensos se limitan y pueden reducirse. El terror no debe depender de incomodidad física evitable.

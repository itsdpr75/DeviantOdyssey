# Dirección artística, iluminación y cámara

## Dirección general

La imagen combina infraestructura fría, materiales reconocibles y captación bodycam/VHS sutil. No se busca una pantalla negra ni una distorsión permanente. La legibilidad mínima del espacio y la comodidad del jugador prevalecen sobre la simulación estricta.

Los espacios no son universalmente ruinosos: algunos están húmedos o dañados, otros limpios, operativos o excesivamente mantenidos. No hay apocalipsis ni superficie.

## Parkings y garajes

Referencias principales:

- Hormigón pulido con rodadura, aceite, humedad y neumáticos.
- Techos bajos, vigas, conductos y bandejas de cables.
- Zócalo gris oscuro o verde oscuro y parte superior blanca sucia.
- Columnas pintadas por tramos con protectores.
- Bordillos rojo/blanco, amarillo/negro o verde oscuro.
- Flechas, circulación estrecha y plazas entre pilares.
- Puertas cortafuegos, BIE, extintores y cuadros.
- Espejos convexos, badenes, topes y desagües.
- Núcleos de ascensor y escalera en huecos irregulares.

La paleta global es fría, gris, verdosastra y desaturada. Cada complejo varía colores de pintura, numeración y señalización con coherencia interna. El sodio cálido y el fuego actúan como contraste puntual, no como filtro naranja/cian constante.

## Familias arquitectónicas

### Vehículos

Parkings públicos y privados, garajes comunitarios e individuales, carga/descarga, túneles de mercancías, pasos inferiores, rampas, control de accesos, montacargas y mantenimiento de flotas.

### Metro y ferrocarril

Estaciones, andenes, túneles de vía, cambios de agujas, cocheras, fosas, pasillos técnicos, ventilación y galerías de cable. Los trenes operativos no son necesarios para el MVP.

### Servicios urbanos

Bombeo, colectores, tanques de tormenta, cisternas, calefacción urbana, telecomunicaciones, electricidad, ventilación, válvulas, compuertas y contadores.

### Espacios cotidianos

Trasteros, sótanos, zonas comerciales, pasajes subterráneos, talleres, cuartos de limpieza, calderas, escaleras de emergencia y oficinas sin salida lógica.

### Profundidades

Minas, canteras, perforaciones, cámaras inundadas, cuevas modificadas, catacumbas, osarios, criptas y cimientos anteriores a la ciudad.

## Señalización funcional

### Emisora

Carteles de emergencia, displays, indicadores, señales de metro y pilotos. Pueden ser visibles en oscuridad sin una luz asociada ni contribución apreciable a GI. Bloom contenido. Algunos usan batería de emergencia y sobreviven al apagado general.

### Fotoluminiscente

Flechas, franjas de escalones, contornos de puertas y marcas antiguas. Intensidad débil y desgaste variable.

### Retrorreflectante

Señales viales, ojos de gato, cintas, números y marcas en columnas. No emiten luz: responden a la linterna según el ángulo. Permiten insinuar una ruta sin revelar toda la escena.

### Pintura ordinaria

Patrones de seguridad, pasos peatonales, bordillos, números y flechas con suciedad y desgaste.

La señalización se deriva del grafo y sirve como hito. Cambiar `B-3` por `B-4` en un lugar revisitado puede ser una anomalía persistente. Se usan atlas de pictogramas/dígitos y decals instanciados, no una textura por cartel.

## Iluminación

Familias orientativas:

- Sodio naranja: carreteras y túneles antiguos.
- Fluorescente verdoso: mantenimiento y humedad.
- Fluorescente frío: metro, parkings renovados e instituciones.
- Mercurio cian/azulado: naves y depósitos.
- Tungsteno cálido: salas antiguas o espacios habitados.
- Rojo/ámbar: emergencia y acceso restringido.
- LED frío: instalaciones modernas sin dominar toda la paleta.

El color no se sortea por lámpara: depende de instalación, época y circuito.

### Parpadeo

Patrones deterministas y no necesariamente sincronizados:

- Arranque doble de fluorescente.
- Caída de tensión por circuito.
- Cableado inestable.
- Conmutación a emergencia.
- Zumbido sincronizado.

No todo parpadeo anuncia un enemigo. Debe existir reducción de destellos por fotosensibilidad. La luz directa responde inmediatamente; la GI no se recalcula completamente en cada destello.

### Oscuridad

Hay zonas sin luz útil donde la linterna es necesaria. Se evita ambient light plana, exposición que actúe como visión nocturna y fugas de probes entre salas/plantas. Las sombras se reservan primero para linterna y luces cercanas relevantes.

## Bodycam

- FOV amplio sin ojo de pez extremo.
- Distorsión periférica moderada.
- Exposición limitada.
- Ruido de sensor dependiente de luz.
- Balanceo, roll e inercia visual suaves.
- Arma y linterna con movimiento orgánico.
- Vibraciones cortas y localizadas.

La dirección de disparo y el input no se retrasan para simular torpeza. Los desplazamientos secundarios de cámara se limitan cerca de paredes.

## VHS y degradación digital

Dos capas: captación bodycam y grabación.

- Croma suavizado/sangrado con luminancia relativamente nítida.
- Grano sutil.
- Tracking y desplazamientos ocasionales.
- Artefactos de compresión o corrupción digital puntuales.
- Intensidad mayor solo en lugares, dispositivos o anomalías concretos.

Estos efectos van después de TRAA y antes de la UI. La UI no sufre distorsión ni ruido.

Perfiles: **Limpio**, **Bodycam/VHS sutil** y **Cinta degradada**. Controles independientes de balanceo, roll, inercia, FOV, distorsión, grano, exposición, tracking, parpadeo y motion blur.

## Assets

- Geometría procedural para estructura.
- Kits Poly Haven para tuberías, vallas, alambradas y conductos.
- Megascans para metal oxidado, rejillas, hormigón, humedad y props hero.
- Decals propios para señalización y continuidad.
- POM selectivo en primer plano, normal mapping a media distancia y material simplificado a distancia.

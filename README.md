# VILLA PELÓN

Videojuego web familiar, móvil y gratuito para descubrir San Patricio del Chañar, Neuquén.

## Versión 0.8 — Lectura clara y nuevas herramientas de juego

### Claridad visual y textos
- Se aumentó el tamaño y el interlineado de textos de lectura, preguntas, explicaciones, fuentes y controles.
- Se mejoró el contraste y la jerarquía entre títulos, instrucciones, datos y acciones.
- Se ajustaron los textos pequeños en tarjetas, postales, botones y pantallas de juego para que sean más legibles en teléfonos.
- Los nuevos controles de pista y salto están traducidos al español, inglés, portugués y francés.
- Se reforzó el foco visible para navegación con teclado y el área táctil de los controles.

### Más jugabilidad
- El desafío de preguntas ahora muestra una barra de avance, puntos y racha de respuestas correctas.
- La racha se reinicia cuando se falla o se pasa una pregunta; el mejor récord de racha queda guardado en el dispositivo.
- Se incorporó una pista por pregunta, con información contextual vinculada a la fuente local del dato.
- Se puede pasar una pregunta sin quedar bloqueado: el juego revela la respuesta correcta y permite continuar.
- Se mantiene la explicación después de responder, el enlace a la fuente, la colección de descubrimientos y la misión diaria compartida por fecha.

### Criterios de producto
- La pantalla principal sigue llevando directamente al juego: tocar y jugar, sin tutorial obligatorio.
- Se conserva la identidad visual cálida del valle y las referencias a lugares reales de San Patricio del Chañar.
- La información histórica mantiene sus fuentes; no se agregan fechas, testimonios ni datos locales sin respaldo.
- Sin cuentas, sin recopilación de datos personales y sin servicios pagos.

## Versión 0.7 — Chañar jugable, misión diaria y modo sin conexión

### Evolución del juego
- Se amplió el archivo local con nuevos descubrimientos sobre el origen del nombre Chañar, el desarrollo frutícola y la memoria de la colonia japonesa.
- Se incorporó una zona de exploración dedicada a la memoria de las familias y la colonia japonesa. El relato se presenta con atribución periodística y sin inventar nombres ni testimonios.
- El banco de preguntas verificables creció de seis a ocho. Cada partida habitual sigue ofreciendo cinco preguntas.
- Nueva **Misión de hoy**: cinco preguntas seleccionadas de forma determinista por fecha local. Quienes jueguen en San Patricio del Chañar durante el mismo día reciben el mismo conjunto de preguntas; las respuestas se mezclan para cada partida.

### Estructura técnica y continuidad
- `core.js` concentra el mezclador aleatorio correcto, la selección diaria reproducible y una capa de almacenamiento local tolerante a restricciones del navegador.
- `sw.js` incorpora una caché de la aplicación para volver a abrir el juego sin conexión después de una primera carga exitosa. Las fotografías externas pueden necesitar conexión.
- `manifest.webmanifest` describe el juego como experiencia móvil instalable cuando el navegador y GitHub Pages lo permiten.
- Se mantiene una experiencia sin cuentas, sin recopilación de datos y sin servicios pagos. La complejidad queda detrás de una interfaz corta.

### Fuentes históricas añadidas
- [Neuquén Informa — Reseña histórica de San Patricio del Chañar](https://www.neuqueninforma.gob.ar/noticias/2014/05/22/48785-jorge-sapag-asistira-al-41-aniversario-de-san-patricio-del-chanar): origen del nombre y primeras cantidades industriales de fruta.
- [LM Neuquén — Las imágenes de la primavera llegan a la Bodega Familia Schroeder](https://www.lmneuquen.com/neuquen/las-imagenes-la-primavera-llegan-la-bodega-familia-schroeder-n942307): muestra Harú, floración frutal y memoria de la colonia japonesa.

## Versión 0.6 — Aventura visual, postales locales y música

### Identidad visual
- Interfaz de videojuego de principio a fin: fondos atmosféricos, relieve, marcos de pergamino, botones con respuesta táctil, medallas y pequeños detalles animados.
- Paleta inspirada en el valle: agua, tierra, vegetación, floración y luz cálida.
- Home con postales fotográficas del balneario municipal, la chacra municipal y la floración de los frutales.
- Las imágenes tienen texto alternativo y se atribuyen a las fuentes que las publicaron.
- La colonia japonesa se aborda como parte de la memoria local, sin presentar ilustraciones decorativas como si fueran fotografías históricas auténticas.

### Música y sonido
- Melodía ambiental instrumental original generada en el propio navegador con síntesis de audio: suave, breve, cálida y sin archivos externos.
- El navegador exige una interacción del usuario antes de reproducir audio. La música comienza al primer toque/clic cuando está activada.
- Botón musical permanente en el encabezado y control independiente en Ajustes.
- Efectos sonoros del juego y música de fondo se controlan por separado.
- Acceso a una interpretación de Larva, banda formada en San Patricio del Chañar, mediante un enlace externo a un video publicado por Fundación BPN. No se reproduce música comercial sin autorización dentro del juego.

### Fuentes visuales y culturales
- [Municipalidad — Nuestra ciudad](https://sanpatricio.gob.ar/nuestra): fotografías y descripciones del balneario municipal y la chacra municipal.
- [LM Neuquén — De desierto a la Fiesta del Pelón](https://masp.lmneuquen.com/fruticultura/de-desierto-la-fiesta-del-pelon-la-evolucion-san-patricio-del-chanar-y-sus-tradiciones-n1228109): fotografía de floración frutal.
- [Fundación BPN — Larva, San Patricio del Chañar](https://www.youtube.com/watch?v=OCAnnknlDs8): interpretación musical y reseña de la banda.
- [Municipalidad — Identidad](https://sanpatricio.gob.ar/identidad): historia local y memoria del territorio.
- [Municipalidad — Qué hacer](https://www.sanpatricio.gob.ar/quehacer): circuito agroturístico, río y actividades.

## Tecnología
Sitio estático con HTML, CSS y JavaScript; publicación prevista en GitHub Pages. El proyecto no necesita cuenta ni instalación para jugar desde el navegador.

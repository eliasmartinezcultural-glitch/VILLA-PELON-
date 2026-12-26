# VILLA PELÓN

Videojuego web familiar, móvil y gratuito para descubrir San Patricio del Chañar, Neuquén.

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

### Juego principal
- El botón principal inicia directamente una partida de preguntas sobre historia, territorio, agua e identidad local.
- Cada partida selecciona cinco preguntas al azar de un banco inicial de seis preguntas verificables.
- Cada pregunta presenta cuatro respuestas posibles, con opciones plausibles y botones grandes.
- Al responder, el juego explica el dato y ofrece el enlace a la fuente.
- Cada pregunta permite incorporar el descubrimiento a la colección, incluso cuando la respuesta no fue correcta: el objetivo es aprender.
- Se suman puntos, estrellas, resultados y mejor puntuación.
- Las curiosidades individuales, la colección, la exploración y el juego visual quedan disponibles como actividades complementarias.

### Fuentes visuales y culturales
- [Municipalidad — Nuestra ciudad](https://sanpatricio.gob.ar/nuestra): fotografías y descripciones del balneario municipal y la chacra municipal.
- [LM Neuquén — De desierto a la Fiesta del Pelón](https://masp.lmneuquen.com/fruticultura/de-desierto-la-fiesta-del-pelon-la-evolucion-san-patricio-del-chanar-y-sus-tradiciones-n1228109): fotografía de floración frutal.
- [Fundación BPN — Larva, San Patricio del Chañar](https://www.youtube.com/watch?v=OCAnnknlDs8): interpretación musical y reseña de la banda.
- [Municipalidad — Identidad](https://sanpatricio.gob.ar/identidad): historia local y memoria del territorio.
- [Municipalidad — Qué hacer](https://www.sanpatricio.gob.ar/quehacer): circuito agroturístico, río y actividades.

### Tecnología
Sitio estático HTML, CSS y JavaScript. El progreso y las preferencias se guardan localmente mediante `localStorage`. No hay cuentas, instalación, servicios externos de audio ni recopilación de datos personales. Las imágenes fotográficas se cargan desde las páginas de sus fuentes.

## Publicación con GitHub Pages
1. Abrir **Settings → Pages**.
2. En **Build and deployment**, elegir **Deploy from a branch**.
3. Seleccionar **main** y la carpeta **/(root)**.
4. Guardar y esperar la publicación.

## Criterio editorial
Los datos deben tener fuente identificable y enlace de consulta. Las hipótesis y relatos pendientes de verificación no se convierten en respuestas correctas ni se presentan como hechos confirmados. Las fotografías deben conservar atribución y contexto. No se incorporan canciones grabadas de terceros sin permiso.

## Próxima etapa
Ampliar el banco con nuevas fuentes documentales, archivos históricos, testimonios identificados y materiales locales verificables. Crear un atlas jugable por zonas, sumar personajes y misiones, y conseguir autorización o material musical original de artistas locales para una futura banda sonora oficial.

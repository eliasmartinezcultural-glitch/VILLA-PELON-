# VILLA PELÓN

Videojuego web familiar, móvil y gratuito para descubrir San Patricio del Chañar, Neuquén.

## Versión 0.5 — Desafío histórico y educativo

### Experiencia principal
- El botón principal inicia directamente una partida de preguntas sobre historia, territorio, agua e identidad local.
- Cada partida selecciona cinco preguntas al azar de un banco inicial de seis preguntas verificables.
- Cada pregunta presenta cuatro respuestas posibles, con opciones plausibles y botones grandes.
- Al responder, el juego explica el dato y ofrece el enlace a la fuente.
- Cada pregunta permite incorporar el descubrimiento a la colección, incluso cuando la respuesta no fue correcta: el objetivo es aprender.
- Se suman puntos, estrellas, resultados y mejor puntuación.
- Las curiosidades individuales, la colección, la exploración y el juego visual quedan disponibles como actividades complementarias.
- Se conservan idiomas, sonido opcional, guardado local y diseño adaptable.

### Temas del banco actual
- Fecha institucional de fundación, atribuida a la Carta Orgánica Municipal.
- Año de puesta en operación de la presa El Chañar.
- Longitud de coronamiento y altura de la presa.
- Capacidad del embalse.
- Producción hortícola de la chacra municipal, según la reseña publicada por el municipio.

### Idiomas
La interfaz conserva español, inglés, portugués y francés. El nuevo banco histórico se presenta en español en esta etapa; los controles generales mantienen sus traducciones.

### Tecnología
Sitio estático HTML, CSS y JavaScript. El progreso y las preferencias se guardan localmente mediante `localStorage`. No hay cuentas, instalación, servicios externos ni recopilación de datos personales.

## Publicación con GitHub Pages
1. Abrir **Settings → Pages**.
2. En **Build and deployment**, elegir **Deploy from a branch**.
3. Seleccionar **main** y la carpeta **/(root)**.
4. Guardar y esperar la publicación.

## Criterio editorial
Los datos deben tener fuente identificable y enlace de consulta. Las hipótesis y relatos pendientes de verificación no se convierten en respuestas correctas ni se presentan como hechos confirmados. La fecha de fundación se atribuye a la Carta Orgánica Municipal y no se presenta como el comienzo de toda la historia humana del territorio.

## Fuentes iniciales
- [Carta Orgánica Municipal — Boletín Oficial de Neuquén](https://boficial.neuquen.gov.ar/Boletines/bo04021302862a.pdf#page=3)
- [ORSEP — Registro de presas fiscalizadas: El Chañar](https://www.argentina.gob.ar/orsep/registro-de-presas-fiscalizadas/regional-comahue/el-chanar)
- [Municipalidad de San Patricio del Chañar — Identidad](https://sanpatricio.gob.ar/identidad)
- [Municipalidad de San Patricio del Chañar — Nuestra ciudad](https://sanpatricio.gob.ar/nuestra)

## Estructura de juego
- `facts`: catálogo editorial de curiosidades con identificador, categoría, texto y fuente.
- `quiz`: banco de preguntas de opción múltiple, vinculado a identificadores del catálogo.
- `quizRound`: selección aleatoria de cinco preguntas por partida.
- `zones`: agrupaciones temáticas para recorrer el catálogo.
- Estado local: descubrimientos, aciertos, partidas, mejor puntuación, idioma y sonido.

## Próxima etapa
Ampliar el banco con nuevas fuentes documentales, archivos históricos, testimonios identificados y materiales locales verificables. Diferenciar siempre documentos confirmados, memoria oral e hipótesis. Luego incorporar niveles de dificultad y desafíos temáticos sin complicar el primer paso para jugar.

# VILLA PELÓN

Videojuego web familiar, móvil y gratuito para descubrir San Patricio del Chañar, Neuquén.

## Versión 0.4 — Juego visual para todas las edades

### Experiencia
- Menú principal simplificado: un botón grande para comenzar a jugar y accesos secundarios para curiosidades y colección.
- Juego visual de cinco rondas: escuchar o leer una consigna breve y tocar una de tres imágenes.
- Consignas con pictogramas, botones grandes, respuesta visual inmediata, estrellas y celebración final.
- Lectura opcional de consignas mediante la voz disponible en el dispositivo; el juego sigue funcionando sin esa función.
- Las aventuras familiares y la exploración del valle quedan agrupadas en un acceso secundario para no sobrecargar el inicio.
- Juego de curiosidades: cada toque revela un dato diferente.
- Desafío familiar con preguntas, respuestas y explicación.
- Colección de descubrimientos y progreso local.
- Ajustes de idioma y sonido.
- Exploración por cuatro huellas temáticas: historia, agua, comunidad y misterios.
- Estadísticas persistentes: descubrimientos, aciertos y partidas.
- Resultado de misión con porcentaje de precisión y mejor puntuación.
- La partida visual registra aciertos y rondas completadas.
- Compartir el juego desde dispositivos compatibles.
- Reinicio voluntario del progreso, con confirmación.
- Interfaz adaptable a celulares y pantallas grandes.
- Sin cuentas, sin instalaciones y sin servicios externos.

### Idiomas
- Español
- English
- Português
- Français

### Tecnología
Sitio estático HTML, CSS y JavaScript. El progreso y las preferencias se guardan localmente en el dispositivo mediante `localStorage`: idioma, sonido, descubrimientos, partidas, aciertos y mejor puntuación. No existe una cuenta central ni sincronización entre dispositivos. Los efectos sonoros se generan en el navegador y solo se activan si la persona los habilita. No se solicitan datos personales.

## Publicación con GitHub Pages
1. Abrir **Settings → Pages**.
2. En **Build and deployment**, elegir **Deploy from a branch**.
3. Seleccionar **main** y la carpeta **/(root)**.
4. Guardar y esperar la publicación.

## Criterio editorial
Los datos tienen fuente identificable y enlace de consulta. Las hipótesis y relatos pendientes de verificación se presentan como tales. La fecha de fundación se atribuye a la Carta Orgánica Municipal y no se presenta como el comienzo de toda la historia humana del territorio.

## Fuentes iniciales
- [Carta Orgánica Municipal — Boletín Oficial de Neuquén](https://boficial.neuquen.gov.ar/Boletines/bo04021302862a.pdf#page=3)
- [ORSEP — Registro de presas fiscalizadas: El Chañar](https://www.argentina.gob.ar/orsep/registro-de-presas-fiscalizadas/regional-comahue/el-chanar)
- [Municipalidad de San Patricio del Chañar — Identidad](https://sanpatricio.gob.ar/identidad)
- [Municipalidad de San Patricio del Chañar — Nuestra ciudad](https://sanpatricio.gob.ar/nuestra)

## Estructura de juego
- `facts`: catálogo editorial de curiosidades, con identificador estable, categoría, texto por idioma y fuente.
- `quiz`: preguntas vinculadas a identificadores de curiosidades para que cada acierto alimente la colección.
- `zones`: agrupaciones temáticas que permiten recorrer el catálogo sin agregar complejidad al menú.
- Estado local: progreso y estadísticas guardados en el dispositivo.
- Criterio de interfaz: una acción principal por pantalla, controles táctiles amplios y navegación corta.

## Criterio de experiencia
El recorrido principal debe poder entenderse sin leer instrucciones largas: un botón para empezar, una consigna breve, tres imágenes grandes para elegir y una recompensa clara. La voz es opcional y utiliza la capacidad de lectura del navegador/dispositivo; no se descarga ni se envía audio. Los accesos secundarios conservan los modos para jugar en familia sin competir con el juego principal.

## Próxima etapa
Probar en teléfonos reales con niños y adultos, ajustar tamaños y tiempos según observación, sumar animaciones suaves y sonidos opcionales, y ampliar los pictogramas con elementos reconocibles del paisaje local. Los nuevos datos históricos seguirán sujetos a verificación y fuente.

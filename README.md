## Versión 0.33 — Banda sonora y reproductor preparado

- Se prepara el reproductor para el tema musical autorizado, con reproducción en bucle, control de volumen y activación/silencio desde el encabezado y Ajustes.
- Se mantiene una melodía local de respaldo para que la experiencia no quede muda si el archivo de audio no está disponible.
- El service worker incorpora caché bajo demanda para el MP3, de modo que pueda quedar disponible sin conexión después de una primera reproducción con internet.
- El archivo final debe publicarse en `villa-pelon-musica.mp3`. El archivo ya está publicado en la raíz del repositorio y el reproductor apunta a esa ubicación.
- Se conserva el progreso, las reglas, los contenidos y la navegación de la versión 0.32.

## Versión 0.32 — jugabilidad y lectura de respuestas

- Se corrige el solapamiento del círculo indicador con el texto de las opciones: el indicador ahora tiene una columna de espacio reservada y estable.
- Se unifican las opciones del cuestionario para todos los tamaños de pantalla, con altura táctil, separación y ajuste de texto sin superposiciones.
- Se afinan los estados visuales de respuesta correcta e incorrecta, foco de teclado y lectura ampliada.
- Se refuerza el comportamiento en celulares angostos y con texto grande.
- Se conserva el banco de preguntas, las reglas, puntajes, progreso, navegación y contenidos.

## Versión 0.31 — arte visual y microdetalle

- Se profundizan contornos, doble borde, relieves, sombras y brillos para reforzar la lectura de cada elemento como pieza de un videojuego.
- Se incorporan texturas sutiles de papel, madera, tela, cielo y materiales ilustrados sin depender de imágenes externas.
- Se mejora la jerarquía tipográfica: títulos con contorno y sombra, etiquetas con cápsulas, textos de apoyo con contraste y mayor legibilidad.
- Se pulen las tarjetas de personajes, escenarios, botones, paneles de historias, datos y fuentes.
- Se refuerzan estados táctiles, foco de teclado y movimiento reducido.
- No se modifican contenidos, preguntas, respuestas ni mecánicas.

# VILLA PELÓN

## Versión 0.30 — mundo de aventura familiar

- Renovación integral de la estética para reforzar la sensación de videojuego familiar: cielo, paisaje del valle, luz, profundidad, relieves, superficies cálidas y detalles de exploración.
- Se amplía la paleta con verdes de paisaje, turquesas de agua, crema, arena, dorados, coral y lavanda, manteniendo una identidad visual coherente.
- Se mejora la presentación de Rulo, Uma y Kiko con un campamento de pandilla más claro y expresivo.
- Se jerarquizan los botones principales, las misiones y las tarjetas para que sean fáciles de reconocer y tocar desde celulares.
- Se ajustan tamaños, espacios y distribución para pantallas angostas y tabletas; se conserva el respeto por la preferencia de movimiento reducido.
- Se actualiza la caché offline y la validación automática de publicación.
- Alcance visual: no se alteran preguntas, respuestas, puntajes, progreso ni reglas del juego.

## Versión 0.27 — pandilla con identidad y diálogos culturales

- Los tres compañeros reciben nombres propios de personajes: Rulo (cuis), Uma (lechucita) y Kiko (zorrinito). La especie queda como parte de su identidad, no como su nombre.
- La presentación de la pandilla se renueva con escenarios de color, tarjetas ilustradas, jerarquías visuales y detalles de videojuego, optimizados para celulares.
- Después de cada respuesta aparece una conversación en globos ilustrados entre dos integrantes. El segundo globo comparte el dato cultural/histórico asociado a la pregunta, utilizando el contenido documental existente y manteniendo visible la fuente consultable.
- Se conserva el feedback amable tanto al acertar como al equivocarse. Los diálogos no alteran puntajes, respuestas ni progreso.
- Se mantienen los cuatro idiomas disponibles y las ilustraciones SVG locales.
- Se actualizan núcleo, caché offline y validaciones de publicación.

## Versión 0.26 — mundo de videojuego renovado

- Renovación visual global de la experiencia: paleta vibrante, cielos y paisajes con más profundidad, superficies luminosas, tarjetas con relieve, botones táctiles y estados de respuesta más claros.
- Ajustes de diseño mobile-first para pantallas pequeñas: jerarquía tipográfica, áreas táctiles, tarjetas, opciones de respuesta, minijuegos, diálogos, colecciones y navegación.
- Los personajes recuperan movimiento sutil y expresividad, con respeto por la preferencia de movimiento reducido del dispositivo.
- Nuevas ilustraciones SVG originales, detalladas y locales: Cusi, cuisito explorador; Lechu, pichoncita de lechuza; Zori, zorrinito de cola esponjosa.
- Se corrigen las etiquetas de especie de la portada para que coincidan con la pandilla elegida.
- Se sincronizan versión del núcleo, metadatos, pie, caché offline y validaciones de GitHub Actions.
- Se mantienen banco de preguntas, respuestas, puntuación, modos, progreso, navegación y contenidos documentales.

## Versión 0.25 — nueva pandilla infantil del valle\n\n- Se reemplaza la pandilla anterior por Cusi (cuisito), Lechu (lechucita) y Zori (zorrinito), tres compañeros infantiles que acompañan toda la aventura.\n- Se incorporan tres ilustraciones SVG originales, locales y livianas, con siluetas redondeadas, ojos expresivos y paletas diferenciadas.\n- Los tres personajes aparecen en la bienvenida, acompañamiento de partidas, cuadros de diálogo y atlas de personajes.\n- Se reescriben las personalidades, mensajes y fichas en español, inglés, portugués y francés.\n- Los recursos quedan alojados en el propio repositorio y se incluyen en la caché offline. No dependen de servidores externos.\n- Se conservan preguntas, respuestas, puntajes, modos, navegación y progreso guardado.\n\n# VILLA PELÓN

## Versión 0.24 — atlas ilustrado de la pandilla

- Se incorpora un archivo de personajes desplegable para Pichi, Tero y Uvita, con retratos SVG reutilizados desde las ilustraciones maestras del juego.
- Cada ficha presenta personalidad, talento, objeto distintivo, territorio asociado, misión y frase característica; el contenido está localizado en español, inglés, portugués y francés.
- Se suma una paleta cromática propia para cada integrante y un sistema visual de archivo ilustrado, con fichas accesibles mediante teclado y controles nativos.
- Se refuerza la presentación editorial de la pandilla y se desactivan movimientos residuales de los retratos y acompañantes: los personajes permanecen estáticos.
- Las imágenes externas consultadas se usaron únicamente como referencia de criterios de diseño; no se copiaron ni incorporaron ilustraciones de terceros. Los retratos del juego siguen siendo SVG originales.
- Alcance exclusivo: pandilla, presentación, fichas y diálogos. No se modifican preguntas, respuestas, puntajes ni reglas.


## Versión 0.22 — la pandilla del valle, edición de personajes

- Rediseño de las ilustraciones maestras de Pichi, Tero y Uvita con mayor riqueza de volumen, materiales, vestuario, accesorios y detalles locales.
- Pichi conserva su identidad de armadillo rastreador: caparazón segmentado ocre, pañuelo coral, mochila de exploración e insignia.
- Tero refuerza su silueta de ave vigía: copete rojizo, antifaz, pico naranja, alas verde oliva y plumas diferenciadas.
- Uvita suma racimo con volumen propio, hoja y zarcillo, delantal de chacra y pequeños detalles de cosecha.
- Las ilustraciones son vectoriales originales, estáticas y escalables. No se incorporan movimientos, dependencias, imágenes de terceros ni personajes copiados.
- Se enriquecen las voces: Pichi habla con curiosidad de rastreador; Tero observa y señala detalles; Uvita comparte recuerdos, aprendizajes y compañerismo. Los mensajes rotan para evitar cierres idénticos.
- Se refuerzan los marcos, escenarios, placas de rol y cuadros de diálogo para que la pandilla se perciba como un equipo de videojuego coherente.
- Alcance exclusivo: personajes, ilustraciones, presentación y diálogos. No se modifican preguntas, respuestas, puntajes, reglas ni navegación.


## Versión 0.21 — diseño de personajes y diálogos de la pandilla

- Pichi, Tero y Uvita reciben ilustraciones estáticas más elaboradas: siluetas, rasgos, vestuario/accesorios, texturas y detalles propios para que se reconozcan a primera vista.
- Se eliminan movimientos y animaciones de los personajes y de sus adornos. La expresividad se concentra en el diseño, la composición y los cuadros de diálogo.
- Al terminar cada partida de preguntas, uno de los tres personajes comenta el recorrido según el resultado. Al cerrar el desafío visual, Tero o Uvita dejan un mensaje relacionado con el desempeño.
- Los diálogos aparecen en cuadros con retrato, nombre del personaje y texto. También hay un mensaje especial al alcanzar una racha de tres respuestas correctas.
- Los mensajes contemplan español, inglés, portugués y francés.
- El alcance se limita al diseño y presencia narrativa de la pandilla. No se modifican banco de preguntas, respuestas, puntuación, navegación ni reglas.



## Versión 0.21 — la pandilla del valle cobra vida

- Rediseño visual de Pichi, Tero y Uvita con ilustraciones vectoriales originales de mayor tamaño, siluetas más expresivas y detalles propios para cada personaje.
- Cada integrante recibe un rol reconocible, rasgos de personalidad y una frase característica: Pichi explora huellas, Tero observa el camino y Uvita comparte el mundo de las chacras.
- Las tarjetas ahora tienen pequeños escenarios cromáticos, placas de rol, destellos, sombras y animaciones diferenciadas; se adaptan a pantallas pequeñas y respetan movimiento reducido.
- Las mismas ilustraciones renovadas acompañan las partidas de preguntas y observación para mantener la identidad de la pandilla en todo el juego.
- El alcance de esta entrega se limita a los personajes y su presentación. No se modifican preguntas, respuestas, puntos, navegación ni reglas de juego.



## Versión 0.21 — universo ilustrado y pandilla del valle

- Se incorpora una pandilla original de personajes dibujados en SVG: Pichi, armadillo explorador; Tero, pájaro curioso; y Uvita, personaje inspirado en la uva y las chacras.
- Los personajes aparecen en la bienvenida y acompañan desafíos de preguntas y observación.
- Pichi cambia sus mensajes y expresión según el resultado de las respuestas; Tero celebra los aciertos y anima a seguir intentando.
- Se refuerza el lenguaje visual de videojuego con texturas, bordes dibujados, tarjetas de personaje, sombras de volumen y animaciones suaves.
- Las ilustraciones son vectoriales originales, livianas y adaptables a pantallas chicas; se respeta la preferencia del sistema por movimiento reducido.


## Versión 0.21 — historias locales dentro de cada partida

- Se suma una capa opcional de relatos y curiosidades locales durante el desafío de preguntas y el minijuego visual.
- Cada postal presenta título, texto, categoría y fuente; el contenido se muestra en el idioma seleccionado cuando existe traducción.
- Se puede abrir, cerrar, consultar otra historia y volver al juego sin interrumpir ni alterar la partida.
- Los relatos no son preguntas, no otorgan ni quitan puntos y no obligan a responder: su función es compartir conocimiento y memoria del lugar.
- Las historias descubiertas se incorporan a la colección existente. Se conserva la ley editorial familiar y el criterio de no inventar hechos ni testimonios.


Videojuego web familiar, móvil y gratuito para descubrir San Patricio del Chañar, Neuquén.

## Versión 0.24 — identidad de especie y rediseño ilustrado de la pandilla

- Pichi queda definido visual y editorialmente como armadillo: cuerpo bajo, hocico alargado, patas cortas y caparazón segmentado con lectura clara.
- Tero queda definido como tero común (*Vanellus chilensis*): copete oscuro, pecho negro, partes claras, alas pardo-verdosas, patas rojizas y pico con punta oscura.
- Uvita queda definida como un racimo de uvas violeta: bayas redondas agrupadas, hojas y zarcillo de vid; no como una fruta genérica.
- Se amplían las ilustraciones SVG originales con detalles propios de cada especie, se actualizan las fichas de identidad y se incorporan etiquetas de especie en los cuatro idiomas.
- Se corrigen los diálogos que presentaban a Tero como un ave que observa desde arriba: su rol se apoya en caminar, observar y alertar desde el suelo.
- Las ilustraciones son originales del proyecto. Las referencias externas se usaron para estudiar anatomía, silueta y lenguaje visual; no se copiaron imágenes de terceros con licencias no verificadas.
- No cambian las preguntas, respuestas, puntajes, progresión ni navegación del juego.

## Versión 0.21 — reinicio de partidas e identidad chañarense

- Se agrega un botón visible para reiniciar la partida actual desde el principio, tanto en el desafío de preguntas como en el juego visual. Solicita confirmación y conserva la colección, los récords y las estrellas acumuladas.
- Se distingue el reinicio de una partida del borrado total del progreso, que permanece como acción separada en Ajustes.
- La colección suma cuatro insignias chañarenses que se desbloquean por descubrimientos, respuestas correctas, recorridos y estrellas acumuladas.
- Se refuerza la identidad visual local con sellos de aventura chañarense, insignias ilustradas y detalles de diseño inspirados en el valle, el agua, la producción y la memoria del lugar.

## Versión 0.16 — volumen, pistas inteligentes y gran aventura

- Control de volumen de música de 0 a 100 %, persistente en el dispositivo y ajustable durante la partida desde Ajustes. La música mantiene su control independiente del silencio de efectos.
- Nueva Gran aventura: recorre las 21 preguntas disponibles y continúa con 10 desafíos visuales en una sola sesión extendida, combinando historia, novedades del Chañar y reconocimiento de elementos del paisaje. Está diseñada para acercarse a 30 minutos de juego tranquilo; el tiempo real depende del ritmo de cada familia.
- Las pistas se reescriben como orientaciones de razonamiento: ayudan a identificar fuentes, unidades, contexto o tipo de dato sin revelar ni señalar la respuesta correcta.
- La sesión extendida está pensada para jugar con calma y sumar exploración, lectura de fuentes y pausas; la duración real depende del ritmo de cada familia.

## Versión 0.15 — créditos, difusión y terminación

- Se incorpora una pantalla de créditos con identificación de idea, dirección y desarrollo (Elías Martínez), producción (Ocarina Producciones), fuentes de contenido, atribuciones visuales, música y tecnología.
- Se incorpora difusión directa por WhatsApp con un mensaje breve, enlace canónico y apertura de WhatsApp o WhatsApp Web.
- Se agrega la acción para copiar el texto y el enlace, con alternativa compatible cuando el portapapeles moderno no está disponible.
- Se agrega la API de compartir del dispositivo cuando el navegador la admite.
- Se incorporan metadatos Open Graph y Twitter para que los enlaces puedan mostrar título, descripción e imagen de vista previa en aplicaciones compatibles.
- Se unifica la URL pública canónica para evitar compartir enlaces con parámetros o anclas.
- Se actualiza la caché offline y el versionado de recursos sin modificar ni borrar el progreso guardado.
- Se conserva la ley editorial familiar, la navegación, los modos de juego, los cuatro idiomas y las opciones de accesibilidad.

## Versión 0.14 — Navegación confiable y recompensas de juego

- Se unifica la navegación con delegación de eventos: todos los botones de inicio, volver y cambiar de sección comparten un único sistema y también funcionan en elementos creados dinámicamente.
- Cada destino se valida antes de abrirse; si falta una pantalla, el juego informa y ofrece volver al inicio en lugar de dejar al jugador sin respuesta.
- Se eliminan los listeners duplicados de volver al menú.
- Se fuerza la actualización del núcleo JavaScript con una URL versionada y una estrategia de red primero con caché de respaldo.
- Se actualiza la caché offline y se conserva el progreso local.
- El minijuego visual suma 50 estrellas por acierto y las incorpora al total acumulado.
- Se unifica el nombre del modo de actualidad como **Novedades del Chañar** dentro de la partida.

## Versión 0.13 — Juego amable para todas las edades

- Se establece una ley editorial permanente: VILLA PELÓN es un videojuego familiar, amable, alegre y apto para todo público.
- Quedan fuera de las partidas los contenidos partidarios, electorales, policiales, delictivos, violentos, de accidentes y de conflictos que puedan convertir el juego en un espacio de discusión.
- La actualidad se presenta como **Novedades del Chañar**: cultura, turismo, naturaleza, producción, gastronomía, deportes, espacios comunitarios, actividades y propuestas locales. Cada novedad conserva fecha y fuente; un dato fechado no se presenta como si fuera una situación en vivo.
- Las preguntas deben ser directas, con una sola interpretación, cuatro opciones distintas, una única respuesta correcta y una explicación amable para cada opción. No se permiten trampas, dobles sentidos, ironías hirientes ni opciones engañosas.
- Los errores no ridiculizan ni castigan: explican con claridad y animan a seguir. Los resultados celebran el recorrido y el aprendizaje, no comparan a integrantes de una familia.
- El núcleo incorpora un filtro técnico que excluye preguntas que no cumplan la estructura básica o que incluyan términos de temas expresamente excluidos. Este filtro ayuda, pero no reemplaza la revisión humana de claridad, contexto y tono.
- Se suaviza el lenguaje de portada, exploración, Tratayén y resultados; el juego invita a descubrir en equipo.
- Se mantienen los cuatro idiomas, el progreso local, la accesibilidad, la música instrumental original opcional y el modo sin conexión.

### Control editorial obligatorio para futuras preguntas

Antes de incorporar una pregunta, verificar: ¿la entiende un chico y también una persona mayor?, ¿se interpreta de una sola manera?, ¿tiene una respuesta verificable?, ¿las cuatro opciones son respetuosas y plausibles?, ¿la explicación enseña sin avergonzar?, ¿el tema suma curiosidad y disfrute familiar? Si alguna respuesta es no, la pregunta no se publica.

## Versión 0.12 — Chañar vivo: actualidad y gran recorrido

- Se incorporan cinco desafíos de actualidad local con fecha y fuente: Casa de Turismo, muestra fotográfica Huellas, Agua y Tierra, Centro Deportivo Comunitario, sala de elaboración de alimentos y Feria Sabores y Amigos.
- La actualidad se presenta como información fechada. Los porcentajes de avance y las condiciones operativas se identifican como datos publicados en una fecha, nunca como estado presente sin nueva verificación.
- Nuevo modo **Actualidad local**: cinco preguntas sobre acontecimientos y proyectos recientes de San Patricio del Chañar.
- Nuevo modo **Gran recorrido**: diez preguntas, cinco de memoria e historia y cinco de actualidad.
- La aventura mixta combina tres preguntas históricas y dos actuales; la misión diaria incluye una de actualidad y cuatro de memoria, con selección estable para ese día.
- La actualidad suma 125 puntos por acierto; la memoria, 100. Se conserva la bonificación de racha y la reducción por usar pista.
- El resultado separa aciertos de actualidad y memoria para que se vea qué parte del recorrido se dominó.
- La colección incorpora cinco descubrimientos locales nuevos, con fuentes y fecha de publicación.
- Se conserva el contenido anterior, la accesibilidad, los cuatro idiomas de interfaz, el sonido opcional y el modo sin conexión.

## Versión 0.11 — aventura ampliada y jugabilidad renovada

- La portada gana jerarquía visual, capas de profundidad y un lenguaje gráfico más cohesivo.
- El desafío muestra la zona temática de cada pregunta, con iconografía vinculada al dato que se está descubriendo.
- Banco ampliado de 8 a 16 preguntas: historia institucional, presa, agua, producción, origen del nombre, Tratayén y memoria de la colonia japonesa.
- Se incorporan preguntas de comprensión, interpretación de fuentes y conversiones sencillas; no todo se resuelve memorizando fechas.
- Cada respuesta conserva explicación y acceso a su fuente; las preguntas sobre Tratayén distinguen expresamente hipótesis de hechos confirmados.
- Sistema de puntos: 100 por acierto, 70 si se utilizó una pista y 25 extra por mantener una racha. Los puntos acumulados se guardan en el dispositivo.
- El cierre de partida muestra rango, precisión, aciertos, puntos obtenidos y puntos acumulados.
- La colección suma el total de puntos; reiniciar el progreso también reinicia ese contador.
- Se conserva la misión diaria reproducible de cinco preguntas, las partidas de cinco rondas, cuatro idiomas de interfaz, accesibilidad y modo sin conexión.

## Versión 0.10 — entrega, actualización y publicación

- Identificación 0.11 unificada en portada, pie, metadatos y núcleo JavaScript.
- Service worker con caché villa-pelon-shell-v012; elimina cachés anteriores al activarse.
- Registro del service worker con updateViaCache: none y comprobación de actualización al cargar la aplicación.
- Se incorpora publicación automatizada con GitHub Actions, validación de sintaxis JavaScript y despliegue de GitHub Pages desde la rama main.
- Se conserva la experiencia 0.9: lectura en voz alta, texto grande, alto contraste, música instrumental original, cuatro idiomas, misión diaria, progreso local y juego visual.
- La actualización no borra el progreso guardado en el dispositivo.

## Versión 0.9 — Legibilidad, accesibilidad y experiencia móvil

### Corrección visual principal
- Se corrigió el contraste del lema de portada **«El Chañar está lleno de secretos. ¿Los descubrimos?»**: ahora aparece en texto claro, con fondo oscuro propio, borde, espaciado y sombra para sostener la lectura sobre el paisaje.
- Se retiraron todas las referencias y enlaces a Larva. La música que permanece es una melodía instrumental original sintetizada en el navegador.
- Se ajustaron los controles de la pantalla de juego para ampliar su área táctil.

### Nuevas funciones
- **Lectura en voz alta:** botón para escuchar la pregunta en el idioma elegido, usando las voces disponibles en el dispositivo. Se detiene al cambiar de pantalla, avanzar o responder.
- **Texto grande:** preferencia de accesibilidad persistente en el dispositivo.
- **Alto contraste:** preferencia visual persistente para reforzar la lectura de títulos, textos, tarjetas y controles.
- Las nuevas funciones y etiquetas están traducidas a español, inglés, portugués y francés.
- La música puede seguir activándose o silenciándose desde el encabezado o Ajustes.

### Criterios de diseño y producto
- Prioridad a una experiencia vertical, táctil y clara, con acciones grandes y sin instrucciones largas.
- La portada comunica primero el lugar y luego invita a jugar.
- Se evita incorporar temporizadores o castigos que conviertan una experiencia familiar en una prueba de velocidad.
- La información histórica conserva sus fuentes; las mejoras de interfaz no alteran el contenido documental.
- Sin cuentas, sin recopilación de datos personales y sin servicios pagos.

## Versión 0.8 — Lectura clara y nuevas herramientas de juego

- Mayor tamaño e interlineado en textos, preguntas, explicaciones y fuentes.
- Barra de avance, puntos y racha de respuestas correctas.
- Pista contextual y opción para pasar una pregunta.
- Mejor récord de racha guardado en el dispositivo.
- Controles de juego traducidos a cuatro idiomas.

## Versión 0.7 — Chañar jugable, misión diaria y modo sin conexión

- Se amplió el archivo local con nuevos descubrimientos sobre el origen del nombre Chañar, el desarrollo frutícola y la memoria de la colonia japonesa.
- Se incorporó una zona de exploración dedicada a la memoria de las familias y la colonia japonesa. El relato se presenta con atribución periodística y sin inventar nombres ni testimonios.
- El banco de preguntas verificables creció de seis a ocho. Cada partida habitual sigue ofreciendo cinco preguntas.
- Nueva **Misión de hoy**: cinco preguntas seleccionadas de forma determinista por fecha local.
- `core.js` concentra el mezclador aleatorio correcto, la selección diaria reproducible y una capa de almacenamiento local tolerante a restricciones del navegador.
- `sw.js` incorpora una caché de la aplicación para volver a abrir el juego sin conexión después de una primera carga exitosa. Las fotografías externas pueden necesitar conexión.
- `manifest.webmanifest` describe el juego como experiencia móvil instalable cuando el navegador y GitHub Pages lo permiten.

### Fuentes históricas añadidas
- [Neuquén Informa — Reseña histórica de San Patricio del Chañar](https://www.neuqueninforma.gob.ar/noticias/2014/05/22/48785-jorge-sapag-asistira-al-41-aniversario-de-san-patricio-del-chanar): origen del nombre y primeras cantidades industriales de fruta.
- [LM Neuquén — Las imágenes de la primavera llegan a la Bodega Familia Schroeder](https://www.lmneuquen.com/neuquen/las-imagenes-la-primavera-llegan-la-bodega-familia-schroeder-n942307): muestra Harú, floración frutal y memoria de la colonia japonesa.

## Versión 0.6 — Aventura visual, postales locales y música

- Interfaz de videojuego con fondos atmosféricos, relieve, marcos de pergamino, botones táctiles y animaciones suaves.
- Paleta inspirada en el valle: agua, tierra, vegetación, floración y luz cálida.
- Postales del balneario municipal, la chacra municipal y la floración de los frutales.
- Melodía ambiental instrumental original generada en el navegador con Web Audio API.
- Efectos sonoros y música de fondo se controlan por separado.

### Fuentes visuales y culturales
- [Municipalidad — Nuestra ciudad](https://sanpatricio.gob.ar/nuestra): fotografías y descripciones del balneario municipal y la chacra municipal.
- [LM Neuquén — De desierto a la Fiesta del Pelón](https://masp.lmneuquen.com/fruticultura/de-desierto-la-fiesta-del-pelon-la-evolucion-san-patricio-del-chanar-y-sus-tradiciones-n1228109): fotografía de floración frutal.
- [Municipalidad — Identidad](https://sanpatricio.gob.ar/identidad): historia local y memoria del territorio.
- [Municipalidad — Qué hacer](https://www.sanpatricio.gob.ar/quehacer): circuito agroturístico, río y actividades.

## Tecnología
Sitio estático con HTML, CSS y JavaScript; publicación prevista en GitHub Pages. El proyecto no necesita cuenta ni instalación para jugar desde el navegador.


## Versión 0.28 — La ronda de la pandilla y experiencia móvil

- Se incorpora **La ronda de la pandilla**, una sección independiente de las partidas: Rulo, Uma y Kiko conversan, hacen comentarios humorísticos y presentan curiosidades e historias locales.
- El recorrido usa fichas ya documentadas del banco local, mantiene el texto factual y ofrece el enlace a la fuente original. No otorga puntos ni exige responder.
- Se incorporan navegación anterior/siguiente, escenas numeradas y adaptación a los cuatro idiomas disponibles.
- Se refuerza la presentación móvil con tarjetas de diálogo, retratos, botones táctiles, jerarquía visual y ajustes para pantallas angostas.
- Se corrigen validaciones de publicación que aún exigían nombres y rótulos de una versión anterior de la pandilla.
- Se actualizan el núcleo y la caché offline a 0.28. El progreso local se conserva.


## Versión 0.29 — El club del mate y las aventuras

- La sección independiente se transforma en **El club del mate y las historias**: nueve escenas dialogadas y humorísticas sobre historia, agua, producción, territorio y memoria local.
- Rulo, Uma y Kiko tienen intervenciones propias, remates y pequeñas aventuras. El tono es familiar, amable y chañarense.
- Se suma un botón de **Otra ocurrencia**, con 15 comentarios cortos sobre mateadas, meriendas, expediciones y disparates cotidianos.
- Las escenas distinguen ficción humorística de datos documentados; cada dato conserva su texto factual y enlace a la fuente.
- El diálogo extendido está en español; los textos factuales siguen disponibles en los cuatro idiomas ya soportados.
- Se actualiza la caché offline y la versión del núcleo a 0.29.

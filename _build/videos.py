"""Vídeos tutoriales en las fichas (diseño D, elegido por Jorge el 2-12-2026).
Solo vídeos revisados a mano: canal de docentes o el oficial, en español o con subtítulos, que se puedan insertar.
La portada se guarda en /video/<id>.jpg (960 px) para que la ficha no se conecte con YouTube hasta que se pulse.
Se carga desde youtube-nocookie.com. `ytx` añade parámetros al reproductor (subtítulos en español, por ejemplo)."""

VIDEOS = {
    "blooket": dict(yt="WCfddotfVj4", titulo="Blooket: lo nuevo y cómo se usa", dur="8:03", canal="Aula de Medios",
                    fecha="24 de noviembre de 2026",
                    ensena="Crear preguntas, asignar tareas, cómo juega el alumnado, los resultados y los modos de juego. También qué trae la versión gratuita"),
    "wayground": dict(yt="UNHLIXYdn1o", titulo="Crear un cuestionario en Wayground desde cero", dur="6:04", canal="Aula Digital 360",
                      fecha="20 de agosto de 2026",
                      ensena="Crear un cuestionario paso a paso con el nombre y la interfaz nuevos (antes Quizizz)"),
    "scratchjr": dict(yt="UeqoqaLMwQw", titulo="Aprendiendo a usar ScratchJr", dur="6:49", canal="Proyecto EMC",
                      fecha="22 de agosto de 2023",
                      ensena="La pantalla, los bloques y un primer proyecto. La aplicación apenas ha cambiado desde entonces"),
    "appinventor": dict(yt="uOC58_ZCbiU", titulo="Primeros pasos con App Inventor", dur="11:52", canal="MIT App Inventor (oficial)",
                        fecha="29 de octubre de 2026", ytx="&cc_load_policy=1&cc_lang_pref=es",
                        ensena="Crear la primera aplicación y probarla en el móvil, con la versión actual",
                        idioma="En inglés, con los subtítulos en español activados. Si no salen, pulsa CC en el reproductor. En la rueda de ajustes también puedes elegir el audio doblado al español"),
    "phet": dict(yt="qFGCrghpmTg", titulo="Guía de inicio de PhET", dur="5:52", canal="PhET (oficial, en español)",
                 fecha="30 de marzo de 2023",
                 ensena="Buscar simulaciones, moverse por la web y encontrar las actividades y los recursos para docentes"),
    "musescore": dict(yt="k1XU6tEA2zY", titulo="MuseScore desde cero", dur="9:26", canal="Marcelo Fernández",
                      fecha="24 de marzo de 2023",
                      ensena="Instalarlo, crear una partitura, escribir notas con el teclado, añadir dinámicas y repeticiones y exportarla. Con MuseScore 4"),
    "wooclap": dict(yt="EY9_Nacneuw", titulo="Wooclap: la guía del profesor", dur="10:35", canal="Wooclap (oficial)",
                    fecha="24 de marzo de 2026",
                    ensena="Crear un evento y sus preguntas, lanzarlas en directo con el código QR, importar preguntas y añadir presentaciones"),
    "audacity": dict(yt="WujMoY8Ts9Q", titulo="Audacity 4 desde cero", dur="18:09", canal="Mejor Con Un Ejemplo",
                     fecha="11 de septiembre de 2026",
                     ensena="Instalar Audacity 4, conocer su nueva interfaz, grabar y editar los clips. Es largo, pero tiene capítulos"),
    "clipchamp": dict(yt="jwFr1jePaS0", titulo="Crear vídeos con Clipchamp", dur="12:19", canal="Saber Programas Imagen",
                      fecha="1 de marzo de 2023", ytx="&cc_load_policy=1&cc_lang_pref=es",
                      ensena="Crear un vídeo, añadir imágenes, recortar, poner transiciones y textos y exportarlo. Clipchamp ha cambiado algo desde entonces, pero los pasos son los mismos"),
    "additio": dict(yt="TGGBp3DAcnw", titulo="El cuaderno de notas de Additio", dur="3:10", canal="Additio App (oficial)",
                    fecha="27 de diciembre de 2023",
                    ensena="Un recorrido rápido por el cuaderno: grupos, tipos de evaluación, rúbricas y competencias"),
}

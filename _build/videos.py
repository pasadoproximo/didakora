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
}

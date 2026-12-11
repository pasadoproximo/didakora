# Didákora · herramientas digitales para docentes

Web estática de Jorge Delgado Aguilera (antes «Caja de herramientas digitales» del portfolio pasadoproximo.github.io).
Se publica con GitHub Pages desde el repo `didakora` en su dominio propio, **https://didakora.es** (desde el 21-11-2026:
archivo `CNAME` en la raíz; DNS en OVH con los cuatro A de GitHub Pages y `www` como CNAME de `pasadoproximo.github.io`).
La antigua dirección pasadoproximo.github.io/didakora/ redirige sola al dominio. Hay `.nojekyll`.

## Estructura

- `_build/build.py` → genera todas las páginas (portada, `todas/`, `destacadas/` (sin enlace en el menú ni en la portada desde el 22-10-2026), `categorias/`, una ficha por herramienta,
  `sobre-mi/` y 404). **Las páginas son generadas: no editarlas a mano.** Las rutas cuelgan de `B` (`""`: la raíz de
  didakora.es) y las direcciones públicas, de `WEB` (`https://didakora.es`); `SITE` es el portfolio. Solo si hubiera que volver
  a github.io: `DK_BASE=/didakora python _build/build.py`.
- `tools.js` → los datos de las herramientas (`SECTIONS`, `TOOLS`, `RECIENTES`, `CHANGES`). `logos/` → logos de cada herramienta.
  `RECIENTES` = las últimas añadidas, de la más reciente a la más antigua (máximo 12, cada una con texto corto): salen en
  «Añadidas recientemente» de la portada (las 4 primeras, bajo las categorías) y en `/nuevas/` («Nuevas» en el menú).
  `fija:true` en una entrada la deja siempre delante (`nuevas_lista()` en `build.py`) y no se quita al pasar de 12: Ejemplode, desde el 10-12-2026, hasta que Jorge diga.
- **Citas** (10-12-2026, Jorge): franja en la portada, encima de «¿Echas en falta una herramienta?», sin título visible (`franja_citas()` en `build.py`, datos en `_build/citas.py`).
  Solo citas reales con permiso por escrito, tal como las autorizó. Con menos de 5, píldoras quietas y centradas. Con 5 o más, cinta lenta con botón de pausa (sin moverse si el sistema pide menos animación).
  Primera: Mauricio del Moral, de Ejemplode (permiso del 3-12-2026).
- `_build/didakora.css` y `_build/didakora.js` → se copian a la raíz al generar. Si cambian, subir `V` en `build.py`.
- `didakora-datos.js` → generado (categoría, etapas, logo y apartado de cada herramienta para el listado).
- Buscador: `dkMotor` en `didakora.js` puntúa por nombre, descripción, categoría, apartado, materia, etapa e ideas;
  entiende plurales, verbos en infinitivo frente a «crea», «compone» o «escribe» (`verbo()`, con `NOVERB` para «solar», «familiar»…), sinónimos (`SYN`), frases (`PHRASES`), principio de palabra y una errata; ordena por relevancia y, si
  nada tiene todas las palabras, enseña las parecidas. **Tras tocar datos o buscador: `node _build/probar_buscador.js`**
  (busca cada herramienta por nombre, palabras, principio, nombre anterior y con errata, más búsquedas habituales de clase;
  las de `RECIENTES` también por sus búsquedas típicas `q`, que deben sacarlas entre las 5 primeras).
- `_build/fichas.py` → contenido de cada ficha: «Qué es» (`q`), usos generales (`usos`) y, para docente y recursos,
  dispositivos (`disp`) y cuenta (`cta`). Si se añade una herramienta a `tools.js`, hay que añadir su ficha aquí
  (el build se para si falta). Ficha: cabecera (volver, logo, nombre, botón «Ir a…»), «Qué es» y «Ficha rápida»
  (categoría, etapa, dispositivos, cuenta + edad mínima y avisos en pequeño) del mismo tamaño, usos debajo y alternativas.
  Sin referencias al año en que se añadió cada herramienta.
  Lo que **no se ve** en la ficha: `coste` (solo lo usa el buscador) y un `datos` que empieza por «Con la cuenta del centro»,
  «Usa la cuenta del centro» o «Trabaja con la cuenta del centro» (`build.py`, en `ficha()`). El aviso «Trabaja con IA: no
  introduzcas datos personales» solo sale en las del alumnado (Aula) cuya descripción habla de IA (`uses_ai`); las del
  docente no lo llevan salvo que lo diga su `datos`. Lo que está en rojo en la guía de protección de datos del INTEF va en
  `intef` (`"rojo"`, o `"ver"` si el alumnado puede ver lo del docente sin registrarse), no en `datos`, y excluye la herramienta de las sesiones.
  La fila «Guía del INTEF» de la Ficha rápida, el comparador y `/semaforo/` salen de `_build/intef.json` (guía v3.0, leída el 24-11-2026: color y condición
  de cada uso). Toda herramienta nueva necesita su entrada ahí, aunque sea `{"u": [], "n": ""}` (no la analiza): si falta o no casa con `intef`, el build se para.
  El amarillo no es «con cuidado»: la guía parte de no usarla salvo requisitos.
  Si cambia esa lógica de `build.py`, actualiza estas líneas.
  La Ficha rápida acaba con «Revisada» (día, mes y año): `rev:"AAAA-MM-DD"` en la herramienta o, si no lo tiene, `REV` en `build.py`
  (la revisión general). El Administrador pone `rev` al dar de alta o cambiar una herramienta; comprobar el enlace no cuenta.
  Lo que puede cambiar (un nombre nuevo, un cierre, un precio) va con su fuente bajo «Qué es»: `fu=dict(t, url, fecha)` en
  `fichas.py` → «t (anuncio oficial, comprobado el DD/MM/AAAA). Si cambia, lo anoto aquí.» (`fuente_q()` en `build.py`; `enlace`
  cambia el texto del enlace). Solo con enlace oficial abierto; lo que dice `fu` no se repite en `q`. El Rastreador vuelve a abrir
  cada `fu.url` en cada ciclo. Primera: NotebookLM (23-10-2026).
  «Para saber más» (bajo «Ir a…»): `faq=[dict(p, r, url, fuente, fecha)]` en `fichas.py` (`saber_mas()`), de 3 a 5 preguntas que
  no repiten la Ficha rápida, cada una con su fuente oficial y fecha. Desde el 11-12-2026 las llevan todas: el build dice al acabar cuántas y cuáles no. También se para si hay una coma antes de «y» en `tools.js` o `fichas.py`. `python _build/comprobar_enlaces.py --fuentes` prueba además las fuentes `fu` y `faq` de las fichas. Para saber cuáles faltan: `python -c "import sys;sys.path.insert(0,'_build');import fichas;print([k for k,v in fichas.F.items() if not v.get('faq')])"`. Las altas nuevas las traen propuestas por el Coordinador y aprobadas por Jorge.
- SEO y GEO (todo generado por `build.py`, no editar a mano): título de cada ficha «Nombre: qué es y cómo se usa en clase», sin «· Didákora» y de 60 letras como mucho (`titulo_buscador()`,
  11-12-2026). Descripción con qué es, la cuenta, la etapa y lo que trae la ficha (`descripcion_buscador()`, frase corta a mano en `QCORTO` si la primera de «Qué es» no deja sitio).
  Categorías con `CAT_SEO`, alternativas con el número delante; datos estructurados JSON-LD en cada página (`ld_html()`: web, Jorge, ficha con la herramienta como
  `Thing` (no `SoftwareApplication`: Google exige precio o valoraciones, que no tenemos), preguntas con `FAQPage`, categorías, posts y «Sobre mí»); `sitemap.xml` con `lastmod` y `llms.txt`.
  Migas de pan solo en los datos estructurados (`migas()`: fichas, categorías y posts; no se ven). Tarjeta al compartir completa en
  `head()` (`og:url`, `og:site_name`, `og:locale`, `twitter:image`, `max-image-preview:large`). Cada ficha tiene su imagen para
  compartir, `og/<id>.png` (nombre, logo y categoría con la marca): la pinta `_build/og.py` desde el build (necesita Pillow; sin
  Pillow se quedan las que hubiera) y solo repinta las que cambian (`og/claves.json`); los posts comparten su miniatura. (22-11-2026)
  Fila «Compartir» (`compartir()` en `build.py`, 22-11-2026): iconos de WhatsApp, Telegram, LinkedIn, X, Facebook, correo y copiar enlace, al pie de la tarjeta
  «Qué es» de cada ficha y bajo la imagen de cada post (como en los periódicos). Instagram no admite compartir enlaces desde una web.
  `robots.txt` en la raíz del repo (desde el 21-11-2026, con el dominio propio; antes lo ponía el portfolio). No lo genera `build.py`.
- Portada: bajo el párrafo del hero, la autoría (`autoria()` en `build.py`, brief del portfolio v3): foto, «Revisado a mano por
  Jorge Delgado Aguilera» (enlaza al portfolio), el número de herramientas y el mes de la última revisión, calculados solos.
  Solo es verdad si Jorge ve cada cambio: los agentes proponen y él aprueba y publica.
- Alternativas de cada ficha «en rueda» dentro del apartado, salvo las fijadas a mano en ALT_FIJAS de build.py (Música y Arte y Kdenlive, desde el 2-12-2026). El build se para si alguna herramienta no sale como alternativa en ninguna ficha.
- `_build/marca.py` → genera los logos de `marca/` con el nombre en trazos (necesita `fonttools` y `uharfbuzz`;
  fuente en `_build/fuentes/`, licencia OFL). Las PNG de `marca/` (og, icono, redes, avatar) se sacaron con el navegador.
- **Actualidad** (`/actualidad/` y `/actualidad/<slug>/`): el blog de noticias de educación digital. Cada post es
  `_build/actualidad/<slug>.json` (secciones `texto`, `destacado`, `lista`, `pasos`, `oficial`, `video`, `imagen` y `cita`;
  ver la sección «actualidad» de `build.py`) con sus imágenes en `actualidad/<slug>/img/`. Se lee de corrido como un
  artículo (no en tarjetas). Mientras no hay ningún post, la web no cambia; con el primero aparecen «Actualidad» en el menú
  (hasta 840 px el menú es un botón en la barra que abre un panel abajo con todas las secciones e iconos, `MENU_I`, diseño D elegido por Jorge el 24-11-2026) y los últimos posts en la portada. Los vídeos van como enlace, sin reproductor.
  Diseño fijado por Jorge el 22-10-2026: post con volver arriba a la izquierda, título, tema y fecha, entradilla, portada
  21:9 a todo el ancho (16:9 en el móvil), texto en Literata en una columna centrada de 820 px y botones a la derecha;
  tarjetas con la miniatura (tema y fecha dentro), título de dos líneas y descripción de cuatro. Las imágenes salen de
  `_build/miniatura.py` (foto con licencia y duotono navy y cielo, forma coral, aro blanco y gancho corto; o ilustración).
  Vista previa sin publicar: `python _build/build.py --vista <post.json> <carpeta>`.
  Feed RSS 2.0 en `/rss.xml` (`rss()` en `build.py`, se regenera con el sitio), enlazado con `<link rel="alternate">` en
  la cabecera de todas las páginas mientras haya posts.
- `_build/capturas.py` también captura cualquier página con `nombre=ruta` (p. ej. `boletin-1=boletin/1`).
- **Elige tu sesión** (`/sesion/`, antes «Monta tu sesión», rehecha el 24-11-2026): entrada con cuatro desplegables y las sesiones de tres en tres en columnas de color, como el comparador
  (diseño A, elegido por Jorge), y ficha propia en `/sesion/<id>/` (minutos, agrupamiento, preparación, plan sin wifi e imprimir), que Jorge prefirió a la de la maqueta.
  Las sesiones se escriben en `_build/sesiones.py`. El build se para si los minutos no suman, si hay más de dos herramientas, si alguna está en rojo en la guía
  del INTEF, si no vale para la etapa o si hay punto y coma o coma antes de «y». Se escribe «el wifi».
  Cada sesión tiene su PDF (`pdf/<id>.pdf`, diseño A «tipográfica», elegido por Jorge el 24-11-2026): lo imprime `_build/pdf.py` con Chrome desde el build (solo las que cambian).
  El desarrollo, la rúbrica y el dibujo están en `_build/sesiones_doc.json`. La rúbrica cita el criterio por su clave (decreto, área, curso y código) y el texto sale
  de `_build/criterios_boe.json` (RD 95, 157, 217 y 243/2022, extraídos del BOE consolidado el 24-11-2026: los criterios sin número son los únicos de su competencia).
  Nunca escribir a mano un criterio. Norma estatal, con aviso de consultar la comunidad. Sin dibujos de agrupamientos. Puntos en lugar de casillas.
  Páginas por etapa y objetivo (11-12-2026): `/sesion/<objetivo>/<etapa>/` (`repasar/secundaria`…), solo las combinaciones con 2 o más sesiones. Son «Elige tu sesión» ya filtrada,
  con su título. Al cambiar un filtro vuelve a `/sesion/?…`. Van al sitemap y cada sesión las enlaza en «Más como esta». Sin bloques de enlaces ocultos ni visibles para Google (Jorge los quitó).
  Calendario (`/sesion/calendario/`, `CAL` en `build.py`): una sesión por semana ligada a un día mundial o internacional comprobado, con `didakora.ics`. Franja «Esta semana» encima de los
  filtros de `/sesion/` (la elige el navegador por la fecha) y tarjeta «Calendario» en la portada, en «¿No sabes por dónde empezar?» (mismas tarjetas que las categorías, justo debajo de ellas). Hay que ampliar `CAL` antes de abril de 2027.
  Prueba: `node _build/probar_sesion.js`.
- Etapas (`etapas()` en `build.py`): revisadas el 23-11-2026 (Infantil 18 herramientas del alumnado, Primaria 41); las del alumnado son de Secundaria salvo las de `SOLO_IP` (GCompris, Tux Paint y ScratchJr, altas del 23-11-2026 para
  Infantil y Primaria); `REPO_I` y `REPO_P` dicen cuáles valen además para Infantil y Primaria. Las cuatro altas de Infantil (con Chrome Music Lab) están
  en verde en la guía de protección de datos del INTEF (versión 3.0, junio de 2026) y llevan su logo oficial.
- **Idiomas** (23-11-2026): apartado de «Explorar por materias» (`cat:"idiomas"` en `tools.js`) y materia en «Elige tu sesión». Nueve fichas (la de TV5MONDE, del 24-11-2026) y, del 23-11-2026: LearnEnglish Kids y Teens
  (British Council, con su logo), Write & Improve, Forvo, DeepL, Dicta2.0, Traductor de Google y Apertium (las cinco últimas, en verde en la guía del INTEF, sección
  «Idiomas y revisión de textos»). Sin añadir por falta de fuente oficial comprobada: Language Reactor.
  Al dar de alta una herramienta se busca también su icono oficial (128×128 en `logos/`, con `python _build/logo.py <imagen> <id>`).
- **Comparar, Alternativas y Colecciones** (24-11-2026, de la investigación de webs similares; datos en `_build/guias.py`, textos propuestos por revisar):
  `/comparar/` (`comparar()`: dos o tres herramientas lado a lado, se comparte con `?c=id,id`; diseño elegido por Jorge el 24-11-2026: una columna de color por herramienta, con el «Si…» de `ALTERNATIVAS` en grande (o qué hace, si no hay), solo los datos que cambian y debajo en qué coinciden),
  `/alternativas/` y `/alternativas/<id>/` (`ALTERNATIVAS`: «Mejor si…» de cada alternativa, que el comparador reutiliza en «Para decidir») y
  `/colecciones/` y `/colecciones/<slug>/` (`COLECCIONES`; «Aula sin dispositivos» recoge lo útil de Plan B, retirada el 24-11-2026). Entradas: tres tarjetas en la portada (`bloque_guias()`)
  y un botón junto a «Herramientas alternativas» de cada ficha. Cada «mejor si» sale de lo que ya dice la ficha: no añadir datos nuevos ahí.
- **Boletín** (1-12-2026, decisión de Jorge): semanal en **beehiiv**, plan gratuito, `https://didakora.beehiiv.com` (remitente `didakora@mail.beehiiv.com`, doble confirmación, plantilla «Didákora semanal»). La web solo **enlaza** a `/subscribe` desde la caja `caja_boletin()` de `build.py` (al final de cada post, de `/actualidad/` y de la portada): sin formularios ni código de terceros. Sin dirección postal de Jorge: beehiiv pone la suya en el pie. Tercera excepción a «sin servicios externos», recogida en la página de privacidad.
- **Vídeos tutoriales** (2-12-2026, decisión de Jorge): tarjeta «Cómo se usa, en pocos minutos» (diseño D) entre la ficha y los botones, solo en las fichas de `_build/videos.py`. Portada propia en `/video/<id>.jpg` (960 px) y YouTube desde youtube-nocookie.com **solo al pulsar** (`didakora.js`). Cuarta excepción a «sin servicios externos», recogida en privacidad. Se eligen a mano: canal docente u oficial, en español o con subtítulos, insertable (oEmbed 200). Si no hay uno bueno, vídeo propio con ElevenLabs (`propuestas/video/unsplash/`: `montar.py`, portada en `miniatura.html`), pero gasta créditos. Va con `mp4=True` en `videos.py` y se sirve desde `/video/<id>.mp4`, sin YouTube (Unsplash, 2-12-2026).
- **Software libre** (1-12-2026, Jorge): `sl: true` en `_build/intef.json` para las 47 herramientas con «SÍ» (el build las cuenta al acabar y se para si la colección no coincide con `sl`) en la columna de software libre de la guía del INTEF v3.0 (la «X» no se marca: puede ser que no lo comprobó). Sale como fila «Software libre» en la Ficha rápida, como filtro en `/todas/` (`?libre=1`) y como colección `/colecciones/software-libre/`. Una herramienta nueva solo se marca con el «SÍ» de la guía.
- `/privacidad/` (texto en `_build/privacidad.html`): si cambian el contador, el alojamiento o lo que guarda «Mi caja», hay que cambiarla.
- **Mi caja** (`/mi-caja/`, 24-11-2026): herramientas y sesiones guardadas en el navegador (`dk-caja`) y compartidas con `?h=…&s=…`; botón en fichas y sesiones (`boton_caja()`).
  Menú (Jorge, 24-11-2026): en ordenador, Herramientas · Elige tu sesión · Actualidad · Mi caja (con el número arriba a la derecha, sin icono) · Sobre mí.
  En el móvil, el panel con todas las secciones y la casilla azul «Mi caja» con el número dentro de la caja, solo si hay algo guardado. No tocar el del móvil.
- Letras alojadas en `letras/` (OFL): la web no pide nada a Google. El correo de contacto se lee de la variable de entorno `DK_CORREO` (sin ella, el build se para).
- Altas del 24-11-2026: 12 (150 herramientas). **Educación Física** (`cat:"ef"`) es apartado de «Explorar por materias» y materia en «Elige tu sesión»; primera ficha, Kinovea.
- Altas del 26-11-2026: 6 (156 herramientas), de revisar listas de gamificación de Educación 3.0 e Ingenioteka: Socrative, Quizlet, JeopardyLabs y Cerebriti
  (Participar y repasar), Minecraft Education (Crear, de pago con licencia del centro) y Falstad (Ciencias, en verde en la guía del INTEF). Colección nueva «Jugar para repasar». Descartadas: Gimkit, AhaSlides, Bubbl.us, Popplet y MyClassGame (rojo en la guía),
  Infogram (18 años o permiso familiar, cuenta por alumno y proyectos públicos en Google), CodeCombat (casi todo de pago), ThingLink (solo prueba de 30 días),
  Poll Everywhere, Brainscape, EasyEDA, Pear Deck y ClassPoint (repiten lo que hay). TypingClub entra con el aviso de anuncios (Jorge, 26-11-2026).
  Después, del directorio de herramientas de Juan José de Haro (herramientas.tiddlyhost.com) cruzado con la guía del INTEF: Kdenlive y GIMP (verdes, 158 herramientas).
  También MindMup (probado en el navegador: sin cuenta el mapa es temporal y se exporta), Musopen (`intef:"ver"`: partituras en verde, música en rojo. Su web bloquea a los robots: se leyó con Chrome)
  y el Repositorio de recursos educativos digitales, antes de Vibe Coding Educativo (Recursos, enlazado con texto propio, sin copiar sus fichas.
  Nombre y guía del INTEF corregidos el 26-11-2026 tras avisar su autor: verde, p. 194, como «Repositorio de aplicaciones educativas»). 161 herramientas.
  Después, Shotcut, RubiStar (logo: su nombre con la estrella, no hay icono cuadrado) y Calibre, todas en verde, y TypingClub con el aviso de anuncios (decisión de Jorge). 165 herramientas.
  JeopardyLabs ya tiene logo: el átomo recortado de la cabecera de su web.
- Altas del 11-12-2026: 14 (199 herramientas), de las candidatas en verde de la guía del INTEF revisadas ese día: Gobstones, Pilas Bloques, PSeInt, Sweet Home 3D, KiCad, ChemCollective (Ciencias), Machine Learning for Kids (IA), Pencil2D (Música y Arte, con su línea en `ALT_FIJAS`), GeoSapiens (Geografía e Historia), Cyberscouts (Participar y repasar), Lumi, Ardora y Pictotraductor (Docente) y AseguraTIC (Recursos). Pilas Bloques, Machine Learning for Kids, Cyberscouts y GeoSapiens van también en `REPO_P`.
- «Qué es» ocupa 4 o 5 líneas en ordenador (340 a 430 caracteres, sin repetir la Ficha rápida, los usos ni «Para saber más»). Los usos van simétricos en su tarjeta. Sin apartado «Por ejemplo, en clase» (Jorge lo quitó).
- `propuestas/` → maquetas de paleta y logo, solo en local (no se sube: está en `.gitignore`).

## Pendiente (repasado el 24-11-2026, tras el traspaso de la sesión en la nube)

- Idiomas (24-11-2026): TV5MONDE, alta (Jorge comprobó que los ejercicios no piden cuenta. Logo: el de su aplicación oficial). RFI Français Facile, dudosa: su política dice que no
  se dirige a menores sin autorización. Duolingo y DW Learn German, altas (Jorge comprobó que se usan sin cuenta). Italiano y portugués, sin candidato. Language Reactor, no: la extensión envía el correo de Chrome y no hay edad mínima publicada.
- «Qué ha cambiado» (página con `CHANGES`): se probó el 24-11-2026 y Jorge la descartó. No volver a proponerla.
- Canal de Telegram propio de Didákora: aparcado hasta que haya público que pida las novedades (Jorge, 26-11-2026). Si se hace automático, haría falta un RSS de fichas nuevas.
- Descartada (26-11-2026): herramientas por área de la competencia digital docente.

## Flujo

1. `python _build/build.py` (`python` ya es Python 3.12 en este equipo; úsalo así, sin la ruta completa).
2. Probar en local sirviendo **la propia carpeta `didakora`** (las rutas van desde la raíz, como en didakora.es):
   `python -m http.server 8021` dentro de `didakora` → http://127.0.0.1:8021/ . Revisar escritorio y móvil (390 px).
   (El 8020 sigue siendo el servidor del monasterio, que sirve la carpeta padre.)
3. Commit con autor `Jorge Delgado Aguilera <jorgedelagui@gmail.com>` y mensaje en español.

## Sistema de agentes

Dos ciclos independientes, con nueve agentes (`.claude/agents/`). Catálogo: Rastreador, Coordinador editorial,
Administrador web y Auditor. Actualidad (el blog): Hospitalero, Cronista, Redactor y Maquetador. El Optimizador revisa a los nueve. Se lanzan solo a mano:

- `/ciclo` → Hospitalero (modo ciclo: `seo.md` y `seo.json` con lo que dice Search Console de las fichas) → Rastreador → Coordinador → **pausa para que Jorge apruebe** → Administrador (commit local por tarea) → Auditor.
  Las propuestas de SEO y GEO son tareas `tipo: "seo"` del Coordinador (desde el 1-12-2026): solo cambian cómo se dice algo, nunca un dato de la ficha.
  `/ciclo prueba` recorre el flujo con datos ficticios sin tocar el catálogo.
- `/boletin` → Actualidad, aparte del catálogo, en tres trabajos que pueden ir a la vez. **Buscar** (la campanilla del
  monasterio): el Cronista trae noticias de educación digital (herramientas, IA, legislación, Ministerio, INTEF y Junta de
  Andalucía; fuentes en `agentes/boletin/fuentes.md`) y **Jorge guarda las que le interesan** (`agentes/boletin/pendientes.json`).
  **Encargar** (desde el Libro): Jorge elige una o varias guardadas y se crea un post (varias = un único post con todas).
  **Cada post** sigue su camino: Redactor → **Jorge aprueba o reescribe el texto** → Maquetador (tres miniaturas) → **Jorge
  elige una** → Maquetador (el post con ella) → **visto bueno** → publicación con commit local, por turnos. Hasta 2 posts a la
  vez; las guardadas salen de la lista cuando su post se publica. Cada post tiene su estado en `agentes/boletin/numeros/<id>/`.
  Al cerrar cada post, el Auditor (modo boletín) compara el texto de Lucas con el de Jorge
  (`python _build/comparar_texto.py agentes/boletin/numeros/<id>`) junto con sus decisiones; después pone al día
  `agentes/boletin/estilo-jorge.md`, la guía de su forma de escribir que leen Redactor, Cronista y Maquetador.
- `/sesiones [encargo]` → el Sesionista (Fray Benito, `.claude/agents/sesionista.md`, 11-12-2026): revisa las sesiones de «Elige tu sesión», propone mejoras y escribe sesiones nuevas en `agentes/sesiones/<fecha>/`. Nunca toca `sesiones.py`: se aplica solo lo que Jorge aprueba.
- `/optimizar` → solo el Optimizador; propone mejoras a los agentes de los dos ciclos y nunca las aplica.
- `/aprendizaje <corrección>` → registra una corrección de Jorge para los próximos ciclos.
- `/monasterio` → abre el monasterio (`agentes/monasterio/`, privado): juego en pixel art (LPC) donde Jorge habla con los
  monjes-agentes, lee los informes y decide las propuestas. Su servidor (`servidor.py`, solo 127.0.0.1) guarda las
  decisiones en `agentes/tareas.json`; si `/ciclo` está esperando en Claude Code, sigue solo. La **campana** del claustro
  (y Fray Ambrosio) lanzan `claude -p "/ciclo monasterio"` u `"/optimizar monasterio"` sin interfaz, con permisos cerrados
  (`agentes/monasterio/permisos-campana.json`, sin push); el ciclo se para en la decisión y el servidor lo reanuda al sellar.
  Al sur del claustro, el **Scriptorium de la Gaceta** (Fray Tomás, Fray Lucas, Fray Isidoro y Fray Bernardo, el Hospitalero, en su mesa de abajo con el libro de registro): su **campanilla** lanza la
  búsqueda (`claude -p "/boletin monasterio buscar"`); los posts se encargan en la pestaña «Gaceta» del Libro y el servidor
  lanza `claude -p "/boletin monasterio post <id>"` para cada uno (hasta 2 a la vez; publicar, por turnos). Las consultas se
  deciden hablando con los monjes o en la Gaceta. El catálogo (campana y Fray Ambrosio) sigue con una sesión a la vez.
- `python _build/comprobar_enlaces.py` → comprueba las URL de `tools.js` (solo lee).
- `python _build/comprobar_intef.py` → compara `_build/intef.json` con los datos abiertos de la «Guía de privacidad de herramientas educativas» de Juan José de Haro (guia-privacidad-edu.github.io): versión nueva, colores distintos o herramientas que el INTEF empieza a analizar (solo lee; en cada ciclo). Con `--candidatas <archivo>` deja además las herramientas en verde que no están en Didákora, por categoría (653 el 2-12-2026), que el Rastreador lee en local para los huecos: el JSON de esa web no cabe en WebFetch. El 1-12-2026 coincidían las 98 emparejadas. `/semaforo/` enlaza a esa web para las herramientas que no están en Didákora.

Registros privados en `agentes/` (en `.gitignore`: solo en este equipo): `fuentes.md`, `estado.json`, `tareas.json`,
`aprendizajes.md`, `ciclos/<fecha>/` y `mejoras/`. `git push` está bloqueado para Claude en `.claude/settings.json`,
con una sola excepción que autorizó Jorge el 22-10-2026: `git -C "C:/Users/USER/Desktop/El pasado próximo/didakora" push origin
rediseno-2026-10:main` (GitHub Pages publica desde `main`), que Claude hace cuando Jorge se lo pide. Los agentes del
monasterio siguen sin poder publicar. Sin tareas programadas, servicios externos ni dependencias nuevas, con una excepción que pidió Jorge el 1-12-2026:
el **Hospitalero** (Fray Bernardo) lee Search Console de didakora.es por la API (gratis, solo lectura) con `python _build/search_console.py`
(necesita `google-auth` y `requests`). Cuenta de servicio `monje-seo` del proyecto de Google Cloud `didakora-monasterio`, permiso «Restringido»
en la propiedad `sc-domain:didakora.es`. La clave está fuera del repo, en `C:\Users\USER\.didakora\searchconsole.json`: nunca copiarla ni mostrarla.
Datos e informes en `agentes/seo/` (privado). En cada ciclo del catálogo va el primero. En cada búsqueda de la Gaceta, siempre, el Hospitalero va antes que el Cronista (nunca a la vez, ni con el Rastreador en el ciclo: Jorge, 2-12-2026)
y deja `agentes/seo/oportunidades.json` (temas con tirón en Google y propuestas de GEO), que leen el Cronista y el Redactor.

## Identidad

- Paleta «cielo y coral», de la familia del portfolio: cielo `#9FB3FF` (cabecera, con texto navy), coral `#FF8A6B`
  (subrayado del titular, círculo de la cabecera, iconos y etiquetas; suave `#FFE1D8`), navy `#061033` (texto y botones),
  `#1B2C6B`, hielo `#DDE4F6`, fondo `#F2F4F9`.
- Logo: caja abierta (solapas cielo y coral, caja navy). Logotipo «B2» en la web (el cuerpo de la caja mide lo que la «d»);
  apilado para redes. En el logo, el nombre va en minúsculas: «didákora», en Bricolage Grotesque 800.
  En el texto (títulos de pestaña incluidos), con mayúscula: «Didákora» (Jorge, 23-10-2026).
- Tipografías: Bricolage Grotesque (títulos) y Alegreya Sans (texto).
- Iconos (26-11-2026): `marca/icono-180.png` (apple-touch) y `marca/icono-192.png` (el que suele coger Google) van con fondo blanco y el símbolo centrado al 62 %,
  porque con fondo cielo desaparecía la solapa cielo. `favicon.ico` en la raíz, hecho a mano como `robots.txt`. `didakora-avatar.png` (redes) mantiene el fondo cielo con la solapa y el asa en blanco (`didakora-simbolo-cielo.svg`), como la pieza de redes.

## Normas de contenido

- No inventar métricas, capturas ni testimonios. Edad mínima solo con fuente oficial.
- Nunca coma antes de «y».
- Nunca publicar en redes en nombre de Jorge: dejarlo preparado.

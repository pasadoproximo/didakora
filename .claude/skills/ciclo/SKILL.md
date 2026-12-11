---
name: ciclo
description: Ciclo manual de mantenimiento de Didákora con los agentes Rastreador, Coordinador editorial, Administrador web y Auditor, con pausa obligatoria para que Jorge apruebe las propuestas.
argument-hint: "[prueba]"
disable-model-invocation: true
---

Ejecuta el ciclo de mantenimiento de Didákora. Tú (la sesión principal) eres quien coordina: los agentes no pueden hablar con Jorge, así que **la pausa de aprobación la haces tú**. No invoques al Optimizador.

Si el argumento es `prueba` ($ARGUMENTS), sigue la sección «Modo prueba» en lugar de este flujo. Si es `monasterio`, sigue el flujo normal con los cambios de la sección «Modo monasterio».

## Estado real

Lleva `agentes/estado.json` al día **antes y después** de cada paso; es lo que leerá el panel visual. Nunca escribas un estado que no sea cierto.

```json
{ "actualizado": "AAAA-MM-DDTHH:MM", 
  "ciclo": { "id": "AAAA-MM-DD", "fase": "sin-ciclo|rastreo|propuestas|esperando-aprobacion|implementacion|auditoria|cerrado|interrumpido", "inicio": "…", "fin": null },
  "agentes": { "rastreador": { "estado": "en-espera|en-ejecucion|completado|error|pendiente-aprobacion|no-ejecutado", "desde": "…", "nota": "" },
               "hospitalero": {…}, "coordinador-editorial": {…}, "administrador-web": {…}, "auditor": {…}, "optimizador": {…} } }
```

Las horas van siempre en UTC con `Z` (`new Date().toISOString()`, p. ej. `2026-10-21T10:42:00Z`); el panel las pasa a hora local.

Lleva también `agentes/ciclos/indice.json` (`{"ciclos": [...]}`): al arrancar añade `{ "id", "inicio", "fin": null, "fase", "archivos": [] }` y en cada cambio de fase actualiza `fase` y `archivos` (los `.md` que ya existen en la carpeta del ciclo). Es lo que usa el panel del monasterio (`agentes/monasterio/`) para el historial.

Si `agentes/` o alguno de sus archivos no existe, créalo (con `tareas.json` = `{"tareas": []}`).

Estados válidos de una tarea: `propuesta`, `aprobada`, `rechazada`, `hecha`, `fallida`, `verificada`. No uses ningún otro. Si la auditoría no pudo hacer alguna comprobación, la tarea queda en `hecha` y `verificacion` dice qué falta (por ejemplo, «pendiente: revisión a 390 px»).

## Pasos

1. **Arranque.** `git status -sb`. Si hay cambios sin commit, enséñaselos a Jorge y pregunta antes de seguir. Lee `agentes/estado.json`: si hay un ciclo sin cerrar, ofrece retomarlo desde su fase o darlo por interrumpido. Si está en `esperando-aprobacion` y ya no quedan tareas suyas en `propuesta` (Jorge decidió en el monasterio), retómalo directamente desde el paso 6. Crea `agentes/ciclos/AAAA-MM-DD/` (si ya existe, añade `-2`).
   **Seguimientos pendientes:** si hay tareas `aprobada` de ciclos anteriores sin hacer (sobre todo `tipo: "seguimiento"`), pásalas también al Administrador en este ciclo, con su `nota_jorge`. Las de seguimiento que solo pedían mirar algo y Jorge resolvió con «Ya lo he mirado» o «Dejarlo como está», márcalas `hecha` con su nota, sin tocar la web.
2. **Enlaces.** `python _build/comprobar_enlaces.py --fuentes --json agentes/ciclos/<ciclo>/enlaces.json` (`python` ya es Python 3.12 en este equipo; úsalo así, sin la ruta completa).
   **Guía del INTEF.** `python _build/comprobar_intef.py --json agentes/ciclos/<ciclo>/intef-externa.json --candidatas agentes/ciclos/<ciclo>/candidatas-intef.json` **antes de lanzar al Rastreador** (deja también las candidatas en verde que no están en Didákora, por categoría, para sus huecos). Compara nuestros colores con los datos abiertos de la «Guía de privacidad de herramientas educativas» (Juan José de Haro). Si hay una versión nueva de la guía, colores distintos o herramientas nuestras que el INTEF ha empezado a analizar, pásaselo al Coordinador: propone la actualización con el PDF oficial como fuente (nunca con esa web).
3. **Hospitalero** (Fray Bernardo, SEO y GEO). Lánzalo con la carpeta del ciclo diciéndole que es el **modo ciclo**. Al terminar, comprueba que existen `seo.md` y `seo.json`. Si falla (por ejemplo, sin acceso a Search Console), márcalo `error` con la nota y sigue: el ciclo puede seguir sin él.
   **Nunca a la vez** (Jorge, 2-12-2026): espera a que Bernardo termine antes de lanzar al Rastreador, que lee su `seo.json`. Si van juntos, lo que descubre Bernardo llega un ciclo tarde.
   **Rastreador.** Solo cuando Bernardo haya terminado (o fallado), lánzalo con la ruta de la carpeta del ciclo. Al terminar, comprueba que existe `hallazgos.md`.
4. **Coordinador editorial.** Lánzalo con la carpeta del ciclo y, si hay tareas `tipo: "revision"` aprobadas sin hacer, pásaselas a él (no al Administrador): las convierte en propuestas para Jorge. Comprueba que existen `propuestas.md` y las tareas nuevas en `tareas.json`, y que `tareas.json` es válido: `python -m json.tool agentes/tareas.json` (sola). Si da error, corrígelo antes de la pausa: con el JSON roto el monasterio enseña el tablón vacío.
5. **Pausa de aprobación.** Pon el ciclo en `esperando-aprobacion` y enseña a Jorge **una sección numerada por herramienta** («1. Nombre de la herramienta») con toda su información junta (qué se cambia, motivo, fuentes, dudas y opciones si las hay) y, **al final de cada sección, una línea** con tipo, prioridad, si es propuesta, a vigilar o descartado y qué se le pide. Nada de detalles sueltos en otro sitio: Jorge no quiere subir y bajar; responde por número («1 A, 2 rechazar»). Pídele que diga, para cada una: **aprobar**, **rechazar** o **editar** (con su cambio). Si no hay propuestas, salta al paso 8.
   Jorge puede decidir **aquí o en el monasterio** (`/monasterio`, tablón del claustro o Fray Anselmo): díselo. Antes de terminar el turno, deja una espera en segundo plano (Bash con `run_in_background`) que acabe cuando no quede ninguna tarea del ciclo en `propuesta`:
   `until node -e "const t=require('./agentes/tareas.json').tareas.filter(x=>x.ciclo==='<ciclo>');process.exit(t.some(x=>x.estado==='propuesta')?1:0)"; do sleep 5; done; echo decidido`
   **Termina tu turno aquí.** Sigue solo cuando Jorge responda en el chat (entonces para la espera con TaskStop) o cuando la espera termine (decidió en el monasterio). Una respuesta ambigua no es una aprobación: pregunta.
6. **Registra la decisión** en `tareas.json`: `estado` `aprobada` o `rechazada`, `decision` con la fecha y `nota_jorge` con sus palabras si edita o explica algo. Si decidió en el monasterio, el servidor ya lo ha escrito (`decision` «… desde el monasterio», `nota_jorge` con la opción y su nota): compruébalo sin reescribirlo y resúmele en el chat lo que decidió.
7. **Administrador web** con la lista de tareas aprobadas; después, **Auditor** con la carpeta del ciclo. Si el Administrador para por un problema, enséñaselo a Jorge antes de auditar.
8. **Cierre.** Escribe `resumen.md` en la carpeta del ciclo (qué se encontró, qué se aprobó y rechazó, commits, resultado de la auditoría, pendientes), pon el ciclo en `cerrado` y los agentes en `completado` o `no-ejecutado` según corresponda.
   **Pergaminos de seguimiento** (para que Jorge decida todo desde el monasterio): cada pendiente que **necesite una decisión suya** se añade a `tareas.json` como tarea del mismo ciclo con `tipo: "seguimiento"`, `estado: "propuesta"`, `herramienta`, `resumen`, `cambio`, `motivo`, `dudas` y `opciones`, en lenguaje llano. Ajústalo para no llenar el tablón:
   - Solo lo que pide decisión. Lo informativo se queda en `resumen.md`.
   - Como mucho **4 por ciclo**; si hay más, junta los parecidos (por ejemplo, varias fichas que mirar en el móvil, en un solo pergamino).
   - Sin repetir: si ya hay una tarea abierta o decidida sobre lo mismo, no crees otra, salvo que haya un hecho nuevo (dilo en `motivo`).
   - Una opción es siempre «Dejarlo como está». Si es una revisión en el móvil y el Auditor ya dejó capturas, no hace falta pergamino: Jorge las ve en el monasterio.

Termina con un mensaje corto para Jorge, con el mismo formato numerado (por tarea: resultado, commit, auditoría y, al final de cada una, su estado y lo pendiente). Si hay commits, dile que para publicar debe revisar y escribir él mismo `! git push` (el push está bloqueado para los agentes).

Si un agente falla, márcalo como `error` con la nota, cuéntaselo a Jorge y pregunta si seguir. Nunca marques una tarea como hecha sin evidencia.

## Modo monasterio

Te ha lanzado la campana del monasterio (`agentes/monasterio/servidor.py`) sin interfaz: **nadie lee el chat** y no puedes preguntar. Jorge lo sigue todo en el monasterio, así que lo que importa es lo que escribes en `agentes/`.

- Pon `"origen": "monasterio"` en `estado.json` → `ciclo` al arrancar (el servidor lo usa para reanudar el ciclo cuando Jorge decida).
- Actualiza `estado.json`, `ciclos/indice.json` y `tareas.json` con las herramientas Read, Edit y Write (no con `node -e`). Python se llama `python` a secas y la web se ve en el puerto 8021 (`python -m http.server 8021` dentro de `didakora`; el 8020 del monasterio sirve la carpeta padre y ahí sale sin estilos): díselo al Auditor y al Administrador en su encargo. Diles también que **las órdenes solo pasan si se escriben tal cual**, desde la carpeta `didakora`, sin `cd`, sin rutas absolutas y una por llamada: `git status`, `git log …`, `git show …`, `git diff …`, `python _build/build.py`, `node _build/probar_buscador.js`, `node _build/probar_sesion.js`, `python _build/comprobar_enlaces.py --solo …`, `python _build/capturas.py …` y `python -m http.server 8021`. Si aun así un agente dice que no pudo ejecutar órdenes, ejecútalas tú desde la sesión principal antes de cerrar el ciclo y anótalo en `resumen.md`.
- Donde el flujo normal pregunta a Jorge, **no preguntes**: si hay cambios sin commit, si hay otro ciclo a medias en una fase distinta de `esperando-aprobacion` o si un agente falla, deja el ciclo en `interrumpido` (o el agente en `error`) con una `nota` que explique qué ha pasado y qué debe hacer Jorge. Después termina.
- **Pausa (paso 5):** deja las propuestas en `tareas.json` (con `cambio`, `motivo`, `dudas` y `opciones`), pon el ciclo en `esperando-aprobacion` y termina **sin espera en segundo plano**. El servidor te volverá a lanzar en cuanto Jorge selle todos los pergaminos.
- **Al reanudar:** si el ciclo está en `esperando-aprobacion` y ya no quedan tareas suyas en `propuesta`, sigue desde el paso 6 (las decisiones ya están escritas).
- **Al terminar:** el resumen va en `resumen.md`; tu último mensaje, en una o dos frases (queda en el registro del monasterio). El push sigue siendo cosa de Jorge.

## Modo prueba

Sirve para comprobar el flujo sin gastar búsquedas ni tocar el catálogo. Trabaja en `agentes/prueba/` (bórrala antes si existe) con su propio `estado.json` y `tareas.json`, nunca con los reales.

1. Escribe a mano en `agentes/prueba/ciclo/hallazgos.md` tres hallazgos **marcados como ficticios**: uno nuevo, uno duplicado de una herramienta del catálogo y uno de una herramienta que ha cambiado de dominio.
2. Lanza al Coordinador editorial indicándole que use `agentes/prueba/` en lugar de `agentes/` y que no use WebFetch. Comprueba que descarta el duplicado y que deja las tareas en `propuesta`.
3. Haz la pausa de aprobación como en el ciclo real.
4. No lances al Administrador: describe qué cambiaría con lo aprobado. Lanza al Auditor solo para que verifique `agentes/prueba/` y las tareas (sin build).
5. Informa de qué ha funcionado y qué no. `git status` debe seguir limpio.

## Órdenes en la campana (Jorge, 2-12-2026)

Desde el monasterio trabajas sin nadie que apruebe: solo pasan las órdenes de `agentes/monasterio/permisos-campana.json` y si una parte de una orden no está en la lista, **se rechaza la orden entera**. Por eso:
- Ya estás en la carpeta `didakora`: no hace falta `cd`. Lanza **cada orden sola**, sin encadenar varias con `&&` o `;`.
- Nada de `python -c`, `python -I -c` ni `node -e` para leer un JSON: usa Read o Grep. Nada de `sed -i`: usa Edit. Nada de `/tmp`: trabaja en la carpeta del ciclo o del número.
- Si te rechazan una orden, no la repitas igual: pruébala sola y tal cual sale en la lista. Si aun así no pasa, escríbelo en tu nota con la orden exacta.

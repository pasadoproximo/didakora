---
name: optimizar
description: Invoca solo al Optimizador de Didákora para que proponga mejoras a los agentes a partir de los registros. Nunca aplica cambios.
disable-model-invocation: true
---

Invoca únicamente al agente `optimizador`. No ejecutes el ciclo ni otros agentes.

1. Pon `optimizador` en `en-ejecucion` en `agentes/estado.json` (sin tocar el resto) y lánzalo.
2. Cuando termine, ponlo en `completado` (o `error`, con la nota) y enseña a Jorge un resumen de cada propuesta (M1, M2…) con la ruta del informe en `agentes/mejoras/`. En modo monasterio, convierte cada propuesta en una tarea de `agentes/tareas.json` con `tipo: "mejora"`, `ciclo: "mejoras-<fecha>"`, `herramienta: "M<n> · título"`, `resumen`, `cambio` (en llano: qué cambia en el trabajo de los monjes), `motivo` (la evidencia en una o dos frases), `dudas` (el riesgo), `estado: "propuesta"` y `opciones` A «Aplicarla» y B «Dejarlo como está». Como mucho ocho, de más a menos prioridad: las demás quedan solo en el informe. Comprueba `tareas.json` con `python -m json.tool agentes/tareas.json`.
   Si te ha lanzado el monasterio (argumento `monasterio`: $ARGUMENTS), nadie lee el chat: actualiza `estado.json` con Read y Edit, no preguntes nada y termina con una frase; Jorge leerá las mejoras en el monasterio.
3. Al empezar cada `/optimizar`, antes de lanzar al Optimizador, mira las tareas `mejora` aprobadas y sin hacer: aplica cada una tal como está en su informe, pasa su prueba si es inmediata, márcala `hecha` y anota «M… aplicada el AAAA-MM-DD» en el informe. Las rechazadas se anotan «rechazada». Fuera de eso, no apliques ninguna propuesta. Si Jorge aprueba una, aplica solo ese cambio, enséñale el diff, ejecuta las pruebas pertinentes y anota en el informe de mejoras «M… aplicada el AAAA-MM-DD» o «rechazada». Si el cambio amplía el alcance o implica coste o permisos, para y pregunta.

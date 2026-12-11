---
name: sesiones
description: Invoca al Sesionista de Didákora (Fray Benito) para que revise las sesiones de «Elige tu sesión», proponga mejoras y escriba sesiones nuevas. Todo queda como propuesta hasta que Jorge lo revise.
disable-model-invocation: true
---

Invoca únicamente al agente `sesionista`. Argumento opcional ($ARGUMENTS): un encargo concreto (por ejemplo «sesiones de Blooket» o «Infantil»).

1. Lánzalo con el encargo, si lo hay.
2. Cuando termine, enseña a Jorge el resumen de `agentes/sesiones/<fecha>/propuestas.md` (S1, S2…).
3. **No apliques nada sin su visto bueno.** Con lo que apruebe: pega las sesiones en `_build/sesiones.py` y su desarrollo en `_build/sesiones_doc.json`, aplica los cambios aprobados, ejecuta `python _build/build.py` y `node _build/probar_sesion.js`, enséñale en local las sesiones (`/sesion/<id>/`) y haz un commit local. Anota en `propuestas.md` «S… aplicada el AAAA-MM-DD» o «rechazada».

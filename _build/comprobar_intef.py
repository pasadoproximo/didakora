"""Compara los colores de la guía del INTEF que tiene Didákora (_build/intef.json) con los datos abiertos de la
«Guía de privacidad de herramientas educativas» de Juan José de Haro (https://guia-privacidad-edu.github.io/, datos
CC BY-SA 4.0 sacados de la guía oficial). Solo lee: no cambia nada.

Uso: python _build/comprobar_intef.py [--json salida.json] [--candidatas candidatas.json]

Avisa de: una versión nueva de la guía, herramientas nuestras cuyo color o página ya no coinciden y herramientas
nuestras que el INTEF ha empezado a analizar. Las diferencias son pistas: la fuente que vale es el PDF oficial.
"""
import json, os, re, sys, unicodedata, urllib.request, collections

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = "https://guia-privacidad-edu.github.io/datos/guia-intef.json"
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFKD", (s or "").lower()).encode("ascii", "ignore").decode())

def nombres():
    # id → nombre visible, leído de tools.js sin ejecutarlo
    src = open(os.path.join(RAIZ, "tools.js"), encoding="utf-8").read()
    return {m.group(1): m.group(2) for m in re.finditer(r'id:"([a-z0-9-]+)"[^{}]*?\bn:"([^"]+)"', src)}

def main():
    salida = sys.argv[sys.argv.index("--json") + 1] if "--json" in sys.argv else None
    req = urllib.request.Request(URL, headers={"User-Agent": "didakora-comprobar-intef"})
    g = json.load(urllib.request.urlopen(req, timeout=60))
    nuestra = json.load(open(os.path.join(RAIZ, "_build", "intef.json"), encoding="utf-8"))
    N = nombres()
    porpag = collections.defaultdict(list)
    for h in g["herramientas"]:
        for e in h["escenarios"]: porpag[e["pagina"]].append((h, e))
    todos = {norm(h["nombre"]): h for h in g["herramientas"]}
    res = {"guia_externa": {"version": (g.get("fuente") or {}).get("version"), "total": g.get("total_herramientas")},
           "guia_nuestra": nuestra["guia"].get("version"), "distintas": [], "nuevas_analizadas": [], "sin_emparejar": []}
    if str(res["guia_externa"]["version"] or "") not in ("", str(res["guia_nuestra"])):
        res["aviso"] = f'La guía externa es la versión {res["guia_externa"]["version"]} y Didákora usa la {res["guia_nuestra"]}: revisar el PDF oficial.'
    for tid, x in nuestra["t"].items():
        nk = norm(N.get(tid, tid).split("(")[0])
        if not x["u"]:
            h = todos.get(nk)
            if h: res["nuevas_analizadas"].append({"id": tid, "nombre_guia": h["nombre"], "colores": sorted({e["semaforo"].lower() for e in h["escenarios"]})})
            continue
        # una herramienta puede salir en varias entradas de la guía (una por categoría): se juntan todas
        hs = []
        for u in x["u"]:
            for hh, e in porpag.get(u["p"], []):
                hk = norm(hh["nombre"])
                if nk and (hk.startswith(nk[:5]) or nk.startswith(hk[:5]) or nk in hk or hk in nk) and hh not in hs: hs.append(hh)
        if not hs and todos.get(nk): hs = [todos[nk]]
        if not hs: res["sin_emparejar"].append(tid); continue
        h = hs[0]
        suyos = {(e["semaforo"].lower(), e["pagina"]) for hh in hs for e in hh["escenarios"]}
        mios = {(u["c"], u["p"]) for u in x["u"]}
        if not mios <= suyos:
            res["distintas"].append({"id": tid, "nombre_guia": h["nombre"], "didakora": sorted(mios), "guia": sorted(suyos)})
    print(f'Guía externa v{res["guia_externa"]["version"]} ({res["guia_externa"]["total"]} herramientas) · Didákora v{res["guia_nuestra"]}')
    if res.get("aviso"): print("AVISO:", res["aviso"])
    print(f'Distintas: {len(res["distintas"])} · Ahora analizadas por el INTEF: {len(res["nuevas_analizadas"])} · Sin emparejar: {len(res["sin_emparejar"])}')
    for d in res["distintas"]: print("  distinta:", d["id"], d["didakora"], "→", d["guia"])
    for d in res["nuevas_analizadas"]: print("  analizada:", d["id"], d["colores"])
    if salida:
        with open(salida, "w", encoding="utf-8") as f: json.dump(res, f, ensure_ascii=False, indent=1)
    if "--candidatas" in sys.argv:
        candidatas(g, nuestra, N, sys.argv[sys.argv.index("--candidatas") + 1])

def candidatas(g, nuestra, N, ruta):
    # Herramientas de la guía con algún uso en verde que no están en Didákora, por categoría, para buscar huecos.
    # El Rastreador lee este archivo en local (el JSON entero no cabe en WebFetch).
    mias = {norm(N.get(t, t).split("(")[0]) for t in nuestra["t"]} | {norm(t) for t in nuestra["t"]}
    mias.discard("")
    porcat = collections.defaultdict(list)
    for h in g["herramientas"]:
        hk = norm(h["nombre"].split("(")[0])
        if not hk or any(hk == m or (len(m) > 5 and (hk.startswith(m) or m.startswith(hk))) for m in mias): continue
        verdes = [e for e in h["escenarios"] if e["semaforo"].upper() == "VERDE"]
        if not verdes: continue
        e = verdes[0]
        porcat[h["categoria"]].append({
            "nombre": h["nombre"], "descripcion": h.get("descripcion"), "pagina": e["pagina"],
            "solo_verde": all(x["semaforo"].upper() == "VERDE" for x in h["escenarios"]),
            "registro": e.get("requiere_registro"), "software_libre": e.get("software_libre"),
            "web": (e.get("enlaces_otros") or [None])[0], "comprobada": e.get("fecha_comprobacion")})
    out = {"fuente": URL, "aviso": "Pista para buscar huecos. El color se confirma en el PDF oficial del INTEF y la herramienta, en su web oficial.",
           "total": sum(map(len, porcat.values())), "categorias": dict(sorted(porcat.items()))}
    with open(ruta, "w", encoding="utf-8") as f: json.dump(out, f, ensure_ascii=False, indent=1)
    print(f'Candidatas en verde que no están en Didákora: {out["total"]} en {len(porcat)} categorías: {ruta}')

if __name__ == "__main__":
    main()

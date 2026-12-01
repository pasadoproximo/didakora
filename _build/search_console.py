"""Baja los datos de Search Console de didakora.es (solo lectura) para Fray Bernardo, el Hospitalero.

Uso: python _build/search_console.py [dias]   (por defecto, 28)

Compara los últimos <dias> con los <dias> anteriores y guarda agentes/seo/datos/<hoy>.json (privado, en .gitignore):
totales, días, páginas, consultas y consulta+página. Google da los datos con 2 o 3 días de retraso.
La clave de la cuenta de servicio (monje-seo) está fuera del repositorio: C:\\Users\\USER\\.didakora\\searchconsole.json
(o en la variable de entorno DIDAKORA_GSC_CLAVE). No la copies ni la muestres.
"""
import datetime, json, os, sys, urllib.parse

CLAVE = os.environ.get("DIDAKORA_GSC_CLAVE", os.path.expanduser(r"~\.didakora\searchconsole.json"))
SITIO = "sc-domain:didakora.es"
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def main():
    try:
        from google.oauth2 import service_account
        from google.auth.transport.requests import AuthorizedSession
    except ImportError:
        sys.exit("Falta google-auth: python -m pip install --user google-auth requests")
    if not os.path.exists(CLAVE):
        sys.exit(f"No encuentro la clave de Search Console en {CLAVE}")
    dias = int(sys.argv[1]) if len(sys.argv) > 1 else 28
    cred = service_account.Credentials.from_service_account_file(CLAVE, scopes=["https://www.googleapis.com/auth/webmasters.readonly"])
    s = AuthorizedSession(cred)
    url = f"https://searchconsole.googleapis.com/webmasters/v3/sites/{urllib.parse.quote(SITIO, safe='')}/searchAnalytics/query"
    fin = datetime.date.today() - datetime.timedelta(days=2)
    ini = fin - datetime.timedelta(days=dias - 1)
    fin_ant, ini_ant = ini - datetime.timedelta(days=1), ini - datetime.timedelta(days=dias)

    def pide(desde, hasta, dims, filas=1000):
        r = s.post(url, json={"startDate": str(desde), "endDate": str(hasta), "dimensions": dims, "rowLimit": filas})
        if r.status_code != 200: sys.exit(f"Search Console respondió {r.status_code}: {r.text[:300]}")
        return [{**{d: k for d, k in zip(dims, x["keys"])}, "clics": x["clicks"], "impresiones": x["impressions"],
                 "ctr": round(x["ctr"] * 100, 1), "posicion": round(x["position"], 1)} for x in r.json().get("rows", [])]

    def total(filas):
        c, i = sum(x["clics"] for x in filas), sum(x["impresiones"] for x in filas)
        return {"clics": c, "impresiones": i, "ctr": round(c / i * 100, 1) if i else 0}

    dias_act = pide(ini, fin, ["date"])
    datos = {
        "sitio": SITIO, "generado": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "periodo": {"desde": str(ini), "hasta": str(fin)}, "periodo_anterior": {"desde": str(ini_ant), "hasta": str(fin_ant)},
        "totales": total(dias_act), "totales_anterior": total(pide(ini_ant, fin_ant, ["date"])),
        "dias": dias_act,
        "paginas": pide(ini, fin, ["page"]), "paginas_anterior": pide(ini_ant, fin_ant, ["page"]),
        "consultas": pide(ini, fin, ["query"]), "consultas_anterior": pide(ini_ant, fin_ant, ["query"]),
        "consulta_pagina": pide(ini, fin, ["query", "page"]),
    }
    carpeta = os.path.join(RAIZ, "agentes", "seo", "datos")
    os.makedirs(carpeta, exist_ok=True)
    destino = os.path.join(carpeta, f"{datetime.date.today()}.json")
    with open(destino, "w", encoding="utf-8") as f: json.dump(datos, f, ensure_ascii=False, indent=1)
    t = datos["totales"]
    print(f"{os.path.relpath(destino, RAIZ)}: {datos['periodo']['desde']} a {datos['periodo']['hasta']} · "
          f"{t['clics']} clics · {t['impresiones']} impresiones · {len(datos['consultas'])} consultas · {len(datos['paginas'])} páginas")

if __name__ == "__main__":
    main()

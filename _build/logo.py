# Logo de una herramienta para logos/<id>.png: 128 × 128 px, centrado y con fondo transparente.
# Uso: python _build/logo.py <imagen descargada (png, jpg, ico o webp)> <id>
# Los SVG no valen (Pillow no los lee): pásalos antes a PNG con el navegador.
import os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LADO = 128

def main():
    origen, ident = sys.argv[1], sys.argv[2]
    im = Image.open(origen)          # en un .ico, Pillow abre el tamaño mayor
    ancho = im.size[0]
    im = im.convert("RGBA")
    im.thumbnail((LADO, LADO), Image.LANCZOS)   # reduce sin deformar y nunca amplía
    lienzo = Image.new("RGBA", (LADO, LADO), (0, 0, 0, 0))
    lienzo.paste(im, ((LADO - im.width) // 2, (LADO - im.height) // 2), im)
    lienzo.save(os.path.join(ROOT, "logos", f"{ident}.png"), optimize=True)
    aviso = " · AVISO: el original mide menos de 64 px: se verá pequeño" if ancho < 64 else ""
    print(f"logos/{ident}.png: {LADO}×{LADO} (original de {ancho} px){aviso}")

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()

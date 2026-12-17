"""Baixa as fotos do manifesto e aplica o selo 'Foto ilustrativa' (fundo branco, quadrado)."""
import csv, io, os, sys, urllib.request
from PIL import Image, ImageDraw, ImageFont

FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

def stamp(im, out, texto="Foto ilustrativa"):
    im = im.convert("RGBA")
    bg = Image.new("RGBA", im.size, "white"); bg.alpha_composite(im); im = bg.convert("RGB")
    s = max(im.size)
    if s > 1000:
        k = 1000 / s; im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); s = 1000
    c = round(s / 0.86)
    canvas = Image.new("RGB", (c, c), "white")
    top = round(c * 0.02)
    canvas.paste(im, ((c - im.width) // 2, top + (round(c * 0.86) - im.height) // 2))
    d = ImageDraw.Draw(canvas)
    f = ImageFont.truetype(FONT, max(14, round(c * 0.042)))
    t = texto; w = d.textlength(t, font=f)
    d.text(((c - w) / 2, c - round(c * 0.075)), t, fill=(90, 96, 104), font=f)
    canvas.save(out, "JPEG", quality=88)

def main(manifest, outdir):
    os.makedirs(outdir, exist_ok=True); bad = 0
    for row in csv.DictReader(open(manifest, encoding="utf-8")):
        out = os.path.join(outdir, row["arquivo"])
        if os.path.exists(out): continue
        try:
            req = urllib.request.Request(row["url"], headers={"User-Agent": "Mozilla/5.0"})
            data = urllib.request.urlopen(req, timeout=60).read()
            stamp(Image.open(io.BytesIO(data)), out, row.get("texto") or "Foto ilustrativa"); print("ok", row["arquivo"])
        except Exception as e:
            bad += 1; print("FALHA", row["arquivo"], row["url"], e)
    print("falhas:", bad)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

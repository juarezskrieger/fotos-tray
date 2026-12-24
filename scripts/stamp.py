"""Baixa as fotos do manifesto e aplica o selo 'Foto ilustrativa' (fundo branco, quadrado).

Colunas do manifesto: arquivo, url, texto (opcional).
url pode ser:
  - um link direto da imagem;
  - rxref:<referência>  -> página do produto em boschrexroth.com (confere se a página é do mesmo código);
  - rsref:<código>      -> busca no RS Online (confere se a página cita o código).
O resultado das buscas fica em <saida>/_busca_log.csv.
"""
import csv, io, os, re, sys, html, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont

FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"}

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

def get(url, binary=False):
    r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60)
    data = r.read()
    return (data, r.geturl()) if binary else (data.decode("utf-8", "replace"), r.geturl())

def resolve(url):
    """Devolve (url_da_imagem, observação)."""
    if url.startswith("rxref:"):
        ref = url[6:].strip()
        page, _ = get(f"https://www.boschrexroth.com/en/us/p/x-{ref.lower()}/")
        t = re.search(r"<title>(.*?)</title>", page, re.S)
        title = html.unescape(t.group(1)).strip() if t else ""
        if ref.lower() not in title.lower():
            return None, "página de outro produto: " + title[:120]
        m = re.search(r"assets/api/([0-9a-f-]{36})/dc_ecommerce_big_jpg", page)
        if not m:
            return None, "sem imagem: " + title[:120]
        return f"https://assets.rexroth.mam.bosch.tech/assets/api/{m.group(1)}/dc_ecommerce_big_jpg", "uuid " + m.group(1) + " | " + title[:120]
    if url.startswith("rsref:"):
        code = url[6:].strip()
        page, final = get(f"https://uk.rs-online.com/web/c/?searchTerm={code}")
        if "/web/p/" not in final:
            return None, "busca sem produto único"
        if code.lower() not in page.lower():
            return None, "página não cita o código: " + final
        m = re.search(r'property="og:image"\s+content="https://media\.rs-online\.com/[^"]*?/([A-Za-z0-9_-]+?)(?:\.jpg)?(?:\?[^"]*)?"', page) or \
            re.search(r"media\.rs-online\.com/image/upload/[^\"']*/([A-Za-z0-9_-]+)\?", page)
        if not m or m.group(1).startswith("M4786"):
            return None, "sem imagem: " + final
        img = m.group(1)
        return f"https://media.rs-online.com/f_auto,q_auto/{img}.jpg", "rs " + img + " | " + final
    return url, ""

def one(row, outdir):
    out = os.path.join(outdir, row["arquivo"])
    if os.path.exists(out):
        return None
    os.makedirs(os.path.dirname(out), exist_ok=True)
    try:
        src, obs = resolve(row["url"])
        if not src:
            return [row["arquivo"], row["url"], "SEM FOTO", obs]
        data, _ = get(src, binary=True)
        stamp(Image.open(io.BytesIO(data)), out, row.get("texto") or "Foto ilustrativa")
        return [row["arquivo"], row["url"], "ok", obs]
    except Exception as e:
        return [row["arquivo"], row["url"], "FALHA", str(e)[:150]]

def main(manifest, outdir):
    os.makedirs(outdir, exist_ok=True)
    rows = list(csv.DictReader(open(manifest, encoding="utf-8")))
    logp = os.path.join(outdir, "_busca_log.csv")
    done = set()
    if os.path.exists(logp):
        done = {r["arquivo"] for r in csv.DictReader(open(logp, encoding="utf-8")) if r["status"] == "SEM FOTO"}
    rows = [r for r in rows if r["arquivo"] not in done]
    with ThreadPoolExecutor(8) as ex:
        res = [r for r in ex.map(lambda r: one(r, outdir), rows) if r]
    new = not os.path.exists(logp)
    with open(logp, "a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if new: w.writerow(["arquivo", "url", "status", "obs"])
        w.writerows(res)
    from collections import Counter
    print(Counter(r[2] for r in res))

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

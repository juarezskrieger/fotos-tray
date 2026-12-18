# Confere cada R911 pela busca do site (a mesma que o Juarez usa): título e descrição do resultado de produto
import asyncio, json, sys, re, urllib.request, urllib.parse
from playwright.async_api import async_playwright
refs=open(sys.argv[1]).read().split()
UA={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"}
async def capture():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(locale="pt-BR"); got={}
        async def onresp(r):
            if "content-search" in r.url and "-p/search.json" in r.url and "dwn" not in r.url: got["url"]=r.url; got["body"]=await r.text()
        pg.on("response", onresp)
        await pg.goto(f"https://www.boschrexroth.com/pt/br/search.html?q={refs[0]}&origin=header", wait_until="networkidle", timeout=90000)
        await pg.wait_for_timeout(5000); await b.close(); return got
got=asyncio.run(capture())
tmpl=got["url"]; open("eletronica/busca_tmpl.txt","w").write(tmpl+"\n\n"+got["body"][:6000])
out={}
for ref in refs:
    u=re.sub(r'([?&]q=)[^&]*', lambda m: m.group(1)+ref, tmpl)
    try: d=json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read())
    except Exception as e: out[ref]={"erro":str(e)}; continue
    res=[]
    def walk(o):
        if isinstance(o,dict):
            if any(k in o for k in ("title","Title")) and ref.lower() in json.dumps(o).lower(): res.append(o)
            for v in o.values(): walk(v)
        elif isinstance(o,list):
            for v in o: walk(v)
    walk(d)
    out[ref]=[{k:v for k,v in r.items() if isinstance(v,(str,int,float)) and len(str(v))<400} for r in res[:2]]
json.dump(out,open("eletronica/busca_refs.json","w"),indent=1,ensure_ascii=False)
print("ok",sum(1 for v in out.values() if v and not isinstance(v,dict)))

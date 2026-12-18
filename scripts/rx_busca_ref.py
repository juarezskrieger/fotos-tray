import asyncio, json, sys, re
from playwright.async_api import async_playwright
refs=open(sys.argv[1]).read().split()
out={}; net=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(locale="pt-BR")
        cur={"ref":None}
        async def onresp(r):
            if r.request.resource_type in ("xhr","fetch"):
                try: t=await r.text()
                except Exception: return
                if cur["ref"] and cur["ref"].lower() in t.lower() and len(net)<6 and "content-search" not in r.url:
                    net.append({"url":r.url,"method":r.request.method,"post":r.request.post_data,"body":t[:4000]})
        pg.on("response", onresp)
        for i,ref in enumerate(refs):
            cur["ref"]=ref
            try:
                await pg.goto(f"https://www.boschrexroth.com/pt/br/search.html?q={ref}&origin=header", wait_until="networkidle", timeout=60000)
                await pg.wait_for_timeout(1500)
                txt=await pg.evaluate("document.body.innerText")
                m=[l for l in txt.split("\n") if l.strip()]
                j=[k for k,l in enumerate(m) if l.strip().upper()==ref.upper()]
                out[ref]=" || ".join(m[j[0]:j[0]+3]) if j else "SEM RESULTADO"
            except Exception as e: out[ref]="ERRO "+str(e)[:80]
            if i%50==0: json.dump(out,open("eletronica/busca_refs.json","w"),indent=1,ensure_ascii=False)
        await b.close()
asyncio.run(main())
json.dump(out,open("eletronica/busca_refs.json","w"),indent=1,ensure_ascii=False)
json.dump(net,open("eletronica/busca_net.json","w"),indent=1,ensure_ascii=False)
print(sum(1 for v in out.values() if not v.startswith(("SEM","ERRO"))))

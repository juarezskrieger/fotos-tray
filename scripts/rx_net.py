import asyncio, sys, json
from playwright.async_api import async_playwright
async def main():
    out=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(locale="pt-BR")
        async def onresp(r):
            try:
                if r.request.resource_type in ("xhr","fetch"):
                    t=await r.text(); out.append({"url":r.url,"method":r.request.method,"post":r.request.post_data,"len":len(t),"weight":("eight" in t or "Peso" in t),"sample":t[:3000] if ("eight" in t or "Peso" in t) else ""})
            except Exception as e: pass
        pg.on("response", onresp)
        await pg.goto("https://www.boschrexroth.com/pt/br/p/x-r911386808/", wait_until="networkidle", timeout=90000)
        await pg.wait_for_timeout(8000)
        txt=await pg.inner_text("body")
        open("eletronica/net_body.txt","w").write(txt)
        await b.close()
    json.dump(out,open("eletronica/net.json","w"),indent=1,ensure_ascii=False)
asyncio.run(main())

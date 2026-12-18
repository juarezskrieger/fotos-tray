import asyncio, json, sys
from playwright.async_api import async_playwright
Q = sys.argv[1:]
async def main():
    out = {"xhr": [], "res": {}}
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(locale="en-US")
        async def onresp(r):
            if r.request.resource_type in ("xhr", "fetch") and "search" in r.url.lower():
                try: t = await r.text()
                except Exception: t = ""
                out["xhr"].append({"url": r.url, "method": r.request.method, "post": r.request.post_data, "len": len(t), "sample": t[:1500]})
        pg.on("response", onresp)
        for q in Q:
            await pg.goto(f"https://www.boschrexroth.com/en/us/search.html?q={q}#", wait_until="networkidle", timeout=90000)
            await pg.wait_for_timeout(6000)
            html = await pg.content()
            import re
            out["res"][q] = sorted(set(re.findall(r'[Rr]911\d{6}', html)))[:20]
        await b.close()
    json.dump(out, open("eletronica/busca.json", "w"), indent=1, ensure_ascii=False)
asyncio.run(main())

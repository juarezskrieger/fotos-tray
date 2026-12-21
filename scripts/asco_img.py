"""Busca imagens nas páginas de produto Asco (discreteautomation.emerson.com), renderizando com Playwright."""
import json, re, io, os, asyncio
from PIL import Image
from playwright.async_api import async_playwright
B='https://discreteautomation.emerson.com/product/asco-'
sl=json.load(open('asco/slugs.json',encoding='utf-8')); os.makedirs('asco/cand',exist_ok=True)
res={f:[] for f in sl}; seen={}
jobs=[(f,s) for f,ss in sl.items() for s in ss]
async def worker(ctx,q):
    page=await ctx.new_page()
    while q:
        f,s=q.pop(0)
        try:
            await page.goto(B+s,timeout=45000,wait_until='domcontentloaded')
            try: await page.wait_for_selector('img[src*="cms/delivery/media"]',timeout=15000)
            except Exception: pass
            await page.wait_for_timeout(2500)
            tit=(await page.title())[:120]
            h1=await page.evaluate("()=>{const e=document.querySelector('h1');return e?e.innerText:''}")
            imgs=await page.evaluate("()=>[...document.querySelectorAll('img')].map(i=>[i.currentSrc||i.src,i.alt||'',i.naturalWidth])")
            out=[]
            for src,alt,w in imgs:
                m=re.search(r'cms/delivery/media/([A-Z0-9]+)',src or '')
                if not m or m.group(1)=='MCQTDZ4K5TWNBXPFPFWBRY6OF75U' or w<100: continue
                mid=m.group(1); out.append([mid,alt[:80]])
                if mid not in seen:
                    seen[mid]='...'
                    try:
                        r=await ctx.request.get(src); im=Image.open(io.BytesIO(await r.body())).convert('RGB'); seen[mid]=[im.size,src]
                        im.thumbnail((300,300)); im.save(f'asco/cand/{mid}.jpg',quality=80)
                    except Exception as e: seen[mid]=str(e)[:60]
            txt=await page.evaluate("()=>document.body.innerText")
            res[f].append({'slug':s,'titulo':tit,'h1':h1[:120],'imgs':out,'semfoto':'No Image' in txt,'notfound':'not found' in txt.lower()[:3000]})
        except Exception as e:
            res[f].append({'slug':s,'erro':str(e)[:80]})
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36',locale='en-US')
        q=list(jobs); await asyncio.gather(*[worker(ctx,q) for _ in range(5)]); await b.close()
asyncio.run(main())
json.dump({'res':res,'img':seen},open('asco/resultado.json','w'),ensure_ascii=False,indent=1)
print(len(seen),'imagens')

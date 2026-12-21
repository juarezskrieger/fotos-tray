"""Busca imagens de série nas páginas de produto Asco (discreteautomation.emerson.com)."""
import json, re, io, hashlib, urllib.request, os, html
from PIL import Image
B='https://discreteautomation.emerson.com/product/'
sl=json.load(open('asco/slugs.json',encoding='utf-8')); os.makedirs('asco/cand',exist_ok=True)
res={}; seen={}
def get(u):
    r=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept-Language':'en-US'})
    return urllib.request.urlopen(r,timeout=40).read()
for fam,slugs in sl.items():
    res[fam]=[]
    for s in slugs:
        try: t=get(B+s).decode('utf-8','ignore')
        except Exception as e: res[fam].append({'slug':s,'erro':str(e)[:80]}); continue
        tit=re.search(r'<title>(.*?)</title>',t,re.S); tit=html.unescape(tit.group(1).strip()) if tit else ''
        imgs=[]
        for m in re.finditer(r'(?:https://discreteautomation\.emerson\.com)?/+sfsites/c/cms/delivery/media/([A-Z0-9]+)[^"\'\s<>]*',t):
            mid=m.group(1)
            if mid=='MCQTDZ4K5TWNBXPFPFWBRY6OF75U' or mid in imgs: continue
            imgs.append(mid)
            if mid not in seen:
                try:
                    u='https://discreteautomation.emerson.com/sfsites/c/cms/delivery/media/'+mid
                    im=Image.open(io.BytesIO(get(u))).convert('RGB'); seen[mid]=im.size
                    im.thumbnail((300,300)); im.save(f'asco/cand/{mid}.jpg',quality=80)
                except Exception as e: seen[mid]=str(e)[:60]
        res[fam].append({'slug':s,'titulo':tit[:120],'imgs':imgs,'semfoto':'No Image Available' in t})
json.dump({'res':res,'tam':{k:str(v) for k,v in seen.items()}},open('asco/resultado.json','w'),ensure_ascii=False,indent=1)
print(len(seen),'imagens')

# Dados de cada R911 pela API de busca de produtos do site (a mesma busca que o Juarez usa)
import sys, json, csv, urllib.request, concurrent.futures as cf
H={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36","Content-Type":"application/json","Accept":"application/json","Origin":"https://www.boschrexroth.com","Referer":"https://www.boschrexroth.com/pt/br/search.html"}
def ps(ref, lang):
    body={"q":ref,"lang":lang,"country":"BR","offset":0,"size":5,"searchType":"M","sort":"relevance:BR","categoryCountry":"BR","priceLists":{"values":["7180-PRICELIST"],"filterItems":False},"pimLang":lang,"facets":[],"filters":[]}
    try:
        d=json.loads(urllib.request.urlopen(urllib.request.Request("https://www.boschrexroth.com/api/product-search",data=json.dumps(body).encode(),headers=H),timeout=15).read())
    except Exception as e: return {"erro":str(e)[:100]}
    it=[i for i in d.get("items",[]) if i.get("sku","").upper()==ref.upper()]
    return it[0] if it else {"n":d.get("totalCount",0)}
def one(ref):
    en=ps(ref,"en"); pt={}
    def g(o,*k):
        for x in k:
            o=o.get(x,{}) if isinstance(o,dict) else {}
        return o if isinstance(o,(str,int,float)) else ""
    img=g(en,"productImageUrl"); img=img.split("/api/")[1].split("/")[0] if "/api/" in img else ""
    return {"ref":ref,"achou":1 if en.get("sku") else 0,"termcode":g(en,"termCode"),"img":img,"status":g(en,"attributes","salesStatus","translatedValue"),
            "en_short":g(en,"shortDescription") or g(en,"description"),"pt_short":g(pt,"shortDescription") or g(pt,"description"),
            "en_feat":" | ".join(en.get("features",[]) if isinstance(en.get("features"),list) else []),"pt_feat":" | ".join(pt.get("features",[]) if isinstance(pt.get("features"),list) else []),
            "chaves":",".join(sorted(en.keys()))[:300],"erro":en.get("erro","")}
import time
refs=open(sys.argv[1]).read().split()
f=open("eletronica/rx_ps.csv","w",newline="",encoding="utf-8"); w=None; t0=time.time()
for i,ref in enumerate(refs):
    r=one(ref)
    if w is None: w=csv.DictWriter(f,fieldnames=list(r.keys())); w.writeheader()
    w.writerow(r); f.flush(); print(i,ref,r["achou"],round(time.time()-t0),flush=True)
    time.sleep(0.3)

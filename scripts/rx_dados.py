import sys, re, json, csv, html, urllib.request, concurrent.futures as cf
UA={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"}
def get(url):
    try: return urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=60).read().decode("utf-8","replace")
    except Exception as e: return ""
def J(s): return s.replace('\\/','/')
def one(ref):
    r={"ref":ref}
    for lg,u in (("pt","pt/br"),("en","en/us")):
        d=get(f"https://www.boschrexroth.com/{u}/p/x-{ref.lower()}/")
        if not d: r[lg+"_ok"]=0; continue
        r[lg+"_ok"]=1
        m=re.search(r'<meta name="description" content="([^"]*)"',d); r[lg+"_desc"]=html.unescape(m.group(1)) if m else ""
        m=re.search(r'"features":(\[[^\]]*\])',d); r[lg+"_feat"]=" | ".join(json.loads(m.group(1))) if m else ""
        m=re.search(r'"shortDescription":"([^"]*)"',d); r[lg+"_short"]=J(m.group(1)) if m else ""
        bc=re.findall(r'"position":\s*\d+,\s*"item":\s*\{\s*"@id":\s*"[^"]*",\s*"name":\s*"([^"]*)"',d); r[lg+"_bc"]=" > ".join(bc)
        if lg=="en":
            m=re.search(r'<title>(.*?)</title>',d,re.S); r["title"]=html.unescape(m.group(1)).strip()
            m=re.search(r'"termCode":"([^"]*)"',d); r["termcode"]=J(m.group(1)) if m else ""
            m=re.search(r'assets/api/([0-9a-f-]{36})/dc_ecommerce_big_jpg',d); r["img"]=m.group(1) if m else ""
            m=re.findall(r'"translatedValue":"([^"]*)"',d); r["status"]=" | ".join(sorted(set(m)))
            m=re.search(r'"assort":\{"name":"([^"]*)"',d); r["assort"]=m.group(1) if m else ""
            m=re.search(r'"dataSheet":"([^"]*)"',d); r["datasheet"]=m.group(1) if m else ""
            m=re.search(r'"successor[^"]*":"?([^",}]*)',d); r["successor"]=m.group(1) if m else ""
    return r
refs=open(sys.argv[1]).read().split()
with cf.ThreadPoolExecutor(8) as ex: rows=list(ex.map(one,refs))
keys=["ref","title","termcode","img","status","assort","datasheet","successor","pt_ok","pt_desc","pt_short","pt_feat","pt_bc","en_ok","en_desc","en_short","en_feat","en_bc"]
w=csv.DictWriter(open("eletronica/rx_dados.csv","w",newline="",encoding="utf-8"),fieldnames=keys,extrasaction="ignore"); w.writeheader(); w.writerows(rows)
print("ok", sum(1 for r in rows if r.get("en_ok")), "de", len(rows))

import sys, re, json, urllib.request, urllib.parse
UA={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"}
def get(u):
    try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read().decode("utf-8","replace")
    except Exception as e: return ""
n=lambda s:re.sub(r'[^A-Z0-9]','',s.upper())
res=[]
for line in open(sys.argv[1],encoding="utf-8"):
    if not line.strip(): continue
    ref,cat=line.rstrip("\n").split("\t")
    cands=set()
    for loc in ("us","br"):
        d=get(f"https://www.boschrexroth.com/api/content-search/dc-{loc}-p/search.json?lang=en&num=20&q="+urllib.parse.quote(cat))
        cands|=set(x.upper() for x in re.findall(r'[Rr]911\d{6}',d))
    found=[]
    for c in sorted(cands):
        h=get(f"https://www.boschrexroth.com/en/us/p/x-{c.lower()}/")
        m=re.search(r'"termCode":"([^"]*)"',h); t=m.group(1).replace('\\/','/') if m else ""
        found.append((c,t, n(cat) in n(t)))
    ok=[f for f in found if f[2]]
    res.append({"ref_lista":ref,"codigo":cat,"ref_correta":ok[0][0] if len(ok)==1 else "","candidatos":found})
    print(ref,cat,[f[:2] for f in ok])
json.dump(res,open("eletronica/corrigir.json","w"),indent=1,ensure_ascii=False)

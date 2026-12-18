import sys, re, json, os, subprocess, urllib.request
UA={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"}
def get(u, b=False):
    try:
        d=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=120).read()
        return d if b else d.decode("utf-8","replace")
    except Exception as e: return b"" if b else ""
os.makedirs("eletronica/docs",exist_ok=True); os.makedirs("/tmp/pdf",exist_ok=True)
seen={}; idx=[]
for line in open(sys.argv[1]):
    if not line.strip(): continue
    fam,ref=line.split()
    h=get(f"https://www.boschrexroth.com/en/us/p/x-{ref.lower()}/")
    items=re.findall(r'\{[^{}]*"previewImageUrl"[^{}]*\}',h)
    docs=[]
    for it in items:
        it=it.replace('\\/','/')
        url=re.findall(r'https://[^"]+?\.pdf[^"]*',it) or re.findall(r'"(?:url|downloadUrl|fileUrl)":"([^"]+)"',it)
        title=re.findall(r'"(?:title|name|documentTitle)":"([^"]*)"',it)
        lang=re.findall(r'"language":"([^"]*)"',it)
        docs.append({"title":title[:2],"url":url[:2],"lang":lang[:1],"raw":it[:400]})
    idx.append({"fam":fam,"ref":ref,"n":len(docs),"docs":docs})
    for dd in docs:
        for u in dd["url"][:1]:
            if u in seen: continue
            pdf=get(u,True)
            if not pdf.startswith(b"%PDF"): continue
            fn=f"/tmp/pdf/{len(seen)}.pdf"; open(fn,"wb").write(pdf); seen[u]=fn
            txt=subprocess.run(["pdftotext","-layout",fn,"-"],capture_output=True,text=True).stdout.split("\n")
            keep=[]
            for i,l in enumerate(txt):
                if re.search(r'\b(mass|weight|gewicht|masse)\b',l,re.I) and re.search(r'\bkg\b|\[kg\]',l,re.I):
                    keep.append(f"--- {i}\n"+"\n".join(x.rstrip() for x in txt[max(0,i-25):i+3]))
            open(f"eletronica/docs/{fam}_{len(seen)}.txt","w").write(f"{u}\n{dd['title']}\n"+"\n".join(keep)[:60000])
json.dump(idx,open("eletronica/docs_index.json","w"),indent=1,ensure_ascii=False)
print("pdfs",len(seen))

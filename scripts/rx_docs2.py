import re, subprocess, urllib.request
UA={"User-Agent":"Mozilla/5.0"}
URLS={"modular":"https://www.boschrexroth.com/media/04dcca00-8839-4c35-b00d-3dcbeb4b54b3",
      "hnf":"https://www.boschrexroth.com/media/b9f2dfd4-4d9d-4285-8367-bada8d5cff18",
      "gte":"https://www.boschrexroth.com/media/7a65f5a1-6001-4cab-8115-58acf472e797",
      "pr4":"https://www.boschrexroth.com/media/ef145e4c-b0eb-42d7-974f-0c68ce115618",
      "emc":"https://www.boschrexroth.com/media/32236a3c-1522-40ba-9317-954ee5e9ede1"}
P=re.compile(r'(X[MVCE][SDRE]2-W\d{4}\w?|XCS2-W\d{4}[A-Z]|HNF01\.\d[A-Z]-[A-Z]\d{3}-[A-Z]\d{4}|HNL01\.\d[A-Z]-\d{4}-[A-Z]\d{4}|HLR01\.\d[A-Z]-\w{4}-\w{5}|NF[DE]0\d\.\d-\d{3}-\d{3}|GT[EM]\d{3}-\w{3}|PR4\d\.\d|VR4\d\.\d|GTE\s?\d{3})')
out=open("eletronica/docs2.txt","w")
for k,u in URLS.items():
    pdf=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=180).read()
    open("/tmp/x.pdf","wb").write(pdf)
    L=subprocess.run(["pdftotext","-layout","/tmp/x.pdf","-"],capture_output=True,text=True).stdout.split("\n")
    recent=[]
    for i,l in enumerate(L):
        for m in P.findall(l):
            if m in recent: recent.remove(m)
            recent.append(m); recent=recent[-6:]
        if re.search(r'(?i)\b(mass|weight)\b',l) and re.search(r'(?i)\bkg\b|\[kg\]',l):
            out.write(f"{k}|{' '.join(recent)}|{re.sub(r'  +',' ',l.strip())[:120]}\n")
        # linhas de tabela com modelo e números (tabelas de dimensões/peso)
        elif P.search(l) and re.search(r'\d+[.,]\d+\s*$',l):
            out.write(f"{k}|ROW|{re.sub(r'  +',' ',l.strip())[:160]}\n")
out.close()

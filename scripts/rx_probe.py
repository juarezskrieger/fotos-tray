import sys, urllib.request, os
os.makedirs("eletronica/raw", exist_ok=True)
for ref in open(sys.argv[1]).read().split():
    for url in [f"https://www.boschrexroth.com/pt/br/p/x-{ref.lower()}/", f"https://www.boschrexroth.com/en/us/p/x-{ref.lower()}/"]:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36", "Accept-Language": "pt-BR,en"})
            r = urllib.request.urlopen(req, timeout=60); d = r.read()
            open(f"eletronica/raw/{ref}_{url.split('/')[3]}.html","wb").write(d); print("ok", url, r.geturl(), len(d))
        except Exception as e: print("FALHA", url, e)

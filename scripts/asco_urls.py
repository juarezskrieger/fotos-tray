import urllib.request, io, os
from PIL import Image
os.makedirs('asco/sh',exist_ok=True); ok=[]
done=set()
for l in open('asco/urls.txt'):
    k,u=l.strip().split('|',1)
    if k in done: continue
    try:
        d=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read()
        im=Image.open(io.BytesIO(d)).convert('RGB'); im.save(f'asco/sh/{k}.jpg',quality=88); ok.append(f'{k}|{u}|{im.size}'); done.add(k)
    except Exception as e: pass
open('asco/sh/ok.txt','w').write('\n'.join(ok)+'\n'); print(len(ok))

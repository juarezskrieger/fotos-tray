#!/usr/bin/env python3
"""Gera indice.json do filtro inteligente a partir da API publica da loja (so leitura).
Uso: python3 gerar_indice.py [saida.json]   (cerca de 30 s). Rodar a cada lote novo ou mudanca de caracteristicas/estoque.
Formato: c={id:[nome,pai]}, m=marcas, a=disponibilidades, g=[[caracteristica,[valores]]],
p=linhas [quantidade, categoria, marca, disponibilidade, opcoes...] de produtos iguais entre si
(inclui os inativos, porque a Tray tambem os conta no resultado)."""
import json,sys,time,urllib.request,datetime,collections,concurrent.futures as cf
L='https://loja.fluipress.com.br/web_api/'
def get(u):
    for t in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(L+u,headers={'User-Agent':'indice-filtros'}),timeout=60) as r: return json.load(r)
        except Exception as e: erro=e; time.sleep(2*(t+1))
    raise SystemExit(f'falhou {u}: {erro}')
def ler():
    pg=lambda n:get(f'products?limit=50&page={n}')
    d=pg(1); tot=int(d['paging']['total'])
    with cf.ThreadPoolExecutor(8) as e: R=[d]+list(e.map(pg,range(2,-(-tot//50)+1)))
    P={x['Product']['id']:x['Product'] for r in R for x in r['Products']}
    if len(P)!=tot: raise SystemExit(f'lidos {len(P)} de {tot}: rode de novo')
    C={}
    def w(n,pai):
        c=n['Category']; C[c['id']]=[c['name'],pai]
        for k in c.get('children') or []: w(k,c['id'])
    for n in get('categories/tree')['Category']: w(n,'')
    return list(P.values()),C
def montar(P,C):
    opc=collections.Counter((k,v) for p in P for k,vs in (p['Properties'] or {}).items() for v in vs)
    # numeros menores para as opcoes mais usadas
    ordem=[o for o,_ in sorted(opc.items(),key=lambda x:(-x[1],x[0]))]; num={o:i for i,o in enumerate(ordem)}
    marcas=sorted({p['brand'] or '' for p in P}); disp=sorted({p['availability'] or '' for p in P})
    def linhas(Q):
        s=collections.Counter()
        for p in Q:
            if p['category_id'] not in C: raise SystemExit('categoria desconhecida '+str(p['category_id']))
            o=sorted({num[(k,v)] for k,vs in (p['Properties'] or {}).items() for v in vs})
            s[(int(p['category_id']),marcas.index(p['brand'] or ''),disp.index(p['availability'] or ''),*o)]+=1
        return [[n,*k] for k,n in sorted(s.items())]
    grupos=sorted({k for k,_ in ordem})
    return {'v':1,'d':datetime.date.today().isoformat(),'n':len(P),'c':C,'m':marcas,'a':disp,'g':grupos,'o':[[grupos.index(k),v] for k,v in ordem],
            'p':linhas(P)}
if __name__=='__main__':
    s=sys.argv[1] if len(sys.argv)>1 else 'indice.json'
    P,C=ler(); I=montar(P,C)
    json.dump(I,open(s,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    print(len(P),'produtos,',len(I['p']),'linhas,',len(I['o']),'opcoes')

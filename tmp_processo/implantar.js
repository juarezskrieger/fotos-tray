// Implantação da área Processo na Tray (adaptado do implantar.js da Pneumática, versão de 29/12). Roda na página logada /admin/products/categories. LER roteiro.md ANTES.
// Nada é gravado enquanto PROC.seco for true (padrão): as chamadas só ficam em PROC.log.
(function(G){
const N={seco:true,log:[],est:{},plano:null};
const nm=s=>String(s??'').trim().toLowerCase(), tx=s=>{let a=String(s??'');for(let i=0;i<2;i++)a=N.dec(a);return a.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()};
N.dec=s=>{const t=document.createElement('textarea');t.innerHTML=s;return t.value};
N.http=()=>{for(const e of document.querySelectorAll('*')){const v=e.__vue__||e.__vueParentComponent?.proxy;if(v&&v.$backOfficeClient)return v.$backOfficeClient.getHttpClient()}throw Error('página sem o cliente do painel')};
N.alias={}; // o plano já usa os nomes novos, sem prefixo; só preencher se algum nome ficar diferente na Tray ({'nome do plano':'nome na Tray'})
const alvo=k=>N.alias[k]||k, espera=ms=>new Promise(r=>setTimeout(r,ms));
const grava=async(metodo,url,corpo)=>{N.log.push({metodo,url,corpo:JSON.parse(JSON.stringify(corpo))});if(N.seco)return{data:{data:{id:null}}};return N.c[metodo](url,corpo)};
const pid=x=>+(x.property_id??x.id), ppid=x=>+x.profile_property_id;
async function paginas(url){const a=(await N.c.get(url+'?page[size]=100&page[number]=1')).data,t=a.paging.total,ps=[];for(let i=2;i<=Math.ceil(t/100);i++)ps.push(i);let r=[...a.data];
  await Promise.all([...Array(8)].map(async()=>{while(ps.length){const x=(await N.c.get(url+'?page[size]=100&page[number]='+ps.shift())).data.data;r=r.concat(x)}}));if(r.length!==t)throw Error(url+': li '+r.length+' de '+t);return r}
// árvore lida de novo da Tray (a da tela fica velha): [{id,name,parent,property:[{id,name,profile_property_id}]}] de TODAS as categorias
const vinc=l=>(l||[]).map(q=>({id:+(q.property_id??q.id),name:q.name,profile_property_id:+q.profile_property_id}));
N.arvore=async()=>{const o=[],v=(x,m)=>{x=x.Category||x;o.push({id:+x.id,name:x.name,parent:+(x.parent_id??m??0),property:vinc(x.property)});(x.children||[]).forEach(y=>v(y,x.id))};// /categories/tree não traz os vínculos: usar só para achar as raízes
  const d=(await N.c.get('/categories/tree')).data;for(const x of(d.data||d)){const a=(await N.c.get('/categories/'+(x.Category||x).id+'/tree')).data,b=a.data||a;v(Array.isArray(b)?b[0]:b,0)}
  if(!o.some(x=>x.property.length)||o.some(x=>x.property.some(q=>!q.id||!q.profile_property_id)))throw Error('árvore sem vínculos');return o};
// corpo para PUT de categoria: vínculos com id em NÚMERO (texto dá erro 500), resumo como objeto, sem o que a Tray não aceita de volta
N.corpoCat=async(c,id,extra,prop)=>{const a=(await N.c.get('/categories/'+id+'/tree')).data,b=a.data||a,z={...((Array.isArray(b)?b[0]:b).Category||(Array.isArray(b)?b[0]:b)),...extra};for(const k of['tax','children','_children','images','link'])delete z[k];
  if(Array.isArray(z.metatag)||!z.metatag)z.metatag={description:c.meta,keywords:kw(c)};z.property=prop||vinc((Array.isArray(b)?b[0]:b).property);return z};
N.ler=async()=>{N.c=N.c||N.http();[N.P,N.K]=await Promise.all([paginas('/products'),paginas('/properties')]);N.T=await N.arvore();N.porRef={};N.P.forEach(p=>N.porRef[p.reference]=p);
  N.prop={};N.K.forEach(k=>{N.prop[nm(k.name)]=k});return{produtos:N.P.length,caracteristicas:N.K.length,categorias:N.T.length}};
const opcoes=k=>(k.values||k.PropertyValues||k.property_values||k.options||[]).map(v=>typeof v==='string'?{id:v,value:v}:{id:v.id,value:v.value??v.name});
// 0. Diagnóstico: compara a loja com o plano e mostra o formato real dos dados (só leitura)
N.diag=()=>{const f=[];for(const p of N.plano.prod){const x=N.porRef[p.ref];if(!x){f.push(p.ref+' não existe');continue}if(+x.id!==p.id)f.push(p.ref+' id');if(x.name!==p.de.nome&&x.name!==p.nome)f.push(p.ref+' nome mudou: '+x.name);
   if(+x.category_id!==p.de.cat&&+x.category_id!==N.idc(p.cat))f.push(p.ref+' categoria '+x.category_id);
   if(N.difProps({props:p.de.props},x).length&&N.difProps(p,x).length)f.push(p.ref+' '+N.difProps({props:p.de.props},x).join(', '))}
  const e=N.P.find(p=>N.props(p).length);return{diferencas:f,exemploProduto:e&&e.Properties,exemploVinculo:(N.T.find(c=>c.property.length)||{}).property?.[0],exemploCaracteristica:N.K[0],opcoes:N.faltamOpcoes(),vinculos:N.faltamVinculos()}};
N.idc=n=>{const c=N.plano.cats.find(c=>c.nome===n);if(!c)return null;if(c.id)return c.id;const m=c.mae===47?47:N.plano.cats.find(z=>z.nome===c.mae)?.id,h=N.T.find(t=>nm(t.name)===nm(n)&&t.parent===m);return h?h.id:null};
// 1. Características e opções novas (lista; criar com N.criarOpcoes)
N.faltamOpcoes=()=>{const r=[],q={};for(const p of N.plano.prod)for(const[k,v]of Object.entries(p.props))(q[alvo(k)]??=new Set()).add(v);
  for(const[k,s]of Object.entries(q)){const c=N.prop[nm(k)],t=c?new Set(opcoes(c).map(o=>nm(o.value))):new Set(),f=[...s].filter(v=>!t.has(nm(v)));if(f.length||!c)r.push({nome:k,id:c?c.id:null,criar:f})}return r};
// a tela precisa de ~2,5 s para ligar o botão; confere quantas opções entraram antes de salvar (provado em 29/12)
N.criaUma=async o=>{const f=document.createElement('iframe');f.style.cssText='width:1300px;height:900px;position:fixed;left:-5000px';f.src='/mvc/adm/properties/'+(o.id?'edit/'+o.id:'add');document.body.appendChild(f);
  try{await new Promise(r=>{f.onload=r;setTimeout(r,20000)});await espera(2500);const d=f.contentDocument,q=()=>[...d.querySelectorAll('input[name*="[added]"]')].filter(e=>e.value).length,a=q();
   if(o.id&&d.querySelector('#PropertyName').value!==o.nome)throw Error('tela errada '+o.nome);if(!o.id)d.querySelector('#PropertyName').value=o.nome;d.querySelector('#PropertyValues').value=o.criar.join(';');d.querySelector('[data-property-generator]').click();await espera(1500);
   if(q()-a!==o.criar.length)throw Error(o.nome+': '+(q()-a)+' opções novas na tela, esperava '+o.criar.length);const w=new Promise(r=>f.onload=r);d.querySelector('#PropertyEditFormSubmit').click();await Promise.race([w,espera(15000)]);await espera(500)}finally{f.remove()}};
N.criarOpcoes=async()=>{for(const o of N.faltamOpcoes()){N.log.push({metodo:'form',url:'/mvc/adm/properties/'+(o.id?'edit/'+o.id:'add'),corpo:o});if(!N.seco)await N.criaUma({...o,nome:alvo(o.nome)})}
  if(!N.seco)await N.ler();return N.faltamOpcoes()};
N.quadro=async(url,pronto)=>{const f=document.createElement('iframe');f.style.cssText='width:1300px;height:900px;position:fixed;left:-5000px';f.src=url;document.body.appendChild(f);for(let i=0;i<80;i++){await espera(500);try{if(f.contentDocument&&pronto(f.contentDocument))return f}catch(e){}}f.remove();throw Error('não abriu '+url)};
// 2. Categorias: cria as 11 (sem property) e atualiza as 4 (devolvendo os vínculos sem mudar)
const kw=c=>c.nome.toLowerCase()+', válvulas asco, processo';
N.categorias=async(so)=>{const r=[];for(const c of N.plano.cats){if(so&&c.nome!==so&&c.mae!==so)continue;const id=N.idc(c.nome),corpo={name:c.nome,small_description:c.desc,description:'',title:c.title,metatag:{description:c.meta,keywords:kw(c)}};
   if(id){const z=await N.corpoCat(c,id,corpo);await grava('put','/categories/'+id,z);r.push('atualizada '+c.nome)}
   else{const m=c.mae===47?47:N.idc(c.mae);await grava('post','/categories',{...corpo,parent_id:m,slug:c.slug,active:1});r.push('criada '+c.nome)}}
  return r};
// 3. Vínculos: só o que falta, na própria categoria, com número de vínculo novo e nunca usado
const dispo=id=>{const t=N.T.find(x=>x.id===id),m=N.T.find(x=>x.id===t?.parent);return[...(t?.property||[]),...(m?.property||[])]};
N.faltamVinculos=()=>N.plano.cats.map(c=>{const id=N.idc(c.nome),fs=N.plano.cats.filter(f=>f.mae===c.nome).map(f=>f.nome),q=new Set(N.plano.prod.filter(p=>p.cat===c.nome||fs.includes(p.cat)).flatMap(p=>Object.keys(p.props))),mae=[0,47].includes(c.mae)?null:N.plano.cats.find(z=>z.nome===c.mae)?.id;
   const d=id?dispo(id):(N.T.find(t=>t.id===mae)?.property||[]),t=new Set(d.map(pid));return{cat:c.nome,id,falta:[...q].filter(k=>!N.prop[nm(alvo(k))]||!t.has(+N.prop[nm(alvo(k))].id))}}).filter(x=>x.falta.length);
N.vinculos=async(so)=>{let max=Math.max(0,...N.T.flatMap(t=>t.property.map(ppid)))+200;
  for(const v of N.faltamVinculos().filter(v=>N.plano.cats.find(c=>c.nome===v.cat).mae===47)){if(so&&v.cat!==so&&N.plano.cats.find(c=>c.nome===v.cat).mae!==so)continue;if(!v.id)throw Error('criar antes a categoria '+v.cat);
   const ruim=v.falta.filter(k=>!N.prop[nm(alvo(k))]);if(ruim.length)throw Error('criar antes: '+ruim);
   const t=N.T.find(x=>x.id===v.id),novos=v.falta.map(k=>{const p=N.prop[nm(alvo(k))];max+=2;return{id:+p.id,name:p.name,profile_property_id:max}});
   const z=await N.corpoCat(N.plano.cats.find(c=>c.nome===v.cat),v.id,{},[...t.property,...novos]);
   await grava('put','/categories/'+v.id,z)}
  return N.faltamVinculos()};
// 4. Produtos: uma gravação por produto (categoria, características, nome e textos juntos)
// título, resumo e descrição não vêm na lista: para esses vale o registro do que já foi gravado
const gr=()=>{try{return JSON.parse(localStorage.getItem('proc_gravados')||'[]')}catch(e){return N._gr||[]}},anota=r=>{const g=gr();g.push(r);N._gr=g;try{localStorage.setItem('proc_gravados',JSON.stringify(g))}catch(e){}};
N.feito=(p,x)=>{const id=N.idc(p.cat);if((p.title||p.meta||p.desc)&&!gr().includes(p.ref))return false;return +x.category_id===id&&(!p.nome||x.name===p.nome)&&N.difProps(p,x).length===0};
N.rotulo=v=>{const k=N.K.find(k=>+k.id===pid(v));if(!k)return'?';const o=opcoes(k).find(o=>String(o.id)===String(v.value));return[k.name,o?o.value:v.value]};
N.props=x=>Array.isArray(x.Properties)?x.Properties.map(N.rotulo):Object.entries(x.Properties||{}).flatMap(([k,l])=>[].concat(l).map(v=>[k,v]));
N.difProps=(p,x)=>{const a=N.props(x).map(z=>nm(z[0])+'='+nm(z[1])).sort(),b=Object.entries(p.props).map(([k,v])=>nm(alvo(k))+'='+nm(v)).sort();return[...a.filter(z=>!b.includes(z)).map(z=>'sobra '+z),...b.filter(z=>!a.includes(z)).map(z=>'falta '+z)]};
// envia só o que muda + id; o valor vai em texto; o vínculo é o da própria categoria ou o da mãe
N.montar=p=>{const id=N.idc(p.cat);if(!id)throw Error('sem categoria '+p.cat);const d=dispo(id),z={id:p.id,category_id:id};
  z.Properties=Object.entries(p.props).map(([k,v])=>{const c=N.prop[nm(alvo(k))];if(!c)throw Error('sem característica '+k);const o=opcoes(c).find(o=>nm(o.value)===nm(v));if(!o)throw Error('sem opção '+k+'='+v);
    const l=d.find(x=>pid(x)===+c.id);if(!l)throw Error('sem vínculo '+k+' em '+p.cat);return{property_id:+c.id,value:o.value,profile_property_id:ppid(l)}});
  if(p.nome)z.name=p.nome;if(p.modelo)z.model=p.modelo;if(p.title)z.title=p.title;if(p.meta)z.description_small=p.meta;if(p.desc)z.description=p.desc;return z};
// lista: refs, ou nome de categoria de nível 2, ou vazio para todos. Roda em segundo plano; acompanhar com PROC.est
N.produtos=(lista,n=4)=>{const s=N.plano.prod.filter(p=>p.muda&&(!lista||[].concat(lista).some(l=>l===p.ref||l===p.cat||l===N.plano.cats.find(c=>c.nome===p.cat).mae))),fila=s.filter(p=>!N.feito(p,N.porRef[p.ref]));
  const e=N.est={total:s.length,jaFeitos:s.length-fila.length,ok:0,erros:[],fim:false};e.promessa=Promise.all([...Array(n)].map(async()=>{while(fila.length&&e.erros.length<5){const p=fila.shift();try{if(+N.porRef[p.ref].id!==p.id)throw Error('outro produto');const z=N.montar(p);await grava('put','/products/'+p.id,z);if(!N.seco)anota(p.ref);e.ok++}catch(x){e.erros.push(p.ref+': '+x.message)}}})).then(()=>{e.fim=true;return e});return e};
// 5. Conferência: tudo que o plano pede está na loja, e nenhum outro produto mudou
N.guardar=async()=>{const b={P:N.P,T:N.T,quando:new Date().toISOString()};await new Promise((ok,no)=>{const q=indexedDB.open('flp_backup',undefined);q.onerror=no;q.onsuccess=()=>{const t=q.result.transaction('bk','readwrite');t.objectStore('bk').put(b,'proc_antes_'+Date.now());t.oncomplete=ok;t.onerror=no}});N.antes=b;return b.quando};
const fixo=x=>JSON.stringify([x.price,x.stock,x.brand,N.plano.prod.some(p=>p.modelo&&p.ref===x.reference)?'':x.model,x.reference,x.slug,x.weight,x.available]);
N.conferir=(so)=>{const f=[],a=Object.fromEntries(N.antes.P.map(p=>[p.id,p])),pl=new Set(N.plano.prod.filter(p=>p.muda).map(p=>p.id)),ch=x=>JSON.stringify([x.name,x.category_id,N.props(x).map(v=>v.join('=')).sort()]);
  for(const x of N.P){const y=a[x.id];if(!y){f.push('novo produto '+x.reference);continue}if(fixo(x)!==fixo(y))f.push(x.reference+' mudou preço, estoque ou dado fixo');if(!pl.has(+x.id)&&ch(x)!==ch(y))f.push(x.reference+' mudou sem estar no plano')}
  for(const p of N.plano.prod){const m=N.plano.cats.find(c=>c.nome===p.cat).mae;if(so&&so!==m&&so!==p.cat)continue;const x=N.porRef[p.ref];if(+x.category_id!==N.idc(p.cat))f.push(p.ref+' categoria');if(p.nome&&x.name!==p.nome)f.push(p.ref+' nome');f.push(...N.difProps(p,x).map(z=>p.ref+' '+z))}
  const v=t=>Object.fromEntries(t.map(c=>[c.id,c.property.map(q=>pid(q)+':'+ppid(q)).sort().join()])),A=v(N.antes.T),B=v(N.T);for(const id in A){const n=(B[id]||'').split(',');if(A[id]&&A[id].split(',').some(q=>!n.includes(q)))f.push('categoria '+id+' perdeu vínculo')}return f};
// 6. Ordem do menu: filhas na ordem do plano, resto como está
N.ordem=async()=>{const pos={};N.plano.cats.forEach((c,i)=>pos[N.idc(c.nome)]=i);const fil=p=>N.T.filter(t=>t.parent===p),o=[],v=t=>{o.push(t.id);let f=fil(t.id);if(f.some(x=>x.id in pos))f=[...f].sort((a,b)=>(pos[a.id]??99)-(pos[b.id]??99));f.forEach(v)};fil(0).forEach(v);
  if(new Set(o).size!==N.T.length)throw Error('ordem incompleta');await grava('put','/categories/update-order',o);return o};
G.PROC=N;
})(typeof window!=='undefined'?window:globalThis);

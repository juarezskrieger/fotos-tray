// Gera institucional.json (CSS + HTML pronto de cada pagina) a partir de pages.json e menu.json
const fs=require('fs'),D=JSON.parse(fs.readFileSync(__dirname+'/pages.json')),MENU=JSON.parse(fs.readFileSync(__dirname+'/menu.json'));
const UP='https://fluipress.com.br/wp-content/uploads/',SITE='https://fluipress.com.br/',ORC=SITE+'formulario-de-orcamento/',WA='https://api.whatsapp.com/send?phone=554721033414';
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const U=u=>E(encodeURI(u.replace(/^~/,UP)));
const im=(u,a,x)=>`<img loading="lazy" decoding="async" src="${U(u)}" alt="${E(a||'')}"${x||''}>`;
const H=u=>{u=u[0]==='?'?'/'+u:u;return`href="${E(u)}"`+(/^https?:/.test(u)?' target="_blank" rel="noopener"':'')};
const AR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const btn=(t,u,alt)=>`<a class="fx-btn${alt?' alt':''}" ${H(u)}><span>${E(t)}</span>${AR}</a>`;
const split=t=>t.split(' ').map((w,i)=>`<span class="w"><i style="--i:${i}">${E(w)}</i></span>`).join(' ');
const yt=(id,v)=>`<button type="button" class="fx-yt${v?' v':''}" data-yt="${E(id)}" aria-label="Assistir ao vídeo"><img loading="lazy" src="https://i.ytimg.com/vi/${E(id)}/hqdefault.jpg" alt=""><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></i></button>`;
const name={};MENU.forEach(m=>m.p?name[m.p]=m.n:m.i.forEach(i=>name[i[1]]=i[0]));
const hub={'Serviços':'servicos','Soluções':'solucoes','Contato':'contato'};
const flow='<canvas class="fx-flow" data-flow aria-hidden="true"></canvas>';
function hero(t,lead,img,btns,crumb){
 const cr=`<nav class="fx-crumb" aria-label="Caminho"><a href="/?ver=inicio">Início</a>${crumb?`<span>/</span><a href="/?ver=${crumb[1]}">${crumb[0]}</a>`:''}</nav>`;
 return`<section class="fx-ph${img?'':' solo'}">${img?`<div class="fx-ph-img"><img data-px=".12" src="${U(img)}" alt=""></div>`:flow}<div class="c"><div class="fx-ph-t">${cr}<h1>${split(t)}</h1>${(lead||[]).map(l=>`<p>${E(l)}</p>`).join('')}${btns?`<div class="fx-btns">${btns}</div>`:''}</div></div></section>`}
const isLogo=u=>/_site|2026\/11\/(Av|As|To|Te|Nu)/.test(u);
function block(b){const k=b[0],v=b[1];
 if(k==='p')return`<p>${E(v)}</p>`;
 if(k==='ul')return`<ul class="fx-ul">${v.map(x=>`<li>${E(x)}</li>`).join('')}</ul>`;
 if(k==='it')return`<div class="fx-it">${v.map(x=>{const n=x.ic&&!/correcao/.test(x.ic);return`<div>${n?`<span class="ic">${im(x.ic)}</span>`:'<span class="ok"></span>'}<div>${x.p?`<h3>${E(x.t)}</h3><p>${E(x.p)}</p>`:`<p>${E(x.t)}</p>`}</div></div>`}).join('')}</div>`;
 if(k==='cards')return`<div class="fx-cards">${v.map(x=>`<div class="fx-card tl">${x.m?`<div class="m">${im(x.m,x.t)}</div>`:''}<h3>${E(x.t)}</h3>${x.p?`<p>${E(x.p)}</p>`:''}</div>`).join('')}</div>`;
 if(k==='cat'){
  if(v.length>1&&/^Antes$/.test(v[0][1])){let h='';for(let i=0;i+1<v.length;i+=2)h+=`<div class="fx-ba" style="--x:50%">${im(v[i+1][0],'Depois')}<div class="b">${im(v[i][0],'Antes')}</div><span class="l">Antes</span><span class="r">Depois</span><i></i><input type="range" min="0" max="100" value="50" aria-label="Comparar antes e depois"></div>`;return`<p class="fx-tip">Arraste para comparar.</p><div class="fx-bas">${h}</div>`}
  return`<div class="fx-cards cat">${v.map(x=>`<div class="fx-card tl"><div class="m fit">${im(x[0],x[1])}</div><h3>${E(x[1])}</h3></div>`).join('')}</div>`}
 if(k==='gal'){if(v.every(isLogo))return`<div class="fx-logos">${v.map(u=>im(u)).join('')}</div>`;
  return`<div class="fx-gal n${v.length} r${v.length%3}">${v.map(u=>`<a href="${U(u)}" data-lb>${im(u)}</a>`).join('')}</div>`}
 if(k==='yt')return yt(v,b[2]);
 if(k==='a')return`<div class="fx-btns">${btn(b[1],b[2])}</div>`;
 return''}
const cta=()=>`<section class="fx-cta">${flow}<div class="c"><h2>Conte o que a sua máquina precisa fazer</h2><p>Nossa equipe responde com o componente, o reparo ou o projeto certo.</p><div class="fx-btns">${btn('Solicitar orçamento',ORC)}${btn('Chamar no WhatsApp',WA,1)}</div></div></section>`;
const wrap=(h,c)=>`<section class="fx-sec ${c||''}"><div class="c">${h}</div></section>`;
function related(slug,m){const i=m.i.filter(x=>x[1]!==slug&&D.P[x[1]]&&D.P[x[1]].h),k=m.i.findIndex(x=>x[1]===slug),r=[...i.slice(k),...i].slice(0,3);
 return wrap(`<h2>Veja também</h2><div class="fx-rel">${r.map(x=>`<a class="fx-tile tl" ${H('?ver='+x[1])}>${im(D.P[x[1]].h)}<h3>${E(x[0])}</h3></a>`).join('')}</div>`)}
function generic(slug,p,m){let fig=0,n=0,idx=[];
 const body=p.s.map(s=>{const hd=(s.k?`<p class="k">${E(s.k)}</p>`:'')+(s.t?`<h2>${E(s.t)}</h2>`:'')+(s.s?`<p class="fx-sub">${E(s.s)}</p>`:'');
  if(s.t){n++;idx.push([n,s.t])}
  const big=['gal','cat','cards','yt'];let a='',z='',cut=false;s.b.forEach(b=>{if(s.m&&big.includes(b[0]))cut=true;if(cut)z+=block(b);else a+=block(b)});
  let h;if(s.m&&(hd||a)){fig++;const tr=/\.png/.test(s.m[0]);h=`<div class="fx-two${fig%2?'':' rev'}"><div class="fx-fig${tr?' fit':''}">${im(s.m[0],s.t)}</div><div>${hd}${a}</div></div>${z}`}else h=hd+(s.m?`<div class="fx-fig">${im(s.m[0])}</div>`:'')+a+z;
  return`<section class="fx-s rv"${s.t?` id="s${n}"`:''}>${h}</section>`}).join('');
 const cr=m.i.length?[m.n,hub[m.n]]:null,B=(p.c&&p.c.length)?p.c.map((c,i)=>btn(c[0][0]+c[0].slice(1).toLowerCase().replace('whatsapp','WhatsApp'),c[1],i)).join(''):btn('Solicitar orçamento',ORC)+btn('Chamar no WhatsApp',WA,1);
 const side=idx.length>3;
 return hero(p.t,p.l,p.h,B,cr)+`<div class="c fx-doc${side?' side':''}">${side?`<nav class="fx-idx" aria-label="Nesta página"><b>Nesta página</b>${idx.map(i=>`<button type="button" data-go="s${i[0]}">${E(i[1].replace(/[.!]$/,''))}</button>`).join('')}</nav>`:''}<div class="fx-body">${body}</div></div>`+(m.n==='Contato'?'':related(slug,m))+cta()}
const posts=(a)=>a.map(x=>{const d=x.d.split('-');return`<a class="fx-post" ${H(x.l)}>${x.i?`<div class="m">${im(x.i)}</div>`:''}<div><time datetime="${x.d}">${d[2]}/${d[1]}/${d[0]}</time><h3>${E(x.t)}</h3><p>${E(x.e.replace(/ /g,' '))}</p></div></a>`}).join('');
const unid=()=>`<div class="fx-uni">${[['Matriz em Itajaí, SC','Rua Dr. Reinaldo Schmithausen, 2750, Cordeiros, CEP 88311-480','(47) 2103-3400','+554721033400','contato@fluipress.com.br'],['Unidade Curitiba, PR','Rua Itatiaia, 704, Portão, CEP 81070-100','(41) 2106-2200','+554121062200','parana@fluipress.com.br']].map(u=>`<div class="tl"><h3>${u[0]}</h3><p>${u[1]}</p><a href="tel:${u[3]}">${u[2]}</a><a href="mailto:${u[4]}">${u[4]}</a><a class="map" ${H('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Fluipress '+u[1]))}>Ver no mapa</a></div>`).join('')}</div>`;
const M=n=>MENU.find(m=>m.n===n);
const linkcards=a=>`<div class="fx-links">${a.map(x=>`<a class="tl" ${H(x[1])}><span>${E(x[0])}${x[2]?`<small>${E(x[2])}</small>`:''}</span>${AR}</a>`).join('')}</div>`;
const hubPg=(n,lead)=>{const m=M(n);return hero(n,[lead],'',btn('Solicitar orçamento',ORC),null)+m.g.map((g,k)=>wrap(`<h2>${g}</h2><div class="fx-rel">${m.i.filter(i=>i[3]===k).map(x=>`<a class="fx-tile tl" ${H('?ver='+x[1])}>${im(D.P[x[1]].h)}<h3>${E(x[0])}</h3></a>`).join('')}</div>`,'rv')).join('')+cta()};
const emp=D.P.empresa;
const X={
servicos:()=>hubPg('Serviços','Manutenção e conserto de componentes hidráulicos, pneumáticos e eletrônicos, na oficina e em campo.'),
solucoes:()=>hubPg('Soluções','Projeto e fabricação de sistemas para automação industrial, com as marcas que distribuímos.'),
'na-pratica':()=>hero('Na Prática',['Artigos técnicos e projetos desenvolvidos pela equipe da Fluipress.'],'~2026/12/sistemas-de-filtragem-hidraulica-blog.jpg','')+wrap(`<h2>Artigos</h2><div class="fx-posts">${posts(D.posts.filter(p=>p.i))}</div>`)+wrap(`<h2>Projetos entregues</h2><div class="fx-posts sm">${posts(D.posts.filter(p=>!p.i))}</div>`,'tint')+cta(),
empresa:()=>hero(emp.t,emp.l,'~2025/11/LES09858-1024x683.jpg',btn('Ver produtos','/hidraulica')+btn('Falar com a equipe','?ver=contato',1))
 +wrap(`<div class="fx-two rv"><div>${yt(emp.v)}</div><div><h2>Mais de 30 anos em automação industrial</h2><p>Distribuidora Aventics, Bosch Rexroth, ASCO, HydraForce, Gemels, Hengst, Unipulse e Hydrotechnik.</p></div></div>`)
 +`<section class="fx-sec deep"><div class="c fx-hh"><h2>Nossa história</h2><div class="fx-nav"><button type="button" data-h="-1" aria-label="Anterior">${AR}</button><button type="button" data-h="1" aria-label="Próximo">${AR}</button></div></div><ol class="fx-hist" tabindex="0" aria-label="Linha do tempo">${emp.hist.map(h=>`<li><b>${h[0]}</b><div>${h[1].map(t=>`<p>${E(t.replace(/^Inicio/,'Início'))}</p>`).join('')}</div>${h[2]?`<div class="m">${im(h[2])}</div>`:''}</li>`).join('')}</ol></section>`
 +wrap(`<div class="fx-mvv rv"><div><h2>Missão</h2><p>Fornecer soluções e desenvolver aplicações tecnológicas para superar as expectativas dos nossos clientes.</p></div><div><h2>Visão</h2><p>Inspirar conexões de negócios em automação de forma ágil, sustentável e inovadora.</p></div><div><h2>Valores</h2><ul class="fx-ul"><li>Foco no cliente</li><li>Cultura da qualidade</li><li>Foco em resultado</li><li>Comprometimento</li><li>Respeito às pessoas</li></ul></div></div>`)
 +wrap(`<div class="fx-two rv"><div class="fx-fig fit">${im('~2025/02/Mapa-do-Brasil-1024x951.png','Mapa do Brasil com as unidades')}</div><div><h2>Onde estamos</h2>${unid()}</div></div>`,'tint')+cta(),
contato:()=>hero('Fale conosco',['Atendimento de segunda a quinta, das 07h30 às 18h, e às sextas, das 07h30 às 17h.'],'',btn('Enviar mensagem','/contato')+btn('Chamar no WhatsApp',WA,1))+wrap('<h2>Unidades</h2>'+unid())+wrap('<h2>Outros canais</h2>'+linkcards(M('Contato').i.slice(1).map(i=>[i[0],'?ver='+i[1]])),'tint'),
sac:()=>hero('SAC',['Escolha o assunto para abrir o formulário certo.'],'','',['Contato','contato'])+wrap(linkcards([['Garantia','garantia/'],['Distribuição','distribuicao/'],['Serviço sem peça aplicada','servico-sem-peca-aplicada/'],['Serviço com peças aplicadas','servico-com-pecas-aplicadas/'],['Devoluções','devolucoes/'],['Uso e consumo / Ativo imobilizado','uso-e-consumo-ativo-imobilizado/'],['Industrialização / Comercialização','industrializacao-e-comercializacao/'],['Outros','outros/'],['Reclamações, elogios e sugestões','https://app.pipefy.com/public/form/-_0YPrdR']].map(x=>[x[0],/^http/.test(x[1])?x[1]:SITE+x[1]]))),
'trabalhe-conosco':()=>{const u=SITE+'contato/trabalhe-conosco/';return hero('Trabalhe conosco',['Você já pensou em trabalhar em uma empresa de automação industrial conectada à Indústria 4.0?','Estamos sempre em busca de novos talentos que tenham desejo de inovar e crescer junto conosco.'],'~2025/11/LES09851-1024x683.jpg',btn('Enviar currículo',u),['Contato','contato'])+wrap('<h2>Vagas abertas</h2>'+linkcards([['Aprendiz, Controladoria',u,'Itajaí/SC'],['Estágio, Comercial',u,'Presencial, Curitiba/PR'],['Estágio, Controladoria',u,'Presencial, Itajaí/SC'],['Assistente de PCP',u,'Presencial, Itajaí/SC']])+'<p class="fx-note">Envie o currículo para <a href="mailto:rh-adm@fluipress.com.br">rh-adm@fluipress.com.br</a> com o título da vaga no assunto.</p>')},
ouvidoria:()=>hero('Ouvidoria',['Aqui você pode registrar elogios, sugestões ou reclamações de maneira anônima.'],'',btn('Fazer um relato anônimo',SITE+'ouvidoria/'),['Contato','contato'])+wrap('<div class="fx-body"><ul class="fx-ul"><li>Antes de enviar um relato, procure os setores envolvidos, pois a Ouvidoria é um meio de última instância.</li><li>Para se identificar, use o e-mail <a href="mailto:ouvidoria@fluipress.com.br">ouvidoria@fluipress.com.br</a>.</li><li>A opção identificada é voltada para quem se disponibiliza a ser contatado para esclarecer dúvidas sobre o relato.</li><li>Relatos com identificação podem tornar a apuração mais efetiva. Este é um canal seguro e confiável.</li></ul></div>')};
const cli=JSON.parse(fs.readFileSync(__dirname+'/cli.json'));
const areas=[['Hidráulica','/hidraulica','~2025/10/188039-A10_Serie-32_0032_rb2_v2_300_editada-1024x681.jpg'],['Pneumática','/pneumatica','~2024/06/Fuehrungszylinder-23537-ib_cbc781284e.jpg'],['Eletrônica','/eletronica','~2026/10/Banner-Fluipress.png'],['Processo','/processo','~2026/12/Hero-desktop-Emerson-correto.jpg']];
const sv=M('Serviços').i;
const home=`<section class="fx-hero">${flow}<div class="c"><div class="t"><h1>${split('Tecnologia em movimento')}</h1><p>Componentes, reparo e projeto de sistemas hidráulicos, pneumáticos e eletrônicos. Há mais de 30 anos com a indústria brasileira.</p><div class="fx-btns"><button type="button" class="fx-btn" data-go="areas"><span>Ver produtos</span>${AR}</button>${btn('Solicitar orçamento',ORC,1)}</div></div><div class="p" data-obst><img src="${U('~2024/06/Prancheta-6-1-1-1024x844.png')}" alt="Conjuntos motobomba hidráulicos"></div></div></section>
<div data-slot="brands" class="fx-mq" aria-label="Marcas"></div>
<section class="fx-sec" id="areas"><div class="c"><h2 class="rv">Encontre o componente pela área</h2><div class="fx-areas rv">${areas.map((a,i)=>`<div class="a${i?'':' on'}" data-area="${a[1]}">${im(a[2]).replace('loading="lazy" ','')}<div class="x"><h3><a href="${a[1]}">${a[0]}</a></h3><div class="s"></div></div></div>`).join('')}</div></div></section>
<div data-slot="showcase" class="fx-show rv"></div>
<div data-slot="slideshow" class="fx-slide c rv"></div>
<section class="fx-sec deep fx-serv"><div class="c"><h2 class="rv">Seu equipamento volta a trabalhar como novo</h2><div class="g"><ul>${sv.map((s,i)=>`<li class="${i?'':'on'}"><a ${H('?ver='+s[1])}>${im(D.P[s[1]].h,'',' class="th"')}<span>${E(s[0])}</span>${AR}</a></li>`).join('')}</ul><div class="ph" aria-hidden="true">${sv.map((s,i)=>im(D.P[s[1]].h,'',i?'':' class="on"')).join('')}</div></div></div></section>
<section class="fx-grow"><div class="st"><div class="f"><img src="${U('~2025/11/LES09827-1024x683.jpg')}" loading="lazy" alt="Técnico da Fluipress montando um componente hidráulico"></div><div class="c"><h2>Mais de 30 anos em automação industrial</h2><p>Desde 1992 desenvolvendo soluções com produtividade e confiabilidade.</p><div class="fx-btns">${btn('Conheça a empresa','?ver=empresa')}</div></div></div></section>
<section class="fx-sec"><div class="c"><h2 class="rv">Do projeto à máquina funcionando</h2><div class="fx-bento">${[['sistemas-hidraulicos','Sistemas hidráulicos','Projeto e fabricação de unidades e sistemas hidráulicos','~2024/06/Prancheta-6-3-1024x844.png','big cut'],['sistemas-pneumaticos','Sistemas pneumáticos','Projeto e fabricação de sistemas customizados','~2024/06/Fuehrungszylinder-23537-ib_cbc781284e.jpg',''],['hidrogenio','Hidrogênio','Componentes para a infraestrutura de H₂','~2024/03/h2o-stage-16x9_1920x864.jpg',''],['analise-de-oleo','Análise de óleo','Maleta contadora de partículas em campo',D.P['analise-de-oleo'].h,''],['industria-4-0','Indústria 4.0','Smart Systems Fluipress',D.P['industria-4-0'].h,''],['atuador-rotativo','Atuador rotativo','Engenharia sob medida',D.P['atuador-rotativo'].h,'']].map(b=>`<a class="fx-tile tl rv ${b[4]}" ${H('?ver='+b[0])}>${im(b[3])}<h3>${b[1]}<small>${b[2]}</small></h3></a>`).join('')}</div><div class="fx-pills rv">${M('Soluções').i.filter(i=>i[3]===1).map(i=>`<a ${H('?ver='+i[1])}>${E(i[0])}</a>`).join('')}</div></div></section>
<section class="fx-sec tint"><div class="c"><div class="fx-hh"><h2>Na Prática</h2>${btn('Ver todos os artigos','?ver=na-pratica',1)}</div><div class="fx-posts lead rv">${posts(D.posts.slice(0,3))}</div></div></section>
<section class="fx-sec fx-cli"><div class="c"><h2>Clientes</h2></div><div class="fx-mq"><div class="tr">${[0,1].map(k=>`<div${k?' aria-hidden="true"':''}>${cli.map(u=>im(u)).join('')}</div>`).join('')}</div></div></section>
<section class="fx-sec"><div class="c"><h2>Nossas unidades</h2>${unid()}</div></section>${cta()}`;
const P={servicos:X.servicos(),solucoes:X.solucoes()};
for(const m of MENU)for(const i of(m.p?[[m.n,m.p]]:m.i))P[i[1]]=X[i[1]]?X[i[1]]():generic(i[1],D.P[i[1]],m);
const order=['Serviços','Soluções','Empresa','Na Prática','Contato'].map(M);
const nav=order.map(m=>`<li class="fx-i${m.i.length?' s':''}${m.i.length>8?' w':''}"><a href="/?ver=${m.p||hub[m.n]}"><div class="name">${m.n}</div></a>${m.i.length?`<div class="fx-drop">${m.g.map((g,k)=>`<div>${g?`<b>${g}</b>`:''}${m.i.filter(i=>i[3]===k).map(i=>`<a href="/?ver=${i[1]}">${E(i[0])}</a>`).join('')}</div>`).join('')}</div>`:''}</li>`).join('');
const mob='<strong>Institucional</strong>'+order.map(m=>m.i.length?`<details><summary>${m.n}</summary>${m.i.map(i=>`<a href="/?ver=${i[1]}">${E(i[0])}</a>`).join('')}</details>`:`<a href="/?ver=${m.p}">${m.n}</a>`).join('');
fs.writeFileSync(__dirname+'/institucional.json',JSON.stringify({css:fs.readFileSync(__dirname+'/ins.css','utf8'),nav,mob,home,P}));
console.log(Object.keys(P).length,fs.statSync(__dirname+'/institucional.json').size);

/* PROPOSTA INSTITUCIONAL inicio - para desfazer, apague ate "PROPOSTA INSTITUCIONAL fim" */
;(function(){
var SRC='__SRC__',S,box,home,main,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover)').matches,body=document.body,tick=[],T0=document.title,J=fetch(SRC).then(function(r){return r.json()});J.catch(function(){});
function $(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function el(t,c,h){var e=document.createElement(t);e.className=c;e.innerHTML=h||'';return e}
function ver(){return new URLSearchParams(location.search).get('ver')}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
/* linhas de fluxo: escoamento em volta da peca e do mouse */
function flow(cv){
 var x=cv.getContext('2d'),w,h,P=[],on=false,raf=0,mx=-999,my=-999,host=cv.parentNode,ob=host.querySelector('[data-obst]'),o={x:0,y:0,r:0};
 function seed(p,any){p.x=any?Math.random()*w:-10;p.y=Math.random()*h;p.v=.7+Math.random()*1.1;p.a=.12+Math.random()*.5;return p}
 function size(){w=cv.clientWidth;h=cv.clientHeight;if(!w||!h)return;cv.width=w;cv.height=h;var n=Math.round(clamp(w*h/2600,90,420));P=[];while(n--)P.push(seed({},true));
  if(ob){var a=ob.getBoundingClientRect(),b=cv.getBoundingClientRect();o={x:a.left-b.left+a.width/2,y:a.top-b.top+a.height/2,r:Math.min(a.width,a.height)*.42}}else o={x:w*.78,y:h*.5,r:h*.2};x.lineWidth=1.4;if(calm)for(var i=0;i<260;i++)step(true)}
 function push(v,px,py,c,r){var dx=px-c.x,dy=py-c.y,q=dx*dx+dy*dy,R=r*r;if(q<R)q=R;v.x-=R*(dx*dx-dy*dy)/(q*q);v.y-=2*R*dx*dy/(q*q)}
 function step(still){
  if(!still){x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.03)';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'}
  P.forEach(function(p){var v={x:1,y:0};push(v,p.x,p.y,o,o.r);push(v,p.x,p.y,{x:mx,y:my},70);var nx=p.x+v.x*p.v*1.7,ny=p.y+v.y*p.v*1.7;
   x.strokeStyle='rgba('+(p.v>1.4?'111,227,255':'255,255,255')+','+p.a*(still?.3:1)+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(nx,ny);x.stroke();p.x=nx;p.y=ny;if(nx>w+10||ny<-10||ny>h+10||Math.random()<.0008)seed(p,ny<-10||ny>h+10)})}
 function loop(){raf=0;if(!on||!cv.isConnected)return;step();raf=requestAnimationFrame(loop)}
 size();if(calm)return;
 if(window.ResizeObserver){var ro=new ResizeObserver(size);ro.observe(cv);if(ob)ro.observe(ob)}
 new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(loop)}).observe(cv);
 if(fine){host.addEventListener('pointermove',function(e){var b=cv.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;
   if(ob)ob.firstElementChild.style.transform='translate('+(mx/w-.5)*-26+'px,'+(my/h-.5)*-20+'px)'});
  host.addEventListener('pointerleave',function(){mx=my=-999})}
}
/* efeitos ligados ao scroll */
function onScroll(){var H=innerHeight;tick=tick.filter(function(t){return t.e.isConnected});tick.forEach(function(t){var r=t.e.getBoundingClientRect();if(r.bottom>-200&&r.top<H+200)t.f(r,H)})}
var wait=0;function sched(){if(!wait)wait=requestAnimationFrame(function(){wait=0;onScroll()})}
function wire(root){
 $('[data-flow]',root).forEach(flow);
 if(window.IntersectionObserver&&!calm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});$('.rv',root).forEach(function(e){io.observe(e)})}else $('.rv',root).forEach(function(e){e.classList.add('in')});
 if(!calm){$('[data-px]',root).forEach(function(e){tick.push({e:e.parentNode,f:function(r){e.style.transform='translateY('+(-r.top*.12).toFixed(1)+'px)'}})});
  $('.fx-grow',root).forEach(function(e){tick.push({e:e,f:function(r,H){e.style.setProperty('--p',clamp((H*.55-r.top)/(H*1.25),0,1).toFixed(3))}})})}
 var ix=$('.fx-idx button',root);if(ix.length)tick.push({e:ix[0].parentNode.parentNode,f:function(r,H){var c=ix[0];ix.forEach(function(b){var s=document.getElementById(b.dataset.go);if(s&&s.getBoundingClientRect().top<H*.4)c=b});if(!c.classList.contains('on')){ix.forEach(function(b){b.classList.toggle('on',b===c)});var n=c.parentNode;if(n.scrollWidth>n.clientWidth)n.scrollTo({left:c.offsetLeft-20,behavior:'smooth'})}}});
 function pick(l,e){l.forEach(function(x){x.classList.toggle('on',x===e)})}
 var ar=$('.fx-areas .a',root);ar.forEach(function(a){a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')pick(ar,a)});a.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible'))pick(ar,a)});
  a.addEventListener('click',function(e){if(!a.classList.contains('on')){e.preventDefault();e.stopPropagation();pick(ar,a)}},true);
  var src=$('.nav .first-level').filter(function(l){var k=l.querySelector('a');return k&&k.pathname===a.dataset.area})[0];
  if(src){var d=el('div','');$('.second-level>li>a',src).slice(0,6).forEach(function(k){var n=document.createElement('a');n.href=k.href;n.textContent=k.textContent.trim();d.appendChild(n)});a.querySelector('.s').appendChild(d)}});
 var sv=$('.fx-serv li',root),ph=$('.fx-serv .ph img',root);sv.forEach(function(l,i){function go(){if(l.classList.contains('on'))return;var was=sv.findIndex(function(x){return x.classList.contains('on')});ph.forEach(function(p,j){p.classList.toggle('pv',j===was);p.classList.toggle('on',j===i)});pick(sv,l)}l.addEventListener('pointerenter',go);l.addEventListener('focusin',go)});
 if(fine)$('.tl',root).forEach(function(t){t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height;t.style.setProperty('--mx',a*100+'%');t.style.setProperty('--my',b*100+'%');if(!calm&&t.classList.contains('fx-tile'))t.style.transform='perspective(1000px) rotateX('+(.5-b)*5+'deg) rotateY('+(a-.5)*5+'deg)'});t.addEventListener('pointerleave',function(){t.style.transform=''})});
 $('.fx-ba input',root).forEach(function(i){i.addEventListener('input',function(){i.parentNode.style.setProperty('--x',i.value+'%')})});
 $('.fx-hist',root).forEach(function(h){var d=null;h.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')d={x:e.clientX,s:h.scrollLeft}});window.addEventListener('pointermove',function(e){if(d){h.classList.add('drag');h.scrollLeft=d.s-(e.clientX-d.x)}});window.addEventListener('pointerup',function(){d=null;h.classList.remove('drag')});$('[data-h]',root).forEach(function(b){b.onclick=function(){h.scrollBy({left:b.dataset.h*336,behavior:calm?'auto':'smooth'})}})});
 $('[data-orc]',root).forEach(orc);$('[data-car]',root).forEach(car);
 onScroll();
}
/* cabecalho: menu ao lado do logo; nas paginas institucionais, faixa azul-petroleo como no site atual */
function menu(){var D=document.documentElement,h=document.querySelector('.header'),bg=h&&h.querySelector('.bg'),lg=h&&h.querySelector('.block-logo');if(!lg)return;
 D.classList.add('fx-mc');bg.prepend(el('div','fx-top',S.topo));lg.after(el('ul','fx-inst',S.nav));var a=el('div','fx-acts',S.acoes),b=a.firstChild;h.querySelector('.fx-inst').after(a);
 b.onclick=function(){var o=D.classList.toggle('fx-busca'),i=h.querySelector('.search-wrapper input:not([type=hidden])');b.setAttribute('aria-expanded',o);if(o&&i)i.focus()}}
/* contexto: 1 = institucional, 0 = loja */
function ctx(n){var c=document.documentElement.classList;c.toggle('fx-in',!!n);c.remove('fx-busca');$('.fx-inst .pr').forEach(function(l){l.classList.toggle('on',!n)})}
/* banner principal */
function car(r){var s=$('.sl',r),d=$('.dt button',r),i=0,p=calm,hv=false,ps=r.querySelector('[data-p]');
 function go(n){n=(n+s.length)%s.length;if(n===i)return;s.forEach(function(e,k){e.classList.toggle('on',k===n);e.inert=k!==n});d.forEach(function(e,k){e.classList.toggle('on',k===n)});i=n}
 function st(){r.classList.toggle('pa',p||hv);ps.classList.toggle('on',p);ps.setAttribute('aria-label',p?'Continuar':'Pausar')}
 r.addEventListener('animationend',function(e){if(e.animationName==='fx-dot')go(i+1)});
 r.addEventListener('click',function(e){var b=e.target.closest('.ct button');if(!b)return;if('p'in b.dataset){p=!p;st()}else if(b.dataset.c)go(i+ +b.dataset.c);else go(+b.dataset.i)});
 r.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hv=true;st()}});r.addEventListener('pointerleave',function(){hv=false;st()});
 r.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){hv=true;st()}});r.addEventListener('focusout',function(){hv=false;st()});
 var x=null;r.addEventListener('touchstart',function(e){x=e.touches[0].clientX},{passive:true});r.addEventListener('touchend',function(e){if(x!==null){var m=e.changedTouches[0].clientX-x;if(Math.abs(m)>50)go(i+(m<0?1:-1))}x=null},{passive:true});st()}
/* carrinho e conta */
function gavetas(){var c=document.querySelector('#sidecart');
 if(c){var hd=c.querySelector('.header-cart');hd.insertAdjacentHTML('afterbegin','<canvas class="fx-flow" aria-hidden="true"></canvas>');flow(hd.firstChild);
  c.querySelector('.footer-cart').insertAdjacentHTML('beforeend','<a class="fx-pedir" href="/?ver=orcamento&itens=1">Pedir or\u00e7amento destes itens</a>');
  c.querySelector('.content-cart').insertAdjacentHTML('beforeend','<div class="fx-vazio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6"/><circle cx="9" cy="19" r="1.4"/><circle cx="16" cy="19" r="1.4"/></svg><b>Seu carrinho est\u00e1 vazio</b>Comece por uma das \u00e1reas:<nav>'+$('.nav .first-level>a').map(function(a){return'<a href="'+a.href+'">'+a.textContent.trim()+'</a>'}).join('')+'</nav><a class="fx-pedir" href="/?ver=orcamento">Prefiro pedir um or\u00e7amento</a></div>');
  c.addEventListener('click',function(e){if(e.target.closest('.fx-pedir')){var x=c.querySelector('.close-cart');if(x)x.click()}})}
 var d=el('dialog','fx fx-conta',S.conta);body.appendChild(d);flow(d.querySelector('canvas'));
 d.addEventListener('click',function(e){if(e.target===d||e.target.closest('[data-x],a[href^="/?ver="]'))d.close()});
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.account,.account a');if(!a||a.closest('.fx-conta'))return;var k=document.querySelector('[data-logged-user="true"]');if(k&&!k.classList.contains('tray-hide')&&getComputedStyle(k).display!=='none')return;if(/cadastro/.test((e.target.closest('a')||{}).href))return;e.preventDefault();e.stopPropagation();d.showModal()},true)}
/* Na Pratica no rodape */
function rodape(){$('footer a,.footer a').some(function(a){if(!/Sobre a empresa/.test(a.textContent))return false;var l=a.closest('li'),n=l.cloneNode(true),b=n.querySelector('a');b.href='/?ver=na-pratica';b.setAttribute('href','/?ver=na-pratica');b.title=b.textContent='Na Pr\u00e1tica';l.after(n);return true})}
/* cadastro e contato da loja + horario novo */
function lojaForm(){var T={'/cadastro':['Crie sua conta','Leva poucos minutos e vale para pessoa f\u00edsica ou empresa.'],'/contato':['Fale conosco',S.hor+'.']}[location.pathname.replace(/\/$/,'')];
 if(T){body.classList.add('fx-ff');var b=el('div','fx','<section class="fx-ph solo"><canvas class="fx-flow" data-flow aria-hidden="true"></canvas><div class="c"><div class="fx-ph-t"><div class="h1" role="heading" aria-level="1"></div><p></p></div></div></section>');b.querySelector('.h1').textContent=T[0];b.querySelector('p').textContent=T[1];main.prepend(b);wire(b)}
 var w=document.createTreeWalker(body,4),n,l=[];while(n=w.nextNode())if(/07h30/.test(n.data))l.push(n);l.forEach(function(n){if(n.parentNode.closest('p,div,li,span'))n.data=S.hor})}
/* formulario de orcamento (rascunho: nao envia) */
function orc(f){var st=function(n,d){f.style.setProperty('--d',d||1);f.style.setProperty('--p',n/3);$('[data-step]',f).forEach(function(e){e.hidden=+e.dataset.step!==n});er.textContent=''},er=f.querySelector('.fx-err'),q=new URLSearchParams(location.search),it='';
 if(q.get('sobre')){f.mensagem.value=q.get('sobre').slice(0,120)+': ';var r=/reparo/i.test(q.get('sobre'))?1:/campo|filtra|monitor|manuten/i.test(q.get('sobre'))?3:2;f.tipo[r].checked=true}
 if(q.get('itens')&&window.cart&&cart.session)fetch('/web_api/cart/'+cart.session()).then(function(r){return r.json()}).then(function(j){var a=(Array.isArray(j)?j:j.data||[]).map(function(x){return x.Cart.quantity+' x '+(x.Cart.product_name||x.Cart.name||x.Cart.reference)});if(!a.length)return;it=a.join('\n');var b=f.querySelector('.fx-itens');b.innerHTML='<b>Itens do carrinho</b>';a.forEach(function(t){var p=document.createElement('div');p.textContent=t;b.appendChild(p)});b.hidden=false;f.mensagem.required=false}).catch(function(){});
 function ok(n){var bad=$('[data-step="'+n+'"] [required]',f).filter(function(i){var b=!i.checkValidity()||(i.type!=='checkbox'&&!i.value.trim())||(i.name==='whats'&&i.value.replace(/\D/g,'').length<10);i.closest('label').classList.toggle('bad',b);i.setAttribute('aria-invalid',b);return b});if(bad.length){var g=bad[0].name;er.textContent=g==='lgpd'&&bad.length===1?'Aceite a Pol\u00edtica de Privacidade para continuar.':g==='email'&&bad[0].value?'Confira o e-mail, por exemplo nome@empresa.com.br.':g==='whats'&&bad[0].value?'Informe o WhatsApp com DDD.':g==='mensagem'?'Conte em poucas palavras o que voc\u00ea precisa.':'Preencha os campos em vermelho.';bad[0].focus()}else er.textContent='';return!bad.length}
 f.whats.addEventListener('input',function(){var d=f.whats.value.replace(/\D/g,'').slice(0,11);f.whats.value=d.length>6?'('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4):d});
 f.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;if('next'in t.dataset&&ok(1)){st(2);f.nome.focus({preventScroll:true})}if('back'in t.dataset)st(1,-1);if('again'in t.dataset){f.reset();st(1,-1)}});
 f.addEventListener('input',function(e){var l=e.target.closest('.bad');if(l&&e.target.value)l.classList.remove('bad')});
 f.addEventListener('submit',function(e){e.preventDefault();if(f.querySelector('[data-step="1"]').hidden===false){if(ok(1))st(2);return}if(!ok(2))return;f.querySelector('pre').textContent=[f.tipo.value,it,f.mensagem.value,'',f.nome.value+', '+f.empresa.value,f.cidade.value+', '+f.estado.value,f.email.value,f.whats.value].filter(function(x,i){return x||i===3}).join('\n');st(3);f.querySelector('.fx-ok').focus({preventScroll:true})})}
/* abre uma pagina sem recarregar */
function show(k,y){
 var f=function(){var lj=k==='loja',ok=Object.prototype.hasOwnProperty.call(S.P,k||'');box.innerHTML=ok?S.P[k]:'';body.classList.toggle('fx-on',ok);body.classList.toggle('fx-lj',lj);ctx(!lj);if(lj)setTimeout(function(){dispatchEvent(new Event('resize'))},60);
  document.title=ok?box.querySelector('h1').textContent+' | Fluipress Automa\u00e7\u00e3o Industrial':lj?'Loja online | Fluipress Automa\u00e7\u00e3o Industrial':T0;
  $('.fx-inst .fx-i').forEach(function(l){l.classList.toggle('on',lj&&l.classList.contains('pr')||ok&&!!l.querySelector('a[href="/?ver='+k+'"]'))});
  document.documentElement.style.scrollBehavior='auto';scrollTo(0,y||0);document.documentElement.style.scrollBehavior='';if(ok)wire(box);else onScroll()};
 if(y!==null&&document.startViewTransition&&!calm)(function(v){[v.ready,v.finished].forEach(function(q){q.catch(function(){})})})(document.startViewTransition(f));else f();
}
function lightbox(a){var L=$('[data-lb]',a.parentNode),i=L.indexOf(a),d=el('dialog','fx-lb','<img alt=""><button class="x" aria-label="Fechar">&times;</button>'+(L.length>1?'<button class="a" aria-label="Anterior">&lsaquo;</button><button class="n" aria-label="Pr&oacute;xima">&rsaquo;</button>':''));
 function set(n){i=(n+L.length)%L.length;var m=d.querySelector('img'),c=m.cloneNode();c.src=L[i].href;m.replaceWith(c)}
 d.addEventListener('click',function(e){var c=e.target.className;if(c==='a')set(i-1);else if(c==='n')set(i+1);else if(e.target.tagName!=='IMG')d.close()});
 d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')set(i-1);if(e.key==='ArrowRight')set(i+1)});d.addEventListener('close',function(){d.remove()});body.appendChild(d);set(i);d.showModal()}
function init(){
 main=document.querySelector('.site-main');var root=location.pathname==='/',ul=document.querySelector('.nav .list'),mob=document.querySelector('.nav-mobile-wrapper');
 if(!main||window.__fx)return;window.__fx=1;
 if(root)main.style.visibility='hidden';
 J.then(function(s){
  S=s;var st=document.createElement('style');st.textContent=s.css;document.head.appendChild(st);if(!calm)document.documentElement.classList.add('fx-js');
  menu();ctx(root);gavetas();lojaForm();rodape();if(mob)mob.appendChild(el('div','fx-mob',s.mob));
  $('a.logo').forEach(function(a){a.href='/?ver=inicio'});
  if(!root)return;
  home=el('div','fx fx-home',s.home);box=el('div','fx fx-page');
  var br=main.querySelector('.section-brands'),sl=home.querySelector('[data-slot=brands]');
  if(br){var g='';$('img',br).forEach(function(i){var a=i.closest('a'),m='<img alt="'+(i.alt||'').replace(/"/g,'')+'" src="'+(i.dataset.src||i.src)+'">';g+=a?'<a href="'+a.href+'">'+m+'</a>':m});g=g+g;sl.innerHTML='<div class="tr"><div>'+g+'</div><div aria-hidden="true">'+g+'</div></div>'}
  body.classList.add('fx-rt');
  main.prepend(home);main.appendChild(box);
  addEventListener('scroll',sched,{passive:true});addEventListener('resize',sched);wire(home);show(ver(),null);
  history.scrollRestoration='manual';addEventListener('popstate',function(e){show(ver(),e.state&&e.state.y)});
 }).catch(function(e){console.error(e)}).then(function(){main.style.visibility='';document.documentElement.classList.add('fx-ok');if(!home)main.style.animationDelay='0s';sched()});
 document.addEventListener('click',function(e){
  var t=e.target.closest?e.target:null,b;if(!t)return;
  if(b=t.closest('[data-yt]')){b.replaceWith(el('div',b.className,'<iframe allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="V\u00eddeo" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.yt)+'?autoplay=1"></iframe>'));return}
  if(b=t.closest('[data-go]')){var g=document.getElementById(b.dataset.go);if(g)scrollTo({top:g.getBoundingClientRect().top+scrollY-(innerWidth>1000?90:70),behavior:calm?'auto':'smooth'});return}
  if(b=t.closest('.fx [data-lb]')){e.preventDefault();lightbox(b);return}
  b=t.closest('a[href^="/?ver="]');
  if(b&&S&&box&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();var on=document.querySelector('.fx-inst a:focus');if(on)on.blur();
   if(b.closest('.fx-mob')){var x=document.querySelector('.overlay-shadow,.overlay');if(x)x.click()}
   history.replaceState({y:scrollY},'');history.pushState({},'',b.getAttribute('href'));show(ver(),0)}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* PROPOSTA INSTITUCIONAL fim */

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
 onScroll();
}
/* abre uma pagina sem recarregar */
function show(k,y){
 var f=function(){var ok=Object.prototype.hasOwnProperty.call(S.P,k||'');box.innerHTML=ok?S.P[k]:'';body.classList.toggle('fx-on',ok);
  document.title=ok?box.querySelector('h1').textContent+' | Fluipress Automa\u00e7\u00e3o Industrial':T0;
  $('.fx-i').forEach(function(l){l.classList.toggle('on',ok&&!!l.querySelector('a[href="/?ver='+k+'"]'))});
  document.documentElement.style.scrollBehavior='auto';scrollTo(0,y||0);document.documentElement.style.scrollBehavior='';if(ok)wire(box);else onScroll()};
 if(y!==null&&document.startViewTransition&&!calm)(function(v){[v.ready,v.finished].forEach(function(q){q.catch(function(){})})})(document.startViewTransition(f));else f();
}
function lightbox(a){var L=$('[data-lb]',a.parentNode),i=L.indexOf(a),d=el('dialog','fx-lb','<img alt=""><button class="x" aria-label="Fechar">&times;</button>'+(L.length>1?'<button class="a" aria-label="Anterior">&lsaquo;</button><button class="n" aria-label="Pr&oacute;xima">&rsaquo;</button>':''));
 function set(n){i=(n+L.length)%L.length;var m=d.querySelector('img'),c=m.cloneNode();c.src=L[i].href;m.replaceWith(c)}
 d.addEventListener('click',function(e){var c=e.target.className;if(c==='a')set(i-1);else if(c==='n')set(i+1);else if(e.target.tagName!=='IMG')d.close()});
 d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')set(i-1);if(e.key==='ArrowRight')set(i+1)});d.addEventListener('close',function(){d.remove()});body.appendChild(d);set(i);d.showModal()}
function init(){
 main=document.querySelector('.site-main');var root=location.pathname==='/',ul=document.querySelector('.nav .list'),mob=document.querySelector('.nav-mobile-wrapper');
 if(!main||document.querySelector('.fx-i'))return;
 if(root)main.style.visibility='hidden';
 J.then(function(s){
  S=s;var st=document.createElement('style');st.textContent=s.css;document.head.appendChild(st);if(!calm)document.documentElement.classList.add('fx-js');
  if(ul)ul.insertAdjacentHTML('beforeend',s.nav);if(mob)mob.appendChild(el('div','fx-mob',s.mob));
  $('a.logo').forEach(function(a){a.href='/?ver=inicio'});
  if(!root)return;
  home=el('div','fx fx-home',s.home);box=el('div','fx fx-page');
  var br=main.querySelector('.section-brands'),sl=home.querySelector('[data-slot=brands]');
  if(br){var g='';$('img',br).forEach(function(i){var a=i.closest('a'),m='<img alt="'+(i.alt||'').replace(/"/g,'')+'" src="'+(i.dataset.src||i.src)+'">';g+=a?'<a href="'+a.href+'">'+m+'</a>':m});g=g+g;sl.innerHTML='<div class="tr"><div>'+g+'</div><div aria-hidden="true">'+g+'</div></div>'}
  ['showcase','slideshow'].forEach(function(n){var e=main.querySelector('.section-'+n);if(e)home.querySelector('[data-slot='+n+']').appendChild(e)});
  main.prepend(home);main.appendChild(box);
  addEventListener('scroll',sched,{passive:true});addEventListener('resize',sched);wire(home);show(ver(),null);
  history.scrollRestoration='manual';addEventListener('popstate',function(e){show(ver(),e.state&&e.state.y)});
 }).catch(function(e){console.error(e)}).then(function(){main.style.visibility='';if(!home)main.style.animationDelay='0s';sched()});
 document.addEventListener('click',function(e){
  var t=e.target.closest?e.target:null,b;if(!t)return;
  if(b=t.closest('[data-yt]')){b.replaceWith(el('div',b.className,'<iframe allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="V\u00eddeo" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.yt)+'?autoplay=1"></iframe>'));return}
  if(b=t.closest('[data-go]')){var g=document.getElementById(b.dataset.go);if(g)scrollTo({top:g.getBoundingClientRect().top+scrollY-(innerWidth>1000?90:70),behavior:calm?'auto':'smooth'});return}
  if(b=t.closest('.fx [data-lb]')){e.preventDefault();lightbox(b);return}
  b=t.closest('a[href^="/?ver="]');
  if(b&&S&&box&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();var on=document.querySelector('.fx-i:focus-within a:focus');if(on)on.blur();
   if(b.closest('.fx-mob')){var x=document.querySelector('.overlay-shadow,.overlay');if(x)x.click()}
   history.replaceState({y:scrollY},'');history.pushState({},'',b.getAttribute('href'));show(ver(),0)}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* PROPOSTA INSTITUCIONAL fim */

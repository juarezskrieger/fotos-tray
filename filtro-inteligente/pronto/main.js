"use strict";var ThemeModule=(()=>{var ze=Object.create;var Ce=Object.defineProperty;var $e=Object.getOwnPropertyDescriptor;var Fe=Object.getOwnPropertyNames;var je=Object.getPrototypeOf,Ge=Object.prototype.hasOwnProperty;var Ue=(r,o)=>()=>(o||r((o={exports:{}}).exports,o),o.exports);var We=(r,o,i,s)=>{if(o&&typeof o=="object"||typeof o=="function")for(let g of Fe(o))!Ge.call(r,g)&&g!==i&&Ce(r,g,{get:()=>o[g],enumerable:!(s=$e(o,g))||s.enumerable});return r};var Ke=(r,o,i)=>(i=r!=null?ze(je(r)):{},We(o||!r||!r.__esModule?Ce(i,"default",{value:r,enumerable:!0}):i,r));var ke=Ue((ee,te)=>{(function(r,o){typeof ee=="object"&&typeof te<"u"?te.exports=o():typeof define=="function"&&define.amd?define(o):(r=typeof globalThis<"u"?globalThis:r||self).LazyLoad=o()})(ee,function(){"use strict";let r=typeof window<"u",o=r&&!("onscroll"in window)||typeof navigator<"u"&&/(gle|ing|ro)bot|crawl|spider/i.test(navigator.userAgent),i=r&&window.devicePixelRatio>1,s={elements_selector:".lazy",container:o||r?document:null,threshold:300,thresholds:null,data_src:"src",data_srcset:"srcset",data_sizes:"sizes",data_bg:"bg",data_bg_hidpi:"bg-hidpi",data_bg_multi:"bg-multi",data_bg_multi_hidpi:"bg-multi-hidpi",data_bg_set:"bg-set",data_poster:"poster",class_applied:"applied",class_loading:"loading",class_loaded:"loaded",class_error:"error",class_entered:"entered",class_exited:"exited",unobserve_completed:!0,unobserve_entered:!1,cancel_on_exit:!0,callback_enter:null,callback_exit:null,callback_applied:null,callback_loading:null,callback_loaded:null,callback_error:null,callback_finish:null,callback_cancel:null,use_native:!1,restore_on_error:!1},g=e=>Object.assign({},s,e),f=function(e,t){let n,a="LazyLoad::Initialized",c=new e(t);try{n=new CustomEvent(a,{detail:{instance:c}})}catch{n=document.createEvent("CustomEvent"),n.initCustomEvent(a,!1,!1,{instance:c})}window.dispatchEvent(n)},d="src",h="srcset",k="sizes",q="poster",T="llOriginalAttrs",re="data",F="loading",oe="loaded",ae="applied",j="error",ie="native",se="data-",le="ll-status",y=(e,t)=>e.getAttribute(se+t),N=e=>y(e,le),M=(e,t)=>((n,a,c)=>{let m=se+a;c!==null?n.setAttribute(m,c):n.removeAttribute(m)})(e,le,t),V=e=>M(e,null),G=e=>N(e)===null,U=e=>N(e)===ie,Ne=[F,oe,ae,j],I=(e,t,n,a)=>{e&&typeof e=="function"&&(a===void 0?n===void 0?e(t):e(t,n):e(t,n,a))},C=(e,t)=>{r&&t!==""&&e.classList.add(t)},L=(e,t)=>{r&&t!==""&&e.classList.remove(t)},ce=e=>e.llTempImage,B=(e,t)=>{if(!t)return;let n=t._observer;n&&n.unobserve(e)},W=(e,t)=>{e&&(e.loadingCount+=t)},de=(e,t)=>{e&&(e.toLoadCount=t)},me=e=>{let t=[];for(let n,a=0;n=e.children[a];a+=1)n.tagName==="SOURCE"&&t.push(n);return t},K=(e,t)=>{let n=e.parentNode;n&&n.tagName==="PICTURE"&&me(n).forEach(t)},ue=(e,t)=>{me(e).forEach(t)},D=[d],ge=[d,q],R=[d,h,k],pe=[re],z=e=>!!e[T],he=e=>e[T],be=e=>delete e[T],x=(e,t)=>{if(z(e))return;let n={};t.forEach(a=>{n[a]=e.getAttribute(a)}),e[T]=n},S=(e,t)=>{if(!z(e))return;let n=he(e);t.forEach(a=>{((c,m,l)=>{l?c.setAttribute(m,l):c.removeAttribute(m)})(e,a,n[a])})},fe=(e,t,n)=>{C(e,t.class_applied),M(e,ae),n&&(t.unobserve_completed&&B(e,t),I(t.callback_applied,e,n))},Ee=(e,t,n)=>{C(e,t.class_loading),M(e,F),n&&(W(n,1),I(t.callback_loading,e,n))},w=(e,t,n)=>{n&&e.setAttribute(t,n)},ve=(e,t)=>{w(e,k,y(e,t.data_sizes)),w(e,h,y(e,t.data_srcset)),w(e,d,y(e,t.data_src))},ye={IMG:(e,t)=>{K(e,n=>{x(n,R),ve(n,t)}),x(e,R),ve(e,t)},IFRAME:(e,t)=>{x(e,D),w(e,d,y(e,t.data_src))},VIDEO:(e,t)=>{ue(e,n=>{x(n,D),w(n,d,y(n,t.data_src))}),x(e,ge),w(e,q,y(e,t.data_poster)),w(e,d,y(e,t.data_src)),e.load()},OBJECT:(e,t)=>{x(e,pe),w(e,re,y(e,t.data_src))}},Re=["IMG","IFRAME","VIDEO","OBJECT"],_e=(e,t)=>{!t||(n=>n.loadingCount>0)(t)||(n=>n.toLoadCount>0)(t)||I(e.callback_finish,t)},Le=(e,t,n)=>{e.addEventListener(t,n),e.llEvLisnrs[t]=n},Oe=(e,t,n)=>{e.removeEventListener(t,n)},J=e=>!!e.llEvLisnrs,Q=e=>{if(!J(e))return;let t=e.llEvLisnrs;for(let n in t){let a=t[n];Oe(e,n,a)}delete e.llEvLisnrs},Te=(e,t,n)=>{(a=>{delete a.llTempImage})(e),W(n,-1),(a=>{a&&(a.toLoadCount-=1)})(n),L(e,t.class_loading),t.unobserve_completed&&B(e,n)},X=(e,t,n)=>{let a=ce(e)||e;J(a)||((c,m,l)=>{J(c)||(c.llEvLisnrs={});let u=c.tagName==="VIDEO"?"loadeddata":"load";Le(c,u,m),Le(c,"error",l)})(a,c=>{((m,l,u,p)=>{let b=U(l);Te(l,u,p),C(l,u.class_loaded),M(l,oe),I(u.callback_loaded,l,p),b||_e(u,p)})(0,e,t,n),Q(a)},c=>{((m,l,u,p)=>{let b=U(l);Te(l,u,p),C(l,u.class_error),M(l,j),I(u.callback_error,l,p),u.restore_on_error&&S(l,R),b||_e(u,p)})(0,e,t,n),Q(a)})},Y=(e,t,n)=>{(a=>Re.indexOf(a.tagName)>-1)(e)?((a,c,m)=>{X(a,c,m),((l,u,p)=>{let b=ye[l.tagName];b&&(b(l,u),Ee(l,u,p))})(a,c,m)})(e,t,n):((a,c,m)=>{(l=>{l.llTempImage=document.createElement("IMG")})(a),X(a,c,m),(l=>{z(l)||(l[T]={backgroundImage:l.style.backgroundImage})})(a),((l,u,p)=>{let b=y(l,u.data_bg),E=y(l,u.data_bg_hidpi),v=i&&E?E:b;v&&(l.style.backgroundImage=`url("${v}")`,ce(l).setAttribute(d,v),Ee(l,u,p))})(a,c,m),((l,u,p)=>{let b=y(l,u.data_bg_multi),E=y(l,u.data_bg_multi_hidpi),v=i&&E?E:b;v&&(l.style.backgroundImage=v,fe(l,u,p))})(a,c,m),((l,u,p)=>{let b=y(l,u.data_bg_set);if(!b)return;let E=b.split("|").map(v=>`image-set(${v})`);l.style.backgroundImage=E.join(),fe(l,u,p)})(a,c,m)})(e,t,n)},Ie=e=>{e.removeAttribute(d),e.removeAttribute(h),e.removeAttribute(k)},we=e=>{K(e,t=>{S(t,R)}),S(e,R)},Pe={IMG:we,IFRAME:e=>{S(e,D)},VIDEO:e=>{ue(e,t=>{S(t,D)}),S(e,ge),e.load()},OBJECT:e=>{S(e,pe)}},qe=(e,t)=>{(n=>{let a=Pe[n.tagName];a?a(n):(c=>{if(!z(c))return;let m=he(c);c.style.backgroundImage=m.backgroundImage})(n)})(e),((n,a)=>{G(n)||U(n)||(L(n,a.class_entered),L(n,a.class_exited),L(n,a.class_applied),L(n,a.class_loading),L(n,a.class_loaded),L(n,a.class_error))})(e,t),V(e),be(e)},Ve=["IMG","IFRAME","VIDEO"],Me=e=>e.use_native&&"loading"in HTMLImageElement.prototype,Be=(e,t,n)=>{e.forEach(a=>(c=>c.isIntersecting||c.intersectionRatio>0)(a)?((c,m,l,u)=>{let p=(b=>Ne.indexOf(N(b))>=0)(c);M(c,"entered"),C(c,l.class_entered),L(c,l.class_exited),((b,E,v)=>{E.unobserve_entered&&B(b,v)})(c,l,u),I(l.callback_enter,c,m,u),p||Y(c,l,u)})(a.target,a,t,n):((c,m,l,u)=>{G(c)||(C(c,l.class_exited),((p,b,E,v)=>{E.cancel_on_exit&&(H=>N(H)===F)(p)&&p.tagName==="IMG"&&(Q(p),(H=>{K(H,Z=>{Ie(Z)}),Ie(H)})(p),we(p),L(p,E.class_loading),W(v,-1),V(p),I(E.callback_cancel,p,b,v))})(c,m,l,u),I(l.callback_exit,c,m,u))})(a.target,a,t,n))},Se=e=>Array.prototype.slice.call(e),$=e=>e.container.querySelectorAll(e.elements_selector),De=e=>(t=>N(t)===j)(e),He=(e,t)=>(n=>Se(n).filter(G))(e||$(t)),O=function(e,t){let n=g(e);this._settings=n,this.loadingCount=0,((a,c)=>{Me(a)||(c._observer=new IntersectionObserver(m=>{Be(m,a,c)},(m=>({root:m.container===document?null:m.container,rootMargin:m.thresholds||m.threshold+"px"}))(a)))})(n,this),((a,c)=>{r&&(c._onlineHandler=()=>{((m,l)=>{var u;(u=$(m),Se(u).filter(De)).forEach(p=>{L(p,m.class_error),V(p)}),l.update()})(a,c)},window.addEventListener("online",c._onlineHandler))})(n,this),this.update(t)};return O.prototype={update:function(e){let t=this._settings,n=He(e,t);var a,c;de(this,n.length),o?this.loadAll(n):Me(t)?((m,l,u)=>{m.forEach(p=>{Ve.indexOf(p.tagName)!==-1&&((b,E,v)=>{b.setAttribute("loading","lazy"),X(b,E,v),((H,Z)=>{let Ae=ye[H.tagName];Ae&&Ae(H,Z)})(b,E),M(b,ie)})(p,l,u)}),de(u,0)})(n,t,this):(c=n,(m=>{m.disconnect()})(a=this._observer),((m,l)=>{l.forEach(u=>{m.observe(u)})})(a,c))},destroy:function(){this._observer&&this._observer.disconnect(),r&&window.removeEventListener("online",this._onlineHandler),$(this._settings).forEach(e=>{be(e)}),delete this._observer,delete this._settings,delete this._onlineHandler,delete this.loadingCount,delete this.toLoadCount},loadAll:function(e){let t=this._settings;He(e,t).forEach(n=>{B(n,this),Y(n,t,this)})},restoreAll:function(){let e=this._settings;$(e).forEach(t=>{qe(t,e)})}},O.load=(e,t)=>{let n=g(t);Y(e,n)},O.resetStatus=e=>{V(e)},r&&((e,t)=>{if(t)if(t.length)for(let n,a=0;n=t[a];a+=1)f(e,n);else f(e,t)})(O,window.lazyLoadOptions),O})});var P={BREAKPOINTS:{MOBILE:768,TABLET:1024,DESKTOP:1200},SCROLL_THRESHOLDS:{HEADER_HIDE:32,HEADER_FIXED:152},ANIMATION_DURATION:{FAST:200,NORMAL:400,SLOW:600}};function Je(){return{width:window.innerWidth,isDesktop:window.innerWidth>768,isMobile:window.innerWidth<=767}}function xe(r,o,i){let s=document.querySelector(r);if(!s)return;let{isDesktop:g}=Je();g?Object.entries(o).forEach(([f,d])=>{s.setAttribute(f,d)}):Object.entries(i).forEach(([f,d])=>{s.setAttribute(f,d)})}function A(r){return document.querySelector(r)}var ne=Ke(ke());function Qe(r,o){let i={};Array.from(r.attributes).forEach(g=>{i[g.nodeName]=g.nodeValue});let s=document.createElement(o);return Object.entries(i).forEach(([g,f])=>{f!==null&&s.setAttribute(g,f)}),s.innerHTML=r.innerHTML,r.parentNode?.replaceChild(s,r),s}typeof Number<"u"&&Number.prototype&&(Number.prototype.formatMoney=function(r=2,o=".",i=",",s=!1){let g=/{{\s*(\w+)\s*}}/,f="R$ {{amount}}",h=this.toFixed(r).split("."),k=h[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g,`$1${i}`),q=h[1]?o+h[1]:"",T=k+q;return s?f.replace(g,T):T});var _={settings:{lastScrollPosition:0,storeId:0,productVariantsQuantities:null,productThumbs:null,productGallery:null,lazyLoadInstance:null},recoveryStoreId(){let r=document.querySelector("html");r?.dataset.store&&(this.settings.storeId=r.dataset.store)},resets(){let r=document.querySelector(".logotray-message a");if(r){r.setAttribute("rel","noopener");let d=r.getAttribute("href");d&&r.setAttribute("href",d.replace("http","https"))}document.querySelectorAll('[role="dialog"] .modal-title').forEach(d=>{d.removeAttribute("id")}),document.querySelectorAll('.page-search #Vitrine input[type="image"]').forEach(d=>{let h=document.createElement("button");h.type="submit",h.className="botao-commerce",h.textContent="BUSCAR",d.parentNode?.insertBefore(h,d.nextSibling),d.remove()}),document.querySelectorAll(".advancedSearchFormBTimg").forEach(d=>{d.classList.add("botao-commerce")}),document.querySelectorAll('.page-central_senha input[type="image"]').forEach(d=>{let h=document.createElement("button");h.type="submit",h.className="botao-commerce",h.textContent="CONTINUAR",d.parentNode?.insertBefore(h,d.nextSibling),d.remove()});let s=document.querySelector(".caixa-cadastro #email_cadastro");s&&s.setAttribute("placeholder","Seu e-mail"),document.querySelectorAll('#imagem[src*="filtrar.gif"]').forEach(d=>{let h=document.createElement("button");h.type="submit",h.className="botao-commerce",h.textContent="Filtrar",d.parentNode?.insertBefore(h,d.nextSibling),d.remove()}),document.querySelectorAll('input[src*="gerarordem.png"]').forEach(d=>{let h=document.createElement("button");h.type="submit",h.className="botao-commerce",h.textContent="Gerar ordem de devolu\xE7\xE3o",d.parentNode?.insertBefore(h,d.nextSibling),d.remove()}),A(".open-search .button-search .icon-search")?.addEventListener("click",d=>{d.preventDefault(),A(".header-search-wrapper")?.classList.toggle("active")})},initLazyload(r=".lazyload"){try{typeof ne.default<"u"&&(this.settings.lazyLoadInstance=new ne.default({elements_selector:r,threshold:0}),setTimeout(()=>{this.settings.lazyLoadInstance&&this.settings.lazyLoadInstance.update()},100))}catch(o){console.warn("LazyLoad n\xE3o p\xF4de ser inicializado:",o)}},updateLazyload(){try{this.settings.lazyLoadInstance&&this.settings.lazyLoadInstance.update()}catch(r){console.warn("LazyLoad n\xE3o p\xF4de ser atualizado:",r)}},getLoader(r=null){return`
      <div class="loader show">
        <div class="spinner">
          <div class="double-bounce-one"></div>
          <div class="double-bounce-two"></div>
        </div>
        ${r?`<div class="message">${r}</div>`:""}
      </div>`},scrollToElement(r,o=0){if(r&&r!=="#"){let i=document.querySelector(r);if(i){let s=i.offsetTop-o;window.scrollTo({top:Math.round(s),behavior:"smooth"})}}},overlay(){document.querySelectorAll('[data-toggle="overlay-shadow"]').forEach(o=>{o.addEventListener("click",function(){let i=document.querySelector(this.dataset.target||"");i&&(i.classList.add("show"),i.setAttribute("data-overlay-shadow-target",""));let s=document.querySelector(".overlay-shadow");s&&s.classList.add("show"),document.body.classList.add("overflowed")})});let r=document.querySelector(".overlay-shadow");r&&r.addEventListener("click",function(){document.querySelectorAll("[data-overlay-shadow-target]").forEach(o=>{o.classList.remove("show"),o.removeAttribute("data-overlay-shadow-target")}),this.classList.remove("show"),document.body.classList.remove("overflowed")}),document.querySelectorAll(".close-overlay").forEach(o=>{o.addEventListener("click",function(){let i=document.querySelector(".overlay-shadow");if(i){let s=new Event("click",{bubbles:!0});i.dispatchEvent(s)}})})},toggleModalTheme(){document.body.addEventListener("click",function(r){let o=r.target.closest('[data-toggle="modal-theme"]');if(o){let i=document.querySelector(o.dataset.target||"");i&&i.classList.add("show")}}),document.querySelectorAll(".modal-theme:not(.no-action) .modal-shadow, .modal-theme:not(.no-action) .close-icon").forEach(r=>{r.addEventListener("click",function(){document.querySelectorAll(".modal-theme").forEach(o=>{o.classList.remove("show")})})})},processRteElements(){document.querySelectorAll(`
      .col-panel .tablePage,
      .page-extra .page-content table,
      .page-extras .page-content table,
      .board_htm table,
      .rte table,
      .page-noticia table
    `).forEach(i=>{let s=document.createElement("div");s.className="table-overflow",i.parentNode?.insertBefore(s,i),s.appendChild(i)}),document.querySelectorAll(`
      .page-noticia iframe[src*="youtube.com/embed"],
      .page-noticia iframe[src*="player.vimeo"],
      .board_htm iframe[src*="youtube.com/embed"],
      .board_htm iframe[src*="player.vimeo"],
      .rte iframe[src*="youtube.com/embed"],
      .rte iframe[src*="player.vimeo"]
    `).forEach(i=>{let s=document.createElement("div");s.className="rte-video-wrapper",i.parentNode?.insertBefore(s,i),s.appendChild(i)})},loadThemeVersion(){let r=this.getCookie("theme-version"),i=document.querySelector(".local-path")?.getAttribute("data-path")||void 0;if(r){document.documentElement.setAttribute("data-theme-version",r);return}i&&fetch(`${i}js/version.json?t=${Date.now()}`).then(s=>s.json()).then(s=>{this.setCookie("theme-version",s.version,7),document.documentElement.setAttribute("data-theme-version",s.version)}).catch(s=>console.error("Erro ao carregar vers\xE3o do tema:",s))},setCookie(r,o,i){let s=new Date;s.setTime(s.getTime()+i*24*60*60*1e3),document.cookie=`${r}=${o};expires=${s.toUTCString()};path=/`},getCookie(r){let o=`${r}=`,i=document.cookie.split(";");for(let s=0;s<i.length;s++){let g=i[s];for(;g.charAt(0)===" ";)g=g.substring(1,g.length);if(g.indexOf(o)===0)return g.substring(o.length,g.length)}return null},setCorrectHeaderDesk(){let r=P.SCROLL_THRESHOLDS.HEADER_FIXED,o=A(".header"),i=A(".top-bar"),s=window.pageYOffset;o&&(s>r?(o.classList.add("fixed"),i?.classList.add("hide-top-bar")):(o.classList.remove("fixed"),i?.classList.remove("hide-top-bar"))),this.settings.lastScrollPosition=s},setCorrectHeaderMobile(){let r=document.querySelector(".header"),o=document.querySelector(".header-mobile"),i=r?r.offsetHeight+20:0,s=window.pageYOffset-20;r&&o&&(s>i?(o.classList.add("show"),r.classList.remove("not-visible")):(o.classList.remove("show"),r.classList.remove("not-visible")))},scrollHeader(){window.innerWidth>=P.BREAKPOINTS.MOBILE?this.setCorrectHeaderDesk():this.setCorrectHeaderMobile(),window.addEventListener("scroll",()=>{window.innerWidth>=P.BREAKPOINTS.MOBILE?this.setCorrectHeaderDesk():this.setCorrectHeaderMobile()})},fixSubcategoriesHeight(){let r=document.querySelector(".header"),o=window.innerHeight,i=30,s=r?r.offsetHeight:0;document.querySelectorAll(".nav .list > .first-level.sub .second-level").forEach(g=>{g.style.maxHeight=`${o-s-i}px`})},mainMenu(){this.fixSubcategoriesHeight(),window.addEventListener("resize",()=>{this.fixSubcategoriesHeight()})},mainMenuMobile(){document.querySelectorAll(".nav-mobile .first-level > .sub > a").forEach(r=>{r.addEventListener("click",function(o){let i=this.parentElement;if(i){i.classList.toggle("show");let s=i.querySelector(".sub");s&&(i.classList.contains("show")?s.style.display="block":s.style.display="none")}o.preventDefault()})})},gifts(){let r=document.getElementById("form_presentes");r&&r.querySelectorAll('input[type="image"]').forEach(i=>{let s=i.previousElementSibling;s&&(s.innerHTML='<div class="botao-commerce">Continuar Comprando</div>');let g=document.createElement("div");g.className="relative-button",i.parentNode?.insertBefore(g,i);let f=document.createElement("button");f.className="botao-commerce",f.textContent="Avan\xE7ar",g.appendChild(f),i.remove()})},initHeaderMenu(){xe(".header .header-menu",{"data-toggle":"","data-target":"#nav"},{"data-toggle":"overlay-shadow","data-target":"#menu-mobile"});let r=document.querySelector(".header .nav"),o=document.querySelector(".header .header-menu");r&&o&&o.getAttribute("data-target")==="#nav"&&o.addEventListener("click",()=>{o.classList.toggle("show-menu"),r.classList.toggle("show-nav")})},breadcrumbs(){if(!A(".breadcrumbs")){let o,i="",s=document.title.split(" - ")[0];document.documentElement.classList.contains("page-noticia")?o=[{text:"Home",link:"/"},{text:"Not&iacute;cias",link:"/noticias"},{text:s}]:o=[{text:"Home",link:"/"},{text:s}],o.forEach((f,d)=>{f.link?i+=`
                <li class="breadcrumb-item flex align-center" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                    <a itemprop="item" class="t-color" href="${f.link}">
                        <span itemprop="name">${f.text}</span>
                    </a>
                    <meta itemprop="position" content="${d+1}" />
                </li>
            `:i+=`
                <li class="breadcrumb-item flex align-center" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                    <span itemprop="name">${f.text}</span>
                    <meta itemprop="position" content="${d+1}" />
                </li>
            `});let g=A(".page-content > .container");if(g){let f=`
          <ol class="breadcrumb inject-breadcrumb flex f-wrap" itemscope itemtype="https://schema.org/BreadcrumbList">
              ${i}
          </ol>
        `;g.insertAdjacentHTML("afterbegin",f)}}},updateCartTotal(){let r=document.querySelector('[data-cart="amount"]'),o=document.querySelectorAll(".cart-preview-item");r&&(r.textContent=o.length.toString())}};typeof window<"u"&&(window.THEME_CONSTANTS=P,window.mainChangeElementType=Qe,window.theme=_);typeof document<"u"&&document.addEventListener("DOMContentLoaded",function(){_.resets(),_.recoveryStoreId(),_.scrollHeader(),_.breadcrumbs(),setTimeout(function(){_.processRteElements(),_.loadThemeVersion(),_.initLazyload(),_.initHeaderMenu(),_.mainMenu(),_.mainMenuMobile(),_.toggleModalTheme(),_.overlay()},20),document.documentElement.classList.contains("page-finalizar_presentes")&&_.gifts()});})();

/* SUPER-MENU FLUIPRESS inicio - para desfazer, apague ate "SUPER-MENU FLUIPRESS fim" */
;(function(){
function init(){
  document.querySelectorAll('.nav-mobile .second-level > li.sub').forEach(function(li){
    var a=li.querySelector(':scope > a'),ul=li.querySelector(':scope > .third-level');
    if(!a||!ul||li.classList.contains('fp-acc'))return;
    var item=document.createElement('li'),all=document.createElement('a');
    item.className='fp-all';all.href=a.href;all.textContent='Ver tudo em '+a.textContent.trim();
    item.appendChild(all);ul.insertBefore(item,ul.firstChild);
    li.classList.add('fp-acc');a.setAttribute('aria-expanded','false');
    a.addEventListener('click',function(e){
      e.preventDefault();
      var open=!li.classList.contains('open');
      li.parentElement.querySelectorAll(':scope > .fp-acc.open').forEach(function(o){o.classList.remove('open');o.querySelector(':scope > a').setAttribute('aria-expanded','false')});
      li.classList.toggle('open',open);a.setAttribute('aria-expanded',String(open));
    });
  });
  if(window.matchMedia('(hover: none)').matches){
    var last=null;
    document.querySelectorAll('.nav .first-level.sub > a, .nav .second-level > li.sub > a').forEach(function(a){
      a.addEventListener('click',function(e){if(last!==a){e.preventDefault();last=a}});
    });
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* SUPER-MENU FLUIPRESS fim */
/* CARRINHO SESSAO inicio: confirma a sessao da 1a visita (evita painel "vazio") - para desfazer, apague ate "CARRINHO SESSAO fim" */
;(function(){
  var h=document.documentElement,n=0,compra=0,tentou=0;
  function confere(depois){
    var ps=document.getElementById('pageview-script');
    var loja=h.getAttribute('data-store-public')||(ps&&ps.getAttribute('data-store-public'))||h.getAttribute('data-store');
    if(!loja)return;
    fetch('/nocache/app.php?loja='+loja,{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(t){
      if(t&&t.hash)h.setAttribute('data-session',t.hash);
      if(depois)depois();
    }).catch(function(){});
  }
  function espera(){ if(h.getAttribute('data-session'))setTimeout(confere,1200); else if(n++<40)setTimeout(espera,250); }
  espera();
  document.addEventListener('click',function(e){ if(e.isTrusted&&e.target.closest&&e.target.closest('.botao-comprar,#button-buy')){compra=Date.now();tentou=0;} },true);
  function vigia(){
    var c=document.querySelector('.cart-sidebar .content-cart');
    if(!c)return;
    new MutationObserver(function(){
      if(!c.classList.contains('empty')||tentou>2||!compra||Date.now()-compra>15000)return;
      tentou++;
      setTimeout(function(){confere(function(){ var b=document.querySelector('.cart-header'); if(b&&c.classList.contains('empty'))b.click(); });},tentou*400);
    }).observe(c,{attributes:true,attributeFilter:['class']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',vigia);else vigia();
})();
/* CARRINHO SESSAO fim */

/* BUSCA FLUIPRESS inicio */
!function(t){"use strict";var e=[[/\beletro ?v[a]lvulas?\b/g,"valvula solenoide"],[/\bservo ?motor(es)?\b/g,"servomotor"],[/\bbos(c)?h ?rexroth\b/g,"rexroth"],[/\bbos(c)?h\b/g,"rexroth"],[/\bmicra(s)?\b/g,"um"],[/\bboschrexroth\b/g,"rexroth"],[/\bvalv\.?(?=\s|$)/g,"valvula"],[/\bdirec\.?(?=\s|$)/g,"direcional"],[/\bcilindo/g,"cilindro"]],n={pronta:1,entrega:1,de:1,da:1,do:1,das:1,dos:1,para:1,com:1,e:1,em:1,a:0};function r(t){return String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function i(t){return r(t).replace(/[^a-z0-9]/g,"")}function o(t){return r(t).replace(/(^|\D)0+(?=\d)/g,"$1")}function a(t){return t=i(t),/[a-z]/.test(t)&&/\d/.test(t)}function c(t){return a(t)&&!/^\d+v(cc|dc|ca|ac)?$/.test(t)}function u(t,o){t=r(t),e.forEach(function(e){t=t.replace(e[0],e[1])}),o&&(t=t.replace(/(\d) +(v(cc|dc|ca|ac)?)(?=\s|$)/g,"$1$2"));var u=t.split(/[\s,;"']+/).filter(i);if(o){var s=/^(\d{2,3})v(cc|dc|ca|ac)?$/,d=u.some(c)&&u.some(function(t){return s.test(t)});if(d&&(u=u.filter(function(t){return!/^v(cc|dc|ca|ac)?$/.test(t)}).map(function(t){return t.replace(s,"$1")})),!(u=function(t){for(var e=1;e<t.length;e++)if(/^[a-z]$/.test(t[e])&&(!t[e+1]||l(t[e+1]))){for(var n=e-1;n>0&&/^\d+$/.test(t[n]);)n--;if(a(t[n]))return t.slice(0,n).concat(t.slice(n,e+1).join(""),t.slice(e+1))}return null}(u)||(d?u:null)))return null}return u.filter(function(t){return!n[t]}).map(function(t){return/^[a-z]{5,}s$/.test(t)?t.slice(0,-1):t})}function s(t){var e=[];return t.forEach(function(t){e=e.concat(t.match(/[a-z]+|\d+/g)||[])}),"%"+e.join("%")+"%"}function l(t){return/\d/.test(t)}function d(t,e){return/^[^a-z]*\d+\/\d+$/.test(e)?new RegExp("(^|[^\\d])"+e.replace(/^[^\d]+/,"").replace("/","\\/")+"(?!\\d)").test(t.txt):t.col.indexOf(i(e))>=0||/[a-z]\d/.test(i(e))&&t.colz.indexOf(i(o(e)))>=0}function f(t,e,n){return fetch("/web_api/products?"+t+"="+encodeURIComponent(e)+"&available=1&limit=50&page="+(n||1)).then(function(t){return t.json()}).then(function(t){return{total:+t.paging.total,itens:t.Products.map(function(t){var e=t.Product,n=e.ProductImage&&e.ProductImage[0];return{id:e.id,nome:e.name,url:e.url&&e.url.https||"/"+e.slug,img:n?n.thumbs&&n.thumbs[90]&&n.thumbs[90].https||n.https:"",txt:r(e.name),col:i(e.name),colz:i(o(e.name))}})}})}function h(t,e,n){var r=i(n.join("")),c=i(e),u=t.filter(function(t){return t.col.indexOf(r)>=0||t.col.indexOf(c)>=0});if(u.length&&l(r))return n.some(function(t,e){return e&&a(n[e-1])&&/\d$/.test(n[e-1])&&/^\d/.test(t)})?u.concat(t.filter(function(t){return u.indexOf(t)<0&&n.every(function(e){return d(t,e)})})):u;if(l(r)){var s=i(o(n.join(" "))),f=t.filter(function(t){return t.colz.indexOf(s)>=0});if(f.length)return f}return t.filter(function(t){return n.every(function(e){return d(t,e)})})}function p(t){var e=u(t,!0);return e?m(t,e).then(function(e){return e.itens.length?e:m(t,u(t))}):m(t,u(t))}function m(t,e){if(i(e.join("")).length<3)return Promise.resolve({itens:[],total:0});var n=e.filter(function(t){return!l(t)}).concat(e.filter(l)),r=e.slice().sort(function(t,e){return l(e)-l(t)||i(e).length-i(t).length})[0],a=[["name",s(e)]];s(n)!==s(e)&&a.push(["name",s(n)]);var c=s(e.map(o));return c!==s(e)&&a.push(["name",c]),e.length>1&&(a.push(["name",s(e.slice().reverse())]),a.push(["name",s([r])])),a.push(["reference",s(e)]),l(e.join(""))&&a.push(["name","%"+i(e.join("")).split("").join("%")+"%"]),function n(r,o){if(r>=a.length)return Promise.resolve({itens:[],total:0});var c=a[r];return f(c[0],c[1],o).then(function(a){var u="reference"===c[0]?a.itens:h(a.itens,t,e);if(!u.length&&0===r&&l(e.join(""))&&a.total>50*(o||1)&&(o||1)<4)return n(0,(o||1)+1);if(!u.length)return n(r+1);var s=function(t){return e.filter(function(e){return new RegExp("(^|[^a-z0-9])"+e.replace(/[^a-z0-9]/g,"\\$&")).test(t.txt)}).length+e.filter(function(e){return/^\d+$/.test(e)?new RegExp("(^|\\D)"+e+"(?!\\d)").test(t.txt):/\d[a-z]$/.test(e)&&new RegExp("(^|[^a-z0-9])"+i(e).split("").join("[^a-z0-9]*")+"(?![a-z0-9])").test(t.txt)}).length};return{itens:u=u.map(function(t,e){return[s(t),e,t]}).sort(function(t,e){return e[0]-t[0]||t[1]-e[1]}).map(function(t){return t[2]}),total:a.total>50&&u.length===a.itens.length?a.total:u.length,mais:a.total>50&&u.length<a.itens.length,proxima:function(n){var r=n+(o||1)-1;return 50*(r-1)>=a.total?Promise.resolve([]):f(c[0],c[1],r).then(function(n){return h(n.itens,t,e)})}}})}(0)}if(t.BuscaFluipress={buscar:p},"undefined"!=typeof document){var g="fluipress_busca";"loading"===document.readyState?document.addEventListener("DOMContentLoaded",E):E()}function v(t,e,n){var r=document.createElement(t);return e&&(r.className=e),n&&(r.textContent=n),r}function b(t,e){var n=v("a",e);n.href=t.url;var r=v("img");return r.alt="",r.loading="lazy",t.img&&(r.src=t.img),n.appendChild(r),n.appendChild(v("span","",t.nome)),n}function x(t){return(t.mais?"mais de ":"")+t.total+(1===t.total?" produto":" produtos")}function y(t){var e=t.querySelector('[name="palavra_busca"]');if(e){var n=v("div","fbusca-lista");n.hidden=!0,t.appendChild(n),t.classList.add("fbusca-form"),"static"===getComputedStyle(t).position&&(t.style.position="relative");var r,o=0;e.addEventListener("input",function(){clearTimeout(r);var t=e.value.trim(),c=++o;a(!1),i(t).length<3?n.hidden=!0:r=setTimeout(function(){p(t).then(function(t){if(c===o){if(n.textContent="",!t.itens.length)return n.hidden=!0,void a(!0);t.itens.slice(0,6).forEach(function(t){n.appendChild(b(t,"fbusca-item"))});var e=v("button","fbusca-todos","Ver "+x(t));e.type="submit",n.appendChild(e),n.hidden=!1}}).catch(function(){n.hidden=!0,a(!0)})},300)}),t.addEventListener("submit",function(){!function(t){try{sessionStorage.setItem(g,t)}catch(t){}}(e.value.trim())}),document.addEventListener("click",function(e){t.contains(e.target)||(n.hidden=!0,a(!1))}),e.addEventListener("keydown",function(t){"Escape"===t.key&&(n.hidden=!0,a(!1))})}function a(e){t.classList.toggle("fbusca-tray",!!e)}}function z(t,e){var n=v("section","fbusca-bloco");n.appendChild(v("h2","fbusca-titulo","Encontramos "+x(e)+' para "'+t+'"'));var r=v("div","fbusca-grade"),i=0,o=1,a=v("button","fbusca-mais","Mostrar mais");function c(){e.itens.slice(i,i+12).forEach(function(t){r.appendChild(b(t,"fbusca-card"))}),i+=12,a.hidden=i>=e.itens.length,a.hidden&&o&&e.proxima&&e.proxima(++o).then(function(t){t.length?(e.itens=e.itens.concat(t),a.hidden=!1,i=Math.min(i,e.itens.length-t.length)):o=0}).catch(function(){})}return a.type="button",a.addEventListener("click",c),c(),n.appendChild(r),n.appendChild(a),n}function C(){var t=document.querySelector(".result-not-found");if(t){var e=function(){try{return sessionStorage.getItem(g)||""}catch(t){return""}}();if(!e)return;var n=v("p","fbusca-aviso",'Procurando "'+e+'"...');t.hidden=!0,t.parentNode.insertBefore(n,t);var r=function(){n.remove(),t.hidden=!1};p(e).then(function(i){i.itens.length?(n.remove(),t.parentNode.replaceChild(z(e,i),t)):r()}).catch(r)}else if(/\/loja\/busca\.php/.test(location.pathname)){var i=/[?&]palavra_busca=([^&]*)/.exec(location.search);if(i&&!/[?&]pg=/.test(location.search)){var o;try{o=decodeURIComponent(i[1].replace(/\+/g," "))}catch(t){o=unescape(i[1].replace(/\+/g," "))}if(/\d/.test(o))document.querySelector(".product-name")&&p(o).then(function(t){if(t.itens.length&&!(t.itens.length>12)){var e=document.querySelector("main.site-main");e&&e.insertBefore(z(o,t),e.firstChild)}}).catch(function(){})}}}function E(){Array.prototype.forEach.call(document.querySelectorAll('form[data-search="suggestion"]'),y),C()}}("undefined"!=typeof window?window:globalThis);
/* BUSCA FLUIPRESS fim */
/* BUSCA EXEMPLOS inicio */
(function(){var ex=["4WE6D","MSK061","A10VSO100","v\u00e1lvula solenoide"];function ini(){if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;document.querySelectorAll(".header-search-wrapper .input-search").forEach(function(el){if(el.dataset.exemplos)return;el.dataset.exemplos="1";var base=el.placeholder,n=0,c=0,back=false;if(!el.getAttribute("aria-label"))el.setAttribute("aria-label","Buscar produtos");function passo(){var t=90;if(document.activeElement===el||el.value){if(el.placeholder!==base)el.placeholder=base;c=0;back=false;t=500}else if(document.hidden){t=1000}else{var w=ex[n];c+=back?-1:1;el.placeholder="Busque por "+w.slice(0,c)+(back?"":"|");if(!back&&c>=w.length){back=true;t=1800}else if(back){t=40;if(c<=0){back=false;n=(n+1)%ex.length;t=300}}}setTimeout(passo,t)}el.addEventListener("focus",function(){el.placeholder=base});setTimeout(passo,1500)})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ini);else ini()})();
/* BUSCA EXEMPLOS fim */

/* COTACAO FLUIPRESS inicio: WhatsApp no produto e cotacao com varios itens - para desfazer, apague ate "COTACAO FLUIPRESS fim" */
/* ===== PADRAO FLUIPRESS: o que o cliente digita vira MAIUSCULA, sem acento e sem simbolo (e-mail em minuscula) =====
   Uso: flpPadrao(texto, tipo). Tipos: nome, empresa, cidade, email, fone, cnpj, documento, codigo, texto.
   Nunca usar em senha, no e-mail de cadastro (login) nem em nome e codigo de produto que vem da loja. */
(function () {
  if (window.flpPadrao) return;
  function ascii(t) {
    return t.replace(/[\u200b-\u200f\u2060\ufeff]/g, '').replace(/(\d)\s*[\u00b0\u00ba\u00aa]/g, '$1').replace(/\u00b0/g, '')
      .replace(/(\d)([\u00bc\u00bd\u00be])/g, '$1 $2').replace(/[\u00f8\u00d8\u2300]/g, ' DIAM ').replace(/[\u00b5\u03bc]/g, 'u').replace(/\u00d7/g, 'x').replace(/\u00b1/g, '+/-')
      .replace(/\u00df/g, 'ss').replace(/[\u00e6\u00c6]/g, 'ae').replace(/[\u2018\u2019\u00b4`]/g, "'").replace(/[\u201c\u201d\u2033]/g, '"').replace(/[\u2013\u2014\u2212]/g, '-')
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\u2044/g, '/').toUpperCase();
  }
  function junta(t) { return t.replace(/[^\S\n]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim(); }
  var regra = {
    nome: function (t) { return ascii(t).replace(/&/g, ' E ').replace(/['.]|\/(?=A\b)/g, '').replace(/[^A-Z0-9]+/g, ' '); },
    /* E-mail sempre em minuscula (Juarez, 30/12). */
    email: function (t) { return ascii(t).replace(/[^A-Z0-9.!#$%&'*+\/=?^_`{|}~@-]/g, '').toLowerCase(); },
    fone: function (t) {
      var d = t.replace(/\D/g, '');
      if (d.length > 11 && d.indexOf('55') === 0) d = d.slice(2);
      if (d.length > 10 && d[0] === '0') d = d.slice(1);
      return d.length === 10 || d.length === 11 ? '(' + d.slice(0, 2) + ') ' + d.slice(2, -4) + '-' + d.slice(-4) : ascii(t).replace(/[^0-9()+ -]/g, '');
    },
    /* Aceita tambem o CNPJ novo, com letras. */
    cnpj: function (t) {
      var d = ascii(t).replace(/[^A-Z0-9]/g, '');
      return d.length === 14 ? d.replace(/^(..)(...)(...)(....)(..)$/, '$1.$2.$3/$4-$5') : d;
    },
    documento: function (t) { return ascii(t).replace(/[^A-Z0-9.\/ -]/g, ''); },
    codigo: function (t) { return ascii(t).replace(/[<>]|[^\x20-\x7e]/g, ' '); },
    /* Texto livre: guarda a pontuacao dos codigos e medidas; aspas depois de numero sao polegadas; links ficam como estao. */
    texto: function (t) {
      return t.split(/(https?:\/\/[^\s<>]+)/).map(function (p, i) {
        return i % 2 ? p : ascii(p).replace(/(^|[\s(])"([^"\n]*)"/g, '$1$2').replace(/(\d)\s*(?:"|'')/g, '$1 POL ')
          .replace(/["']/g, '').replace(/!/g, '.').replace(/[^A-Z0-9\n .,;:?()\/\\+*=%#_@&$-]/g, ' ').replace(/ +([.,;:?])/g, '$1');
      }).join('');
    }
  };
  regra.empresa = regra.cidade = regra.nome;
  window.flpPadrao = function (t, tipo) {
    t = String(t == null ? '' : t);
    /* Nome so com letras de outro alfabeto ficaria vazio: nesse caso, guarda como foi escrito. */
    return junta((regra[tipo] || regra.texto)(t)) || junta(t.replace(/[<>]/g, ' ')).toUpperCase();
  };

  /* Paginas da propria Tray que usam o tema: /contato e /cadastro. O e-mail do cadastro e o login, por isso fica fora. */
  var TRAY = {
    nome_contato: 'nome', empresa: 'empresa', email_contato: 'email', assunto: 'texto', mensagem_contato: 'texto',
    razao_social: 'empresa', pj_nome_cliente: 'nome', pf_nome_cliente: 'nome', ie: 'documento', pj_rg_cliente: 'documento', pf_rg_cliente: 'documento'
  };
  document.addEventListener('change', function (e) {
    var i = e.target, f = i && i.form;
    if (!f || !TRAY.hasOwnProperty(i.name) || !/^(form1|frm2)$/.test(f.getAttribute('id'))) return;
    var v = window.flpPadrao(i.value, TRAY[i.name]);
    if (i.maxLength > 0) v = v.slice(0, i.maxLength);
    if (v !== i.value) i.value = v;
  }, true);
})();

(function () {
  'use strict';
  /* Numero do WhatsApp: 55 + DDD + numero. Para tirar o WhatsApp da loja, deixe vazio (''). */
  var WHATS = '5547996522586';
  /* Numero por UF do cliente, no mesmo formato. Vazio usa o numero acima. */
  var WHATS_UF = {
    SC: '', PR: '', RS: '',
    SP: '', RJ: '', MG: '', ES: '',
    MT: '', MS: '', GO: '', DF: '',
    BA: '', SE: '', AL: '', PE: '', PB: '', RN: '', CE: '', PI: '', MA: '',
    AM: '', PA: '', AC: '', RO: '', RR: '', AP: '', TO: ''
  };
  /* Planilha do Google que guarda os pedidos: endereco do Apps Script (termina em /exec). Vazio desliga. */
  var PLANILHA = 'https://script.google.com/macros/s/AKfycbzCmbD-lUU9kfAlpqFZW5ta50K62wQEs6gcuUCsOc73YOT9AePfoEtNwMWs9khAJXMe/exec';
  var HORARIO = 'Atendimento de segunda a sexta, das 8h \u00e0s 12h e das 13h \u00e0s 17h30.';
  var CHAVE = 'fluipress-cotacao';
  var CAMPOS = [
    ['nome', 'Nome *', 'text', 'name', 200],
    ['empresa', 'Empresa', 'text', 'organization', 100],
    ['email', 'E-mail *', 'email', 'email', 100],
    ['fone', 'Telefone', 'tel', 'tel-national', 15],
    ['cnpj', 'CNPJ', 'text', 'off', 18],
    ['cidade', 'Cidade', 'text', 'address-level2', 50],
    ['uf', 'UF', 'select', 'address-level1'],
    ['uso', 'Finalidade da compra', 'select', 'off']
  ];
  var TRIAGEM = ['nome', 'empresa', 'email', 'cidade', 'uf', 'uso'];
  var OPCOES = {
    uf: ['UF'].concat(Object.keys(WHATS_UF).sort()),
    uso: ['Selecione', 'Uso e consumo', 'Revenda', 'Industrializa\u00e7\u00e3o']
  };
  var ICONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.2-.2-.2-.5-.4z"/></svg>';
  var ENVELOPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>';
  var lista = [], contato = {}, painel, triagem, flutuante, recado, voltarFoco, enviando = false;

  function ler() {
    try {
      var d = JSON.parse(localStorage.getItem(CHAVE)) || {};
      lista = Array.isArray(d.lista) ? d.lista : [];
      contato = d.contato || {};
      for (var k in PADRAO) if (contato[k]) contato[k] = padrao(k, contato[k]);
    } catch (e) { lista = []; contato = {}; }
  }
  function gravar() {
    try { localStorage.setItem(CHAVE, JSON.stringify({ lista: lista, contato: contato })); } catch (e) {}
  }
  function el(tag, classe, texto) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function botao(classe, texto, acao) {
    var b = el('button', classe, texto);
    b.type = 'button';
    b.addEventListener('click', acao);
    return b;
  }
  function limpo(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
  /* O que o cliente digita sai em maiuscula, sem acento e sem simbolo (padronizar.js). A finalidade guarda o texto da opcao e muda so na saida. */
  var PADRAO = { nome: 'nome', empresa: 'empresa', email: 'email', fone: 'fone', cnpj: 'cnpj', cidade: 'cidade', obs: 'texto' };
  function padrao(k, t) { return PADRAO[k] ? window.flpPadrao(t, PADRAO[k]) : limpo(t); }
  function finalidade() { return contato.uso ? window.flpPadrao(contato.uso, 'nome') : ''; }
  function medir(evento, dados) {
    window.dataLayer = window.dataLayer || [];
    var o = { event: evento };
    for (var k in dados) o[k] = dados[k];
    window.dataLayer.push(o);
  }
  function linkWhats(texto) { return 'https://wa.me/' + (WHATS_UF[contato.uf] || WHATS) + '?text=' + encodeURIComponent(texto); }

  /* Le id, modelo e referencia de uma pagina de produto (a aberta ou uma baixada). */
  function dadosDaPagina(doc) {
    var form = doc.querySelector('#form_comprar[data-id]');
    if (!form) return null;
    var modelo = '';
    doc.querySelectorAll('.product-infos .infoModelo').forEach(function (s) {
      if (/^modelo/i.test(limpo(s.textContent)) && s.nextElementSibling) modelo = limpo(s.nextElementSibling.textContent);
    });
    var ref = doc.querySelector('#product-reference');
    return { id: form.getAttribute('data-id'), modelo: modelo, ref: ref ? limpo(ref.textContent).replace(/^-/, '') : '' };
  }
  function produtoAberto() {
    var d = dadosDaPagina(document), h = document.querySelector('h1.product-name');
    if (!d || !h) return null;
    var c = document.querySelector('link[rel=canonical]'), i = document.querySelector('.product-images img, .product-gallery img');
    d.nome = limpo(h.textContent);
    d.url = c ? c.href : location.origin + location.pathname;
    d.img = i ? i.src : '';
    return d;
  }
  function qtdDaPagina() {
    var q = document.querySelector('#form_comprar #quant');
    return Math.max(1, Math.min(9999, parseInt(q && q.value, 10) || 1));
  }
  function codigos(p) {
    var c = [];
    if (p.modelo) c.push(p.modelo);
    if (p.ref && p.ref !== p.modelo) c.push('ref. ' + p.ref);
    return c.join(' / ');
  }

  function textoProduto(p) {
    var c = codigos(p);
    return 'Quero uma cota\u00e7\u00e3o deste produto:\n' + p.nome + (c ? '\nC\u00f3digo: ' + c : '') + (p.qtd > 1 ? '\nQuantidade: ' + p.qtd : '') + '\n' + linkCartao(p.url);
  }
  function textoLista(comLinks, itens) {
    return (itens || lista).map(function (p, i) {
      var c = codigos(p);
      return (i + 1) + ') ' + p.qtd + ' un. - ' + p.nome + (c ? '\n   C\u00f3digo: ' + c : '') + (comLinks && p.url ? '\n   ' + linkCartao(p.url) : '');
    }).join('\n');
  }
  function textoCotacao() {
    var t = 'Quero uma cota\u00e7\u00e3o destes itens:\n\n' + textoLista(lista.length <= 10), extra = [];
    CAMPOS.forEach(function (c) {
      if (TRIAGEM.indexOf(c[0]) < 0 && contato[c[0]]) extra.push(c[1].replace(' *', '') + ': ' + contato[c[0]]);
    });
    if (contato.obs) extra.push('Observa\u00e7\u00f5es: ' + contato.obs);
    return t + (extra.length ? '\n\n' + extra.join('\n') : '');
  }

  function adicionar(p, qtd) {
    var ja = lista.filter(function (x) { return p.url ? x.url === p.url : (!x.url && x.nome === p.nome); })[0];
    if (ja) ja.qtd = Math.min(9999, ja.qtd + qtd);
    else {
      ja = { id: p.id || '', nome: p.nome, modelo: p.modelo || '', ref: p.ref || '', url: p.url || '', img: p.img || '', qtd: qtd };
      lista.push(ja);
    }
    gravar(); atualizar();
    medir('cotacao_adicionar', { cotacao_itens: lista.length });
    return ja;
  }

  /* Nas listas a loja nao mostra o codigo nem o id: busca na pagina do produto. */
  function completar(item) {
    if (item.id || !item.url) return Promise.resolve();
    return fetch(item.url, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw 0;
      return r.arrayBuffer();
    }).then(function (b) {
      var html = new TextDecoder('windows-1252').decode(b);
      var d = dadosDaPagina(new DOMParser().parseFromString(html, 'text/html'));
      if (d) { item.id = d.id; item.modelo = d.modelo; item.ref = d.ref; gravar(); atualizar(); }
    }).catch(function () {});
  }

  /* ---------- WhatsApp: a janela pergunta nome, empresa, cidade e UF, e so depois a conversa abre ---------- */
  function valido(k) { return k === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contato.email || '') : !!contato[k]; }
  function triado() { return TRIAGEM.every(valido); }
  /* O WhatsApp guarda o cartao (logo e textos) de cada endereco. Trocou a imagem ou o texto do cartao? Aumente o numero. */
  function linkCartao(u) { return u ? u + (u.indexOf('?') < 0 ? '?' : '&') + 'z=2' : ''; }
  /* A marca invisivel \u200e segura a linha em branco entre o cartao e a saudacao: sem ela o WhatsApp pode cortar a linha. */
  function mensagem(texto) {
    return '\u200e\n*Ol\u00e1, vim da loja Fluipress!*\n\n' + (triado() ? 'Nome: ' + contato.nome + '\nEmpresa: ' + contato.empresa +
      '\nE-mail: ' + contato.email + '\nCidade: ' + contato.cidade + '/' + contato.uf + '\nFinalidade: ' + finalidade() + '\n\n' : '') + texto;
  }
  function paginaAtual() {
    var u = new URL(location.href);
    u.hash = '';
    Array.from(u.searchParams.keys()).forEach(function (k) { if (/^(utm_|gclid|gbraid|wbraid|fbclid|z$)/.test(k)) u.searchParams.delete(k); });
    return u.href;
  }
  function textoPagina() {
    var h = document.querySelector('h1'), t = h ? limpo(h.textContent) : '';
    return 'P\u00e1gina: ' + (t ? t + '\n' : '') + linkCartao(paginaAtual());
  }
  /* Ponto unico de gravacao na planilha de leads: todo formulario com contato do cliente usa window.flpLead(canal, dados).
     canal = tipo do formulario (ate 30 letras). dados = nome e email (obrigatorios), empresa, cidade, uf, uso, itens, fone, cnpj, obs.
     Nao espera resposta: se falhar, o atendimento segue igual. Devolve true quando mandou. */
  function lead(canal, dados) {
    if (!PLANILHA || !dados || !dados.nome || !dados.email) return false;
    var d = { canal: String(canal).slice(0, 30), pagina: dados.pagina || paginaAtual(), itens: (dados.itens || []).slice(0, 60) };
    ['nome', 'empresa', 'email', 'cidade', 'uf', 'uso', 'fone', 'cnpj', 'obs'].forEach(function (k) { d[k] = dados[k] || ''; });
    try {
      fetch(PLANILHA, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(d) }).catch(function () {});
      return true;
    } catch (e) { return false; }
  }
  window.flpLead = lead;
  function registrar(canal, itens, obs) {
    var d = { itens: (itens || []).map(function (p) { return { qtd: p.qtd || 1, nome: p.nome, codigo: codigos(p), url: p.url || '' }; }) };
    TRIAGEM.concat('fone', 'cnpj', 'obs').forEach(function (k) { d[k] = contato[k]; });
    d.uso = finalidade();
    if (obs != null) d.obs = obs;
    lead(canal, d);
  }
  /* Tela /contato da Tray: grava no momento em que a propria Tray envia, depois de conferir os campos e o reCAPTCHA. */
  function contatoDaTray() {
    var f = document.querySelector('form#form1.formulario-contato'), foi = false;
    if (!f || !window.jQuery) return;
    window.jQuery(f).on('submit', function () {
      if (foi) return;
      function v(n, tipo) { var i = f.elements[n]; return i && i.value ? window.flpPadrao(i.value, tipo).slice(0, 1000) : ''; }
      foi = lead('Contato', { nome: v('nome_contato', 'nome'), empresa: v('empresa', 'empresa'), email: v('email_contato', 'email'), fone: v('telefone_contato', 'fone'),
        obs: [v('assunto', 'texto'), v('mensagem_contato', 'texto')].filter(Boolean).join(' - ') });
    });
  }

  /* E um botao, sem link: nada abre o WhatsApp antes da janela preenchida.
     pedido() devolve { texto, itens, evento, dados } na hora do clique. Com email: true, a janela envia por e-mail. */
  function botaoEmail(classe, rotulo, pedido) {
    var b = botao(classe, '', function () { triagem.abrir(pedido()); });
    b.innerHTML = ENVELOPE + '<span>' + rotulo + '</span>';
    return b;
  }
  function botaoWhats(classe, rotulo, pedido) {
    var b = botao(classe, '', function () { triagem.abrir(pedido()); });
    b.innerHTML = ICONE + (rotulo ? '<span>' + rotulo + '</span>' : '');
    return b;
  }
  function campo(c, prefixo, aoMudar) {
    var d = el('div'), l = el('label', '', c[1]), i = el(c[2] === 'select' ? 'select' : 'input');
    i.id = prefixo + c[0]; l.htmlFor = i.id; i.autocomplete = c[3];
    if (c[2] === 'select') OPCOES[c[0]].forEach(function (t, n) { var o = el('option', '', t); o.value = n ? t : ''; i.appendChild(o); });
    else { i.type = c[2]; i.maxLength = c[4]; }
    i.value = contato[c[0]] || '';
    i.dataset.campo = c[0];
    if (/\*/.test(c[1])) i.required = true;
    i.addEventListener(c[2] === 'select' ? 'change' : 'input', function () {
      contato[c[0]] = padrao(c[0], i.value); i.removeAttribute('aria-invalid'); gravar(); aoMudar();
    });
    if (PADRAO[c[0]]) i.addEventListener('change', function () { i.value = contato[c[0]] = padrao(c[0], i.value).slice(0, c[4]); gravar(); aoMudar(); });
    d.className = 'flp-c-' + c[0];
    d.appendChild(l); d.appendChild(i);
    return d;
  }
  function preencher(caixa) {
    caixa.querySelectorAll('[data-campo]').forEach(function (i) { i.value = contato[i.dataset.campo] || ''; });
  }
  function criarTriagem() {
    var pedido, foco, cx, ir, falta, mandar, extra, qtd, obs;
    triagem = el('div', 'flp-cot flp-triagem');
    triagem.hidden = true;
    triagem.innerHTML = '<div class="flp-fundo"></div><section role="dialog" aria-modal="true" aria-labelledby="flp-tri-titulo" tabindex="-1">' +
      '<header><h2 id="flp-tri-titulo">Fale com a Fluipress</h2><button type="button" class="flp-fechar" aria-label="Fechar">\u00d7</button></header>' +
      '<p>Preencha seus dados para agilizar o atendimento.</p><form novalidate><div class="flp-campos"></div>' +
      '<div class="flp-extra"><div><label for="flp-tri-qtd">Quantidade</label><input id="flp-tri-qtd" type="number" min="1" max="9999"></div>' +
      '<div><label for="flp-tri-obs">Observa\u00e7\u00f5es</label><input id="flp-tri-obs" type="text" maxlength="500" autocomplete="off"></div></div>' +
      '<p class="flp-aviso" role="status"></p></form><div class="flp-ok" hidden><h3>Pedido enviado</h3><p>Nossa equipe responde pelo e-mail informado.</p></div>' +
      '<small class="flp-priv">Seus dados s\u00e3o usados pela Fluipress para atender este pedido.</small><small class="flp-hora"></small></section>';
    extra = triagem.querySelector('.flp-extra'); qtd = triagem.querySelector('#flp-tri-qtd'); obs = triagem.querySelector('#flp-tri-obs');
    cx = triagem.querySelector('.flp-campos');
    function aviso(t) { triagem.querySelector('.flp-aviso').textContent = t; }
    CAMPOS.filter(function (c) { return TRIAGEM.indexOf(c[0]) >= 0; }).forEach(function (c) {
      cx.appendChild(campo([c[0], c[1].replace(' *', '') + ' *'].concat(c.slice(2)), 'flp-tri-', function () { aviso(''); liberar(); }));
    });
    triagem.querySelector('.flp-hora').textContent = HORARIO;
    /* Dois controles iguais na tela: o botao enquanto falta dado, o link so com tudo preenchido. */
    falta = botao('flp-zap', '', conferir);
    ir = el('a', 'flp-zap');
    ir.target = '_blank'; ir.rel = 'noopener';
    ir.innerHTML = falta.innerHTML = ICONE + '<span>Continuar no WhatsApp</span>';
    function liberar() {
      var pronto = triado() && !pedido.email;
      ir.hidden = !pronto; falta.hidden = pronto || !!pedido.email; mandar.hidden = extra.hidden = !pedido.email;
      if (pronto) ir.href = linkWhats(mensagem(pedido.texto)); else ir.removeAttribute('href');
    }
    function conferir() {
      var vazios = [].filter.call(cx.querySelectorAll('[data-campo]'), function (i) {
        /* Le de novo: o preenchimento automatico do navegador nem sempre avisa. */
        i.value = contato[i.dataset.campo] = padrao(i.dataset.campo, i.value);
        if (!valido(i.dataset.campo)) i.setAttribute('aria-invalid', 'true');
        return !valido(i.dataset.campo);
      });
      gravar(); liberar();
      if (vazios.length) { vazios[0].focus(); aviso(vazios.length === 1 && vazios[0].value ? 'Confira o e-mail.' : 'Preencha os campos marcados.'); }
      else if (pedido.email) enviarUm(); else ir.click();
    }
    function enviarUm() {
      if (enviando) return;
      var este = pedido, item = pedido.itens[0];
      item.qtd = Math.max(1, Math.min(9999, parseInt(qtd.value, 10) || 1));
      obs.value = padrao('obs', obs.value);
      mandar.disabled = true; aviso('Enviando...');
      enviarPedido([item], limpo(obs.value)).then(function () {
        medir(este.evento, este.dados); registrar('E-mail', [item], limpo(obs.value)); preencher(painel);
        if (pedido !== este) return;
        aviso('');
        triagem.classList.add('flp-enviado'); triagem.querySelector('.flp-ok').hidden = false;
        triagem.querySelector('section').focus();
      }, function () {
        if (pedido === este) aviso('N\u00e3o conseguimos confirmar o envio. Tente de novo' + (WHATS ? ' ou pe\u00e7a pelo WhatsApp.' : '.'));
      }).then(function () { mandar.disabled = false; });
    }
    ir.addEventListener('click', function () {
      medir(pedido.evento, pedido.dados);
      registrar('WhatsApp', pedido.itens, pedido.evento === 'cotacao_whatsapp' ? null : '');
      preencher(painel);
      setTimeout(sair, 0);
    });
    var form = triagem.querySelector('form');
    mandar = botao('flp-email', 'Enviar pedido por e-mail', conferir);
    form.appendChild(falta); form.appendChild(ir); form.appendChild(mandar);
    triagem.querySelector('.flp-ok').appendChild(botao('flp-email', 'Continuar comprando', function () { sair(); }));
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    cx.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); conferir(); } });
    extra.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); conferir(); } });
    function sair() {
      triagem.hidden = true;
      if (painel.hidden) document.documentElement.classList.remove('flp-aberto');
      if (foco && foco.isConnected) foco.focus();
    }
    triagem.querySelector('.flp-fundo').addEventListener('click', sair);
    triagem.querySelector('.flp-fechar').addEventListener('click', sair);
    document.addEventListener('keydown', function (e) { prender(e, triagem, sair); });
    triagem.abrir = function (p) {
      pedido = p; foco = document.activeElement;
      triagem.classList.remove('flp-enviado'); triagem.querySelector('.flp-ok').hidden = true;
      triagem.querySelector('h2').textContent = p.email ? 'Cota\u00e7\u00e3o por e-mail' : 'Fale com a Fluipress';
      if (p.email) { qtd.value = p.itens[0].qtd || 1; obs.value = ''; }
      preencher(triagem); aviso(''); liberar();
      cx.querySelectorAll('[aria-invalid]').forEach(function (i) { i.removeAttribute('aria-invalid'); });
      triagem.hidden = false;
      document.documentElement.classList.add('flp-aberto');
      triagem.querySelector('section').focus();
    };
    document.body.appendChild(triagem);
  }

  /* Esc fecha e Tab circula dentro da janela aberta. */
  function prender(e, caixa, sair) {
    if (caixa.hidden || e.defaultPrevented) return;
    if (e.key === 'Escape') { e.preventDefault(); return sair(); }
    if (e.key !== 'Tab') return;
    var f = [].filter.call(caixa.querySelectorAll('button,a[href],input,select,textarea'), function (x) { return x.offsetParent && !x.disabled; });
    var a = document.activeElement, g = caixa.querySelector('section');
    if (e.shiftKey && (a === f[0] || a === g)) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }

  /* ---------- painel ---------- */
  function criarPainel() {
    painel = el('div', 'flp-cot');
    painel.hidden = true;
    painel.innerHTML =
      '<div class="flp-fundo"></div>' +
      '<section class="flp-gaveta" role="dialog" aria-modal="true" aria-labelledby="flp-titulo" tabindex="-1">' +
      '<header><h2 id="flp-titulo">Minha cota\u00e7\u00e3o</h2><button type="button" class="flp-fechar" aria-label="Fechar">\u00d7</button></header>' +
      '<div class="flp-corpo"><p class="flp-vazio">Sua lista est\u00e1 vazia. Use o bot\u00e3o "Adicionar \u00e0 cota\u00e7\u00e3o" nos produtos ou digite um c\u00f3digo abaixo.</p>' +
      '<ul class="flp-itens"></ul>' +
      '<form class="flp-avulso"><label for="flp-cod">N\u00e3o achou o item? Digite o c\u00f3digo</label><div><input id="flp-cod" maxlength="80" autocomplete="off" placeholder="Ex.: 4WE6D"><button type="submit">Incluir</button></div></form>' +
      '<form class="flp-dados" novalidate><h3>Seus dados</h3><div class="flp-campos"></div>' +
      '<label for="flp-obs">Observa\u00e7\u00f5es</label><textarea id="flp-obs" rows="3" maxlength="1000"></textarea></form></div>' +
      '<footer><p class="flp-aviso" role="status"></p><button type="button" class="flp-email">Enviar por e-mail</button>' +
      '<button type="button" class="flp-voltar">Continuar comprando</button><small></small></footer>' +
      '<div class="flp-pronto" hidden><h3>Pedido enviado</h3><p>Recebemos sua lista. Nossa equipe responde pelo e-mail informado.</p><button type="button" class="flp-voltar">Continuar comprando</button></div></section>';
    painel.querySelectorAll('.flp-voltar').forEach(function (b) { b.addEventListener('click', function () { fechar(); continuar(); }); });
    painel.querySelector('small').textContent = HORARIO;
    var cx = painel.querySelector('.flp-campos');
    CAMPOS.forEach(function (c) { cx.appendChild(campo(c, 'flp-', function () { aviso(''); })); });
    var obs = painel.querySelector('#flp-obs');
    obs.value = contato.obs || '';
    obs.addEventListener('input', function () { contato.obs = padrao('obs', obs.value); gravar(); });
    obs.addEventListener('change', function () { obs.value = contato.obs || ''; });
    painel.querySelector('.flp-fundo').addEventListener('click', fechar);
    painel.querySelector('.flp-fechar').addEventListener('click', fechar);
    painel.querySelector('.flp-dados').addEventListener('submit', function (e) { e.preventDefault(); enviarEmail(); });
    painel.querySelector('.flp-email').addEventListener('click', enviarEmail);
    if (WHATS) painel.querySelector('footer').insertBefore(botaoWhats('flp-zap', 'Enviar pelo WhatsApp', function () {
      return { texto: textoCotacao() + '\n\n' + textoPagina(), itens: lista.slice(), evento: 'cotacao_whatsapp', dados: { cotacao_itens: lista.length } };
    }), painel.querySelector('footer .flp-voltar'));
    painel.querySelector('.flp-avulso').addEventListener('submit', function (e) {
      e.preventDefault();
      var i = painel.querySelector('#flp-cod'), t = window.flpPadrao(i.value, 'codigo');
      if (!t) return;
      adicionar({ nome: t }, 1);
      i.value = '';
    });
    document.addEventListener('keydown', function (e) { if (triagem.hidden) prender(e, painel, fechar); });
    document.body.appendChild(painel);
  }
  /* Continuar comprando: no produto, volta para a pagina de onde a pessoa veio na loja ou, sem isso, para a categoria. Nas listas, so fecha. */
  function continuar() {
    if (!document.querySelector('#form_comprar')) return;
    var de = document.referrer, cat = [].filter.call(document.querySelectorAll('.breadcrumb a[href]'), function (a) { return new URL(a.href).pathname !== '/'; }).pop();
    var naLoja = de.indexOf(location.origin + '/') === 0 && de.split('#')[0] !== location.href.split('#')[0] && !/\/(checkout|carrinho|cart|central|login|admin)\b/i.test(de);
    if (naLoja && history.length > 1) history.back(); else location.href = cat ? cat.href : '/';
  }
  function criarRecado() {
    var tempo;
    recado = el('div', 'flp-cot flp-recado');
    recado.hidden = true; recado.setAttribute('role', 'status');
    function some() { clearTimeout(tempo); recado.hidden = true; flutuante.classList.remove('flp-escondido'); }
    recado.some = some;
    recado.mostrar = function () {
      recado.textContent = '';
      recado.hidden = false; flutuante.classList.add('flp-escondido');
      var x = botao('flp-fechar', '\u00d7', some), l = el('div');
      x.setAttribute('aria-label', 'Fechar aviso');
      l.appendChild(botao('flp-voltar', 'Continuar comprando', function () { some(); continuar(); }));
      l.appendChild(botao('flp-email', 'Ver cota\u00e7\u00e3o (' + lista.length + ')', function () { some(); abrir(); }));
      recado.appendChild(el('strong', '', 'Item adicionado \u00e0 cota\u00e7\u00e3o')); recado.appendChild(x); recado.appendChild(l);
      clearTimeout(tempo);
      tempo = setTimeout(function fim() { if (recado.matches(':hover,:focus-within')) tempo = setTimeout(fim, 4000); else some(); }, 12000);
    };
    document.body.appendChild(recado);
  }
  function abrir() {
    recado.some();
    voltarFoco = document.activeElement;
    painel.querySelector('.flp-pronto').hidden = true;
    painel.classList.remove('flp-enviado');
    aviso('');
    painel.hidden = false;
    document.documentElement.classList.add('flp-aberto');
    painel.querySelector('.flp-gaveta').focus();
  }
  function fechar() {
    painel.hidden = true;
    document.documentElement.classList.remove('flp-aberto');
    if (voltarFoco && voltarFoco.isConnected) voltarFoco.focus();
  }
  function aviso(t) { painel.querySelector('.flp-aviso').textContent = t; }
  function atualizar() {
    var n = lista.length, ul = painel.querySelector('.flp-itens');
    ul.textContent = '';
    lista.forEach(function (p) {
      var li = el('li'), foto = el(p.img ? 'img' : 'span', 'flp-foto'), t = el('div', 'flp-txt'), c = codigos(p), q = el('div', 'flp-qtd'), i = el('input');
      if (p.img) { foto.src = p.img; foto.alt = ''; }
      t.appendChild(el('strong', '', p.nome));
      if (c) t.appendChild(el('span', '', c));
      i.type = 'number'; i.min = 1; i.max = 9999; i.value = p.qtd; i.setAttribute('aria-label', 'Quantidade de ' + p.nome);
      function muda(v) { p.qtd = Math.max(1, Math.min(9999, parseInt(v, 10) || 1)); i.value = p.qtd; gravar(); }
      i.addEventListener('change', function () { muda(i.value); });
      var menos = botao('', '\u2212', function () { muda(p.qtd - 1); }), mais = botao('', '+', function () { muda(p.qtd + 1); });
      menos.setAttribute('aria-label', 'Diminuir'); mais.setAttribute('aria-label', 'Aumentar');
      q.appendChild(menos); q.appendChild(i); q.appendChild(mais);
      q.appendChild(botao('flp-tirar', 'Remover', function () { lista.splice(lista.indexOf(p), 1); gravar(); atualizar(); painel.querySelector('.flp-gaveta').focus(); }));
      t.appendChild(q); li.appendChild(foto); li.appendChild(t); ul.appendChild(li);
    });
    painel.classList.toggle('flp-sem-itens', !n);
    var b = flutuante.querySelector('.flp-minha');
    b.hidden = !n;
    b.textContent = 'Minha cota\u00e7\u00e3o (' + n + ')';
    document.querySelectorAll('.flp-add').forEach(marcar);
  }
  function marcar(b) {
    var tem = lista.some(function (x) { return x.url && x.url === b.dataset.url; });
    b.classList.toggle('flp-tem', tem);
    var texto = tem ? 'Ver minha cota\u00e7\u00e3o' : 'Adicionar \u00e0 cota\u00e7\u00e3o';
    if (b.textContent !== texto) b.textContent = texto;
  }

  /* ---------- envio por e-mail, pelo formulario "Efetue Cotacao" da propria Tray ---------- */
  function captcha(chave) {
    return new Promise(function (ok, erro) {
      var limite = setTimeout(erro, 15000);
      function usar() {
        window.grecaptcha.ready(function () {
          window.grecaptcha.execute(chave, { action: 'submit' }).then(function (t) { clearTimeout(limite); ok(t); }, erro);
        });
      }
      if (window.grecaptcha && window.grecaptcha.execute) return usar();
      var s = el('script');
      s.src = 'https://www.recaptcha.net/recaptcha/api.js?render=' + encodeURIComponent(chave);
      s.onload = usar; s.onerror = erro;
      document.head.appendChild(s);
    });
  }
  /* A Tray recusa marcacao (< e >) e junta a mensagem em um paragrafo: os itens vao separados por =====.
     A quebra a cada 200 letras nao aparece no e-mail; evita que linhas muito longas cheguem com um espaco no meio de uma palavra.
     So o campo Empresa sai em linha propria, no fim do e-mail: por isso ele leva os dados do cliente. */
  function semMarca(t) { return limpo(String(t || '').replace(/[<>]/g, ' ')); }
  function textoEmail(itens, obs) {
    return semMarca(['PEDIDO DE COTA\u00c7\u00c3O (' + itens.length + (itens.length > 1 ? ' itens)' : ' item)')].concat(itens.map(function (p, i) {
      var c = codigos(p);
      return (i + 1) + ') ' + p.nome + (c ? ' | C\u00f3digo: ' + c : '') + ' | Quantidade: ' + p.qtd + (itens.length > 1 && p.url ? ' | ' + p.url : '');
    }), obs ? 'OBSERVA\u00c7\u00d5ES: ' + obs : []).join(' ===== '))
      .replace(/(.{1,200})(?: |$)/g, '$1\n').trim();
  }
  function linhaCliente() {
    var l = [contato.empresa || 'n\u00e3o informada'];
    [['Nome', contato.nome], ['Finalidade', finalidade()], ['CNPJ', contato.cnpj], ['Cidade/UF', [contato.cidade, contato.uf].filter(Boolean).join('/')], ['E-mail', contato.email]].forEach(function (x) {
      if (x[1]) l.push(x[0] + ': ' + x[1]);
    });
    return semMarca(l.join(' | ')).slice(0, 250);
  }
  /* Envia os itens com os dados do contato. Rejeita com 'avulso' quando so ha codigos digitados. */
  function enviarPedido(itens, obs) {
    enviando = true;
    return Promise.all(itens.map(completar)).then(function () {
      var base = itens.filter(function (p) { return p.id; })[0];
      if (!base) throw 'avulso';
      return fetch('/mvc/store/product/question?loja=' + document.documentElement.getAttribute('data-store') + '&IdProd=' + encodeURIComponent(base.id),
        { credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } });
    }).then(function (r) { return r.text(); }).then(function (html) {
      var f = new DOMParser().parseFromString(html, 'text/html').querySelector('form[data-ajax]');
      var chave = (html.match(/storeReCaptcha\.init\(\s*["']([^"']+)/) || [])[1];
      if (!f || !chave) throw 0;
      return captcha(chave).then(function (token) {
        var v = new URLSearchParams();
        v.set('user_name', contato.nome); v.set('user_company', linhaCliente()); v.set('user_email', contato.email);
        v.set('user_city', contato.cidade || ''); v.set('user_state', contato.uf || ''); v.set('user_phone', (contato.fone || '').replace(/\s/g, '').slice(0, 14));
        v.set('message', textoEmail(itens, obs)); v.set('product_id', f.querySelector('[name=product_id]').value);
        v.set('g-recaptcha-response', token);
        return fetch(f.getAttribute('action'), { method: 'POST', credentials: 'same-origin', body: v, headers: { 'X-Requested-With': 'XMLHttpRequest' } });
      });
    }).then(function (r) {
      if (!r.ok) throw 0;
      return r.text();
    }).then(function (html) {
      /* A Tray devolve o formulario nos dois casos: .blocoSucesso quando enviou, .blocoAlerta quando recusou (testado em 29/12). */
      if (!new DOMParser().parseFromString(html, 'text/html').querySelector('.blocoSucesso')) throw 0;
    }).then(function () { enviando = false; }, function (m) { enviando = false; throw m; });
  }
  function enviarEmail() {
    if (enviando) return;
    if (!lista.length) return aviso('Inclua pelo menos um item na lista.');
    var ruim = ['nome', 'email'].map(function (k) { return painel.querySelector('#flp-' + k); }).filter(function (i) {
      var mal = !limpo(i.value) || !i.checkValidity();
      if (mal) i.setAttribute('aria-invalid', 'true');
      return mal;
    });
    if (ruim.length) { ruim[0].focus(); return aviso(ruim[0].id === 'flp-nome' ? 'Preencha seu nome.' : 'Preencha um e-mail v\u00e1lido.'); }
    var botaoEnviar = painel.querySelector('.flp-gaveta .flp-email');
    botaoEnviar.disabled = true; aviso('Enviando...');
    enviarPedido(lista, contato.obs).then(function () {
      medir('cotacao_email', { cotacao_itens: lista.length });
      registrar('E-mail (lista)', lista);
      lista = []; delete contato.obs; painel.querySelector('#flp-obs').value = '';
      gravar(); atualizar(); aviso('');
      painel.classList.add('flp-enviado');
      painel.querySelector('.flp-pronto').hidden = false;
      painel.querySelector('.flp-gaveta').focus();
    }).catch(function (m) {
      aviso(m === 'avulso'
        ? (WHATS ? 'Para enviar s\u00f3 c\u00f3digos digitados, use o WhatsApp.' : 'Para enviar, inclua tamb\u00e9m pelo menos um produto da loja na lista.')
        : 'N\u00e3o conseguimos confirmar o envio. Sua lista continua aqui: tente de novo' + (WHATS ? ' ou envie pelo WhatsApp.' : '.'));
    }).then(function () { botaoEnviar.disabled = false; });
  }

  /* ---------- botoes na loja ---------- */
  function botaoAdicionar(pegar, url) {
    var b = botao('flp-add', '', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (b.classList.contains('flp-tem')) return abrir();
      var p = pegar();
      completar(adicionar(p, p.qtd || 1));
      recado.mostrar();
    });
    b.dataset.url = url;
    marcar(b);
    return b;
  }
  function montar() {
    var p = produtoAberto(), form = document.querySelector('#form_comprar');
    if (p && form && !document.querySelector('.flp-produto')) {
      var cx = el('div', 'flp-produto');
      var pegar = function () { p.qtd = qtdDaPagina(); return p; };
      var direto = el('div', 'flp-direto'), dados = { cotacao_codigo: p.modelo || p.ref };
      cx.appendChild(botaoAdicionar(pegar, p.url));
      cx.appendChild(el('span', 'flp-ou', 'Ou cote s\u00f3 este produto:'));
      if (WHATS) direto.appendChild(botaoWhats('flp-zap', 'WhatsApp', function () {
        return { texto: textoProduto(pegar()), itens: [Object.assign({}, p)], evento: 'whatsapp_produto', dados: dados };
      }));
      direto.appendChild(botaoEmail('flp-por-email', 'E-mail', function () {
        return { email: true, itens: [Object.assign({}, pegar())], evento: 'email_produto', dados: dados };
      }));
      direto.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-label', 'Cotar por ' + b.textContent); });
      cx.appendChild(direto);
      if (form.querySelector('.botao-sob-consulta')) {
        /* Sem preco: estes botoes entram no lugar do formulario de um item so e do "avise-me". */
        cx.insertBefore(el('p', '', 'Monte uma lista com tudo o que precisa e pe\u00e7a uma cota\u00e7\u00e3o s\u00f3.'), cx.firstChild);
        cx.insertBefore(el('h2', '', 'Pre\u00e7o sob consulta'), cx.firstChild);
        form.classList.add('flp-oculto');
      } else cx.classList.add('flp-com-preco');
      form.parentNode.insertBefore(cx, form.nextSibling);
    }
    document.querySelectorAll('.product > a.product-info[href]').forEach(function (a) {
      var c = a.parentNode;
      if (c.querySelector('.flp-add')) return;
      c.appendChild(botaoAdicionar(function () {
        var i = c.querySelector('.image img');
        return { nome: limpo(a.querySelector('.product-name').textContent), url: a.href, img: i ? i.getAttribute('data-src') || i.src : '' };
      }, a.href));
    });
  }
  function iniciar() {
    ler();
    flutuante = el('div', 'flp-flut');
    flutuante.appendChild(botao('flp-minha', '', abrir));
    if (WHATS) {
      var z = botaoWhats('flp-zap-flut', '', function () {
        var p = produtoAberto();
        if (p) p.qtd = qtdDaPagina();
        return { texto: p ? textoProduto(p) : 'Preciso de ajuda.\n' + textoPagina(), itens: p ? [p] : [], evento: 'whatsapp_flutuante', dados: {} };
      });
      z.setAttribute('aria-label', 'Falar com a Fluipress pelo WhatsApp');
      flutuante.appendChild(z);
    }
    document.body.appendChild(flutuante);
    criarRecado(); criarPainel(); criarTriagem(); montar(); atualizar(); contatoDaTray();
    var espera;
    new MutationObserver(function () { clearTimeout(espera); espera = setTimeout(montar, 150); }).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('storage', function (e) { if (e.key === CHAVE) { ler(); atualizar(); } });
    window.addEventListener('pageshow', function (e) { if (e.persisted) { ler(); atualizar(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
/* COTACAO FLUIPRESS fim */
/* LAYOUT CELULAR FLUIPRESS inicio - para desfazer, apague ate "LAYOUT CELULAR FLUIPRESS fim" */
;(function(){
  if(!window.matchMedia('(max-width:767px)').matches)return;
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
  // Nome do produto em tres partes: tipo, modelo e codigo. O texto continua o mesmo.
  function nome(n){
    if(n.querySelector('.flc-tipo'))return;
    var p=n.textContent.trim().replace(/\s+/g,' ').split(' - ');
    if(p.length<2)return;
    var ult=p[p.length-1],temCod=/\d/.test(ult)&&!/\s/.test(ult),cod=temCod?p.pop():'';
    var tipo=p.shift(),modelo=p.join(' - '),sep=' - ';
    // "Valvula de Retencao Gemels VU G3/8..." : o que vem depois da marca faz parte do modelo
    var m=/^(.*?\b(?:Rexroth|Gemels|Asco|Aventics|Hydrotechnik|Settima|Trafag|Hengst|Emerson))\s+(.+)$/i.exec(tipo);
    if(m){tipo=m[1];modelo=m[2]+(modelo?' - '+modelo:'');sep=' ';}
    if(!modelo&&!cod)return;
    n.textContent='';
    n.appendChild(el('span','flc-tipo',tipo));
    if(modelo){n.appendChild(el('span','flc-sep',sep));n.appendChild(el('span','flc-modelo',modelo));}
    if(cod){n.appendChild(el('span','flc-sep',' - '));n.appendChild(el('span',modelo?'flc-cod':'flc-modelo',cod));}
  }
  function cartoes(){
    document.querySelectorAll('.list-product .product').forEach(function(p){
      var n=p.querySelector('.product-name'),a=p.querySelector('a.product-info[href]');
      if(n)nome(n);
      if(a&&!p.querySelector('.product-button,.flc-ver')&&p.querySelector('.notify-me')){
        var v=el('a','flc-ver','Ver e cotar');v.href=a.href;p.appendChild(v);
      }
    });
  }
  function atalhos(){
    var menu=document.querySelectorAll('.nav-mobile .first-level>li');
    var banner=document.querySelector('.section-slideshow');
    if(banner&&menu.length&&!document.querySelector('.flc-areas')){
      var d=el('nav','flc-areas');d.setAttribute('aria-label','\u00c1reas da loja');
      menu.forEach(function(li){var o=li.querySelector('a');if(!o)return;var a=el('a','',o.textContent.trim());a.href=o.href;d.appendChild(a);});
      banner.parentNode.insertBefore(d,banner.nextSibling);
    }
    var info=document.querySelector('.catalog-header .catalog-info');
    if(!info||document.querySelector('.flc-tipos'))return;
    var aqui=location.pathname.replace(/\/$/,''),itens=[];
    document.querySelectorAll('.nav-mobile li').forEach(function(li){
      var o=li.querySelector(':scope>a');
      if(!o||o.pathname.replace(/\/$/,'')!==aqui||li.classList.contains('fp-all'))return;
      var f=li.querySelectorAll(':scope>ul>li:not(.fp-all)>a');
      if(f.length&&!itens.length)itens=[].slice.call(f);
    });
    if(!itens.length)return;
    var t=el('nav','flc-tipos');t.setAttribute('aria-label','Tipos desta categoria');
    itens.forEach(function(o){var a=el('a','',o.textContent.trim());a.href=o.href;t.appendChild(a);});
    info.parentNode.insertBefore(t,info);
  }
  function descricao(){
    var d=document.querySelector('.catalog-header .description');
    if(!d||d.textContent.trim().length<140||d.querySelector('.flc-mais'))return;
    var b=el('button','flc-mais','Ler mais');b.type='button';b.setAttribute('aria-expanded','false');
    d.classList.add('flc-fechado');
    b.addEventListener('click',function(){var f=d.classList.toggle('flc-fechado');b.textContent=f?'Ler mais':'Ler menos';b.setAttribute('aria-expanded',String(!f));});
    d.appendChild(b);
  }
  function rodape(){
    document.querySelectorAll('.footer .cols .box').forEach(function(b){
      var t=b.querySelector(':scope>.title'),l=b.querySelector(':scope>.overflow');
      if(!t||!l||b.classList.contains('box-infos')||b.classList.contains('flc-dobra'))return;
      b.classList.add('flc-dobra');t.setAttribute('role','button');t.tabIndex=0;t.setAttribute('aria-expanded','false');
      function troca(e){e.stopPropagation();t.setAttribute('aria-expanded',String(b.classList.toggle('flc-aberta')));}
      t.addEventListener('click',troca,true);
      t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();troca(e);}});
    });
    document.querySelectorAll('.footer a[href$="/seguranca"]').forEach(function(a){if(a.textContent.trim()==='Seguranca')a.textContent='Seguran\u00e7a';});
  }
  function tudo(){atalhos();descricao();rodape();cartoes();
    document.querySelectorAll('.list-product').forEach(function(l){var q=0;new MutationObserver(function(){if(!q){q=1;setTimeout(function(){q=0;cartoes();},60);}}).observe(l,{childList:true,subtree:true});});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tudo);else tudo();
})();
/* LAYOUT CELULAR FLUIPRESS fim */

/* FILTROS RECOLHIDOS FLUIPRESS inicio (para desfazer, apague ate "FILTROS RECOLHIDOS FLUIPRESS fim") */
(function () {
  function iniciar() {
    var raiz = document.documentElement, titulos = document.querySelectorAll('.smart-filter .filter-block>.filter-title');
    try {
      var largo = window.matchMedia('(min-width: 768px)').matches;
      [].forEach.call(titulos, function (t, i) {
        var bloco = t.parentNode, lista = t.nextElementSibling;
        if (!lista) return;
        var principal = largo && /filter-block-(brands|categories|availability)\b/.test(bloco.className) && lista.querySelectorAll('.filter-item').length > 1;
        var precoUsado = [].some.call(lista.querySelectorAll('.text'), function (c) { return c.value; });
        t.classList.toggle('closed', !(principal || precoUsado || lista.querySelector('.filter-input:checked')));
        if (!lista.id) lista.id = 'flp-filtro-' + i;
        t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0'); t.setAttribute('aria-controls', lista.id);
        var estado = function () { t.setAttribute('aria-expanded', String(!t.classList.contains('closed'))); };
        estado(); new MutationObserver(estado).observe(t, { attributes: true, attributeFilter: ['class'] });
        t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.click(); } });
      });
    } finally { raiz.classList.add('flp-fr'); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
/* FILTROS RECOLHIDOS FLUIPRESS fim */
/* FILTRO INTELIGENTE FLUIPRESS inicio (para desfazer, apague ate "FILTRO INTELIGENTE FLUIPRESS fim") */
/* Esconde as opcoes que dariam zero produto. Se o indice falhar, ficam todos os filtros da Tray. */
(function () {
  var INDICE = 'https://raw.githubusercontent.com/juarezskrieger/fotos-tray/claude/project-thread-sofyhr/filtro-inteligente/indice.json';
  function iniciar() {
    var form = document.querySelector('.smart-filter');
    if (!form || !window.fetch || !window.Map) return;
    var entradas = [].slice.call(form.querySelectorAll('.filter-input[value]')).filter(function (i) { return /^(brands|categories|availability|variants)\[\]$/.test(i.name); });
    if (!entradas.length) return;
    // valores vem da Tray em latin1 (%E7 = c cedilha)
    var ler = function (v) { return unescape(v.replace(/\+/g, ' ')); };
    var oculto = function (n) { var i = form.querySelector('input[type=hidden][name="' + n + '"]:not([disabled])'); return i ? i.value : ''; };
    var categoria = oculto('categoria'), busca = !!oculto('palavra_busca') || (/busca\.php/.test(location.pathname) && !/[?&]marca=[^&]/.test(location.search));
    var itens = entradas.map(function (el) {
      var li = el.closest('.filter-item'), q = li.querySelector('.filter-count'), v = ler(el.value), g = el.name === 'variants[]' ? 'v:' + v.split('||')[0] : el.name;
      return { el: el, li: li, bloco: el.closest('.filter-block'), q: q, texto: q ? q.textContent : '', n: q ? +q.textContent.replace(/\D/g, '') : 0, chave: el.name === 'variants[]' ? 'v:' + v : el.name + v, grupo: g, nome: li.querySelector('.filter-name').textContent.trim() };
    });
    var titulo = function (x) { return x.bloco.querySelector('.filter-title').textContent.trim(); };
    // pagina de marca: a Tray ja abre com a marca marcada; ela faz parte da pagina, nao e escolha do cliente
    var daPagina = function (x) { return x.el.name === 'brands[]' && !categoria && !busca && location.pathname.replace(/\//g, '') === x.nome.toLowerCase().replace(/[^a-z0-9]+/g, '-'); };
    var botao = form.querySelector('.filter-button'), textoBotao = botao ? botao.textContent.trim() : '';
    var caixa = document.createElement('div');
    caixa.className = 'flp-fi'; caixa.hidden = true;
    caixa.innerHTML = '<div class="flp-fi-topo"><strong>Filtros escolhidos</strong><button type="button" class="flp-fi-limpar">Limpar filtros</button></div><div class="flp-fi-lista"></div>';
    form.insertBefore(caixa, form.firstChild);
    var aviso = document.createElement('p');
    aviso.className = 'flp-fi-aviso'; aviso.setAttribute('role', 'status'); caixa.appendChild(aviso);
    var base = null, pedido = null, ultimo = null;

    function carregar() {
      if (!pedido) pedido = fetch(INDICE).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(preparar).then(function () { if (ultimo) mudou(ultimo); else calcular(); }, function () { base = null; pedido = null; });
      return pedido;
    }
    function preparar(I) {
      if (I.v !== 1) throw 0;
      var op = I.o.map(function (o) { return { k: 'v:' + I.g[o[0]] + '||' + o[1], g: 'v:' + I.g[o[0]] }; }), cat = {};
      Object.keys(I.c).forEach(function (id) { var a = [], ids = {}, i = id; while (I.c[i]) { ids[i] = 1; a.push({ k: 'categories[]' + I.c[i][0], g: 'categories[]' }); i = I.c[i][1]; } cat[id] = { ids: ids, a: a }; });
      var naPagina = {}; itens.forEach(function (x) { naPagina[x.chave] = 1; });
      var linhas = [], total = {};
      I.p.forEach(function (l) {
        var c = cat[l[1]];
        if (categoria && !c.ids[categoria]) return;
        var os = [{ k: 'brands[]' + I.m[l[2]], g: 'brands[]' }, { k: 'availability[]' + I.a[l[3]], g: 'availability[]' }].concat(c.a);
        for (var j = 4; j < l.length; j++) os.push(op[l[j]]);
        // na busca nao sabemos quais produtos a Tray achou: ficam os que so tem opcoes presentes na pagina (sobra algum, nunca falta)
        if (busca && !os.every(function (o) { return naPagina[o.k]; })) return;
        os.forEach(function (o) { total[o.k] = (total[o.k] || 0) + l[0]; });
        linhas.push({ n: l[0], os: os });
      });
      // a pagina tem mais produtos do que o indice nesta opcao = indice atrasado: a opcao nunca e escondida
      var atrasado = false;
      itens.forEach(function (x) { x.fixo = x.n > (total[x.chave] || 0); if (x.fixo) atrasado = true; });
      base = { linhas: linhas, exato: !busca && !atrasado };
    }
    function calcular() {
      var marcados = itens.filter(function (x) { return x.el.checked; }), escolhas = marcados.filter(function (x) { return !daPagina(x); });
      var preco = [].some.call(form.querySelectorAll('.filter-block-prices input'), function (i) { return !i.disabled && (i.type === 'checkbox' ? i.checked : i.value); });
      var ativo = !!(base && marcados.length && !marcados.some(function (x) { return x.fixo; })), soma = {}, total = 0;
      if (ativo) {
        var sel = {}, grupos = [];
        marcados.forEach(function (x) { if (!sel[x.grupo]) { sel[x.grupo] = {}; grupos.push(x.grupo); } sel[x.grupo][x.chave] = 1; });
        base.linhas.forEach(function (l) {
          var falta = null, faltas = 0;
          for (var i = 0; i < grupos.length && faltas < 2; i++) {
            var s = sel[grupos[i]];
            if (!l.os.some(function (o) { return s[o.k]; })) { faltas++; falta = grupos[i]; }
          }
          if (faltas > 1) return;
          if (!faltas) total += l.n;
          // dentro de um grupo a escolha soma (OU): o proprio grupo conta como se nada estivesse marcado nele
          l.os.forEach(function (o) { if (!faltas || o.g === falta) soma[o.k] = (soma[o.k] || 0) + l.n; });
        });
      }
      var exato = ativo && base.exato && !preco;
      itens.forEach(function (x) {
        var n = soma[x.chave] || 0;
        x.li.classList.toggle('flp-fi-off', ativo && !n && !x.el.checked && !x.fixo);
        if (x.q) { x.q.textContent = exato ? '(' + n + ')' : x.texto; x.q.classList.toggle('flp-fi-off', ativo && !exato); }
      });
      var blocos = [], some = 0;
      itens.forEach(function (x) { if (blocos.indexOf(x.bloco) < 0) blocos.push(x.bloco); });
      blocos.forEach(function (b) { var off = !b.querySelector('.filter-item:not(.flp-fi-off)'); b.classList.toggle('flp-fi-off', off); if (off) some++; });
      caixa.hidden = !escolhas.length;
      var lista = caixa.querySelector('.flp-fi-lista'); lista.textContent = '';
      escolhas.forEach(function (x) {
        var b = document.createElement('button'), t = document.createElement('span');
        b.type = 'button'; b.className = 'flp-fi-chip'; b.setAttribute('aria-label', 'Tirar o filtro ' + titulo(x) + ': ' + x.nome);
        t.textContent = x.nome; b.title = titulo(x); b.appendChild(t); b.insertAdjacentHTML('beforeend', '<i aria-hidden="true">&times;</i>');
        b.addEventListener('click', function () { x.el.checked = false; mudou(b); var f = caixa.hidden ? botao : caixa.querySelector('.flp-fi-limpar'); if (f) f.focus({ preventScroll: true }); });
        lista.appendChild(b);
      });
      aviso.textContent = some ? 'Mostrando s\u00f3 as op\u00e7\u00f5es que combinam com a sua escolha.' : '';
      if (botao) botao.textContent = exato && escolhas.length && total ? 'Ver ' + total.toLocaleString('pt-BR') + (total === 1 ? ' produto' : ' produtos') : textoBotao;
    }
    // o que esta sob o dedo nao pode pular quando grupos acima somem
    function mudou(alvo) {
      var antes = alvo.getBoundingClientRect().top; calcular();
      if (!alvo.isConnected || !alvo.offsetParent) return;
      var d = alvo.getBoundingClientRect().top - antes; if (!d) return;
      for (var e = alvo.parentElement; e && e !== document.body; e = e.parentElement) if (/(auto|scroll)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight) { e.scrollTop += d; return; }
      window.scrollBy({ top: d, behavior: 'instant' });
    }
    form.addEventListener('change', function (ev) {
      var a = ev.target; if (!a.classList.contains('filter-input')) return;
      ultimo = a.closest('.filter-item') || a; mudou(ultimo); if (!base) carregar();
    });
    caixa.querySelector('.flp-fi-limpar').addEventListener('click', function () {
      // se a lista de produtos ja esta filtrada, volta para a pagina sem filtro
      if (/[?&](variants|brands|categories|availability|prices)(%5B|\[)/i.test(location.search)) {
        var q = /\.php$/.test(location.pathname) ? location.search.slice(1).split('&').filter(function (p) { return p && !/^((variants|brands|categories|availability|prices)(%5B|\[)|pg=)/i.test(p); }) : [];
        location.href = location.pathname + (q.length ? '?' + q.join('&') : '');
      } else { itens.forEach(function (x) { if (!daPagina(x)) x.el.checked = false; }); calcular(); if (botao) botao.focus({ preventScroll: true }); }
    });
    // o indice so e baixado quando o cliente chega perto dos filtros, ou se ja ha filtro marcado
    var perto = function () { if (!base) carregar(); };
    ['pointerover', 'touchstart', 'focusin'].forEach(function (e) { form.addEventListener(e, perto, { once: true, passive: true }); });
    var abrir = document.querySelector('.button-filter-mobile'); if (abrir) abrir.addEventListener('click', perto);
    var conferir = function () { calcular(); if (itens.some(function (x) { return x.el.checked; })) perto(); };
    conferir(); window.addEventListener('pageshow', conferir);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
/* FILTRO INTELIGENTE FLUIPRESS fim */
/* PROPOSTA INSTITUCIONAL inicio - para desfazer, apague ate "PROPOSTA INSTITUCIONAL fim" */
;(function(){
var SRC='https://raw.githubusercontent.com/juarezskrieger/fotos-tray/b517ec902fa35c1a2dbca47309510cd0e98e596e/site-na-loja/institucional.json',M={"nav":"<li class=\"fx-i s\"><a href=\"/?ver=empresa\"><div class=\"name\">Empresa</div></a><div class=\"fx-drop\"><div><a href=\"/?ver=empresa\">A Fluipress</a><a href=\"/?ver=compliance\">Compliance</a><a href=\"/?ver=privacidade\">Privacidade e LGPD</a></div></div></li><li class=\"fx-i s\"><a href=\"/?ver=solucoes\"><div class=\"name\">Solu\u00e7\u00f5es</div></a><div class=\"fx-drop\"><div><b>Por aplica\u00e7\u00e3o</b><a href=\"/?ver=sistemas-hidraulicos\">Sistemas hidr\u00e1ulicos</a><a href=\"/?ver=sistemas-pneumaticos\">Sistemas pneum\u00e1ticos</a><a href=\"/?ver=hidrogenio\">Solu\u00e7\u00f5es para hidrog\u00eanio</a><a href=\"/?ver=industria-4-0\">Ind\u00fastria 4.0</a><a href=\"/?ver=analise-de-oleo\">An\u00e1lise de \u00f3leo</a></div></div></li><li class=\"fx-i s w\"><a href=\"/?ver=servicos\"><div class=\"name\">Servi\u00e7os</div></a><div class=\"fx-drop\"><div><b>Reparos em componentes</b><a href=\"/?ver=reparo-bombas\">Reparo de bombas hidr\u00e1ulicas</a><a href=\"/?ver=reparo-motores\">Reparo de motores hidr\u00e1ulicos</a><a href=\"/?ver=reparo-valvulas\">Reparo de v\u00e1lvulas proporcionais</a><a href=\"/?ver=reparo-cilindros\">Reparo de cilindros hidr\u00e1ulicos</a><a href=\"/?ver=reparo-unidades\">Reparo de unidades hidr\u00e1ulicas</a><a href=\"/?ver=reparo-servomotores\">Reparo de servomotores e drives</a></div><div><b>Servi\u00e7os especiais</b><a href=\"/?ver=servico-de-campo\">Servi\u00e7o de campo</a><a href=\"/?ver=contrato-de-manutencao\">Contrato de manuten\u00e7\u00e3o preventiva</a><a href=\"/?ver=condition-monitoring\">Condition Monitoring</a><a href=\"/?ver=filtracao\">Filtra\u00e7\u00e3o</a><a href=\"/?ver=retrofit\">Retrofit</a></div></div></li><li class=\"fx-i s w\"><a href=\"/?ver=segmentos\"><div class=\"name\">Segmentos</div></a><div class=\"fx-drop\"><div><a href=\"/?ver=papel-e-celulose\">Papel e celulose</a><a href=\"/?ver=madeireiro\">Madeireiro</a><a href=\"/?ver=metal-mecanico\">Metal mec\u00e2nico</a><a href=\"/?ver=siderurgia-e-fundicao\">Siderurgia e fundi\u00e7\u00e3o</a><a href=\"/?ver=cimento\">Cimento</a><a href=\"/?ver=borracha\">Borracha</a><a href=\"/?ver=impressao\">Impress\u00e3o</a><a href=\"/?ver=textil\">T\u00eaxtil</a><a href=\"/?ver=alimenticio\">Aliment\u00edcio</a><a href=\"/?ver=plastico\">Pl\u00e1stico</a><a href=\"/?ver=automotivo\">Automotivo</a><a href=\"/?ver=eletrodomesticos-e-eletroeletronicos\">Eletrodom\u00e9sticos e eletroeletr\u00f4nicos</a><a href=\"/?ver=geracao-de-energia\">Gera\u00e7\u00e3o de energia</a><a href=\"/?ver=naval\">Naval</a><a href=\"/?ver=offshore\">Offshore</a></div></div></li><li class=\"fx-i pr\"><a href=\"/?ver=loja\"><div class=\"name\">Produtos</div></a></li><li class=\"fx-i s w\"><a href=\"/?ver=marcas\"><div class=\"name\">Marcas</div></a><div class=\"fx-drop\"><div><b>Marcas que distribu\u00edmos</b><a href=\"/?ver=solucoes-bosch-rexroth\">Bosch Rexroth</a><a href=\"/?ver=solucoes-aventics\">Emerson AVENTICS</a><a href=\"/?ver=solucoes-asco\">Emerson ASCO</a><a href=\"/?ver=solucoes-hydraforce\">HydraForce</a><a href=\"/?ver=solucoes-hengst\">Hengst</a><a href=\"/?ver=solucoes-gemels\">Gemels</a><a href=\"/?ver=solucoes-hydrotechnik\">Hydrotechnik</a><a href=\"/?ver=solucoes-unipulse\">Unipulse</a></div><div><b>Saiba mais</b><a href=\"/?ver=solucoes-emerson\">Todo o portf\u00f3lio Emerson</a><a href=\"/?ver=ce-partner\">CE Partner Bosch Rexroth</a></div></div></li><li class=\"fx-i\"><a href=\"/?ver=na-pratica\"><div class=\"name\">Na Pr\u00e1tica</div></a></li><li class=\"fx-i s\"><a href=\"/?ver=contato\"><div class=\"name\">Contato</div></a><div class=\"fx-drop\"><div><a href=\"/?ver=contato\">Fale conosco</a><a href=\"/?ver=sac\">SAC</a><a href=\"/?ver=trabalhe-conosco\">Trabalhe conosco</a><a href=\"/?ver=ouvidoria\">Ouvidoria</a></div></div></li>","topo":"<div class=\"container\"><p><a href=\"tel:+554721033400\">(47) 2103-3400</a><span>Segunda a sexta, das 8h \u00e0s 12h e das 13h \u00e0s 17h30</span></p><nav aria-label=\"Redes sociais\"><a href=\"https://www.facebook.com/fluipress/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Facebook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M14.5 8.5H17V5h-2.5C12 5 10.5 6.7 10.5 9v2.500H8V15h2.500v7H14v-7h2.500l.5-3.500h-3V9.200c0-.4.2-.7.5-.7z\" fill=\"currentColor\" stroke=\"none\"/></svg></a><a href=\"https://www.instagram.com/fluipress/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Instagram\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4.5\"/><circle cx=\"12\" cy=\"12\" r=\"3.7\"/><circle cx=\"16.7\" cy=\"7.3\" r=\".6\"/></svg></a><a href=\"https://www.youtube.com/channel/UCJl3W9ppDZ3hPWWRqySOHpQ\" target=\"_blank\" rel=\"noopener\" aria-label=\"YouTube\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"3.5\"/><path d=\"M10.5 9.5v5l4-2.500z\" fill=\"currentColor\"/></svg></a><a href=\"https://www.linkedin.com/company/fluipress-automa-o\" target=\"_blank\" rel=\"noopener\" aria-label=\"LinkedIn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 10v9M9.5 19v-9M9.5 14c0-2.500 1.5-4 3.7-4S17 11.5 17 14v5M5 6.2v.1\"/></svg></a></nav></div>","acoes":"<button type=\"button\" aria-label=\"Buscar produtos\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M15.5 15.5L21 21\"/></svg></button>","mob":"<a class=\"lj\" href=\"/?ver=loja\">Produtos: visitar a loja</a><details><summary>Empresa</summary><a href=\"/?ver=empresa\">A Fluipress</a><a href=\"/?ver=compliance\">Compliance</a><a href=\"/?ver=privacidade\">Privacidade e LGPD</a></details><details><summary>Solu\u00e7\u00f5es</summary><a href=\"/?ver=solucoes\">Ver tudo</a><a href=\"/?ver=sistemas-hidraulicos\">Sistemas hidr\u00e1ulicos</a><a href=\"/?ver=sistemas-pneumaticos\">Sistemas pneum\u00e1ticos</a><a href=\"/?ver=hidrogenio\">Solu\u00e7\u00f5es para hidrog\u00eanio</a><a href=\"/?ver=industria-4-0\">Ind\u00fastria 4.0</a><a href=\"/?ver=analise-de-oleo\">An\u00e1lise de \u00f3leo</a></details><details><summary>Servi\u00e7os</summary><a href=\"/?ver=servicos\">Ver tudo</a><a href=\"/?ver=reparo-bombas\">Reparo de bombas hidr\u00e1ulicas</a><a href=\"/?ver=reparo-motores\">Reparo de motores hidr\u00e1ulicos</a><a href=\"/?ver=reparo-valvulas\">Reparo de v\u00e1lvulas proporcionais</a><a href=\"/?ver=reparo-cilindros\">Reparo de cilindros hidr\u00e1ulicos</a><a href=\"/?ver=reparo-unidades\">Reparo de unidades hidr\u00e1ulicas</a><a href=\"/?ver=reparo-servomotores\">Reparo de servomotores e drives</a><a href=\"/?ver=servico-de-campo\">Servi\u00e7o de campo</a><a href=\"/?ver=contrato-de-manutencao\">Contrato de manuten\u00e7\u00e3o preventiva</a><a href=\"/?ver=condition-monitoring\">Condition Monitoring</a><a href=\"/?ver=filtracao\">Filtra\u00e7\u00e3o</a><a href=\"/?ver=retrofit\">Retrofit</a></details><details><summary>Segmentos</summary><a href=\"/?ver=segmentos\">Ver tudo</a><a href=\"/?ver=papel-e-celulose\">Papel e celulose</a><a href=\"/?ver=madeireiro\">Madeireiro</a><a href=\"/?ver=metal-mecanico\">Metal mec\u00e2nico</a><a href=\"/?ver=siderurgia-e-fundicao\">Siderurgia e fundi\u00e7\u00e3o</a><a href=\"/?ver=cimento\">Cimento</a><a href=\"/?ver=borracha\">Borracha</a><a href=\"/?ver=impressao\">Impress\u00e3o</a><a href=\"/?ver=textil\">T\u00eaxtil</a><a href=\"/?ver=alimenticio\">Aliment\u00edcio</a><a href=\"/?ver=plastico\">Pl\u00e1stico</a><a href=\"/?ver=automotivo\">Automotivo</a><a href=\"/?ver=eletrodomesticos-e-eletroeletronicos\">Eletrodom\u00e9sticos e eletroeletr\u00f4nicos</a><a href=\"/?ver=geracao-de-energia\">Gera\u00e7\u00e3o de energia</a><a href=\"/?ver=naval\">Naval</a><a href=\"/?ver=offshore\">Offshore</a></details><details><summary>Marcas</summary><a href=\"/?ver=marcas\">Ver tudo</a><a href=\"/?ver=solucoes-bosch-rexroth\">Bosch Rexroth</a><a href=\"/?ver=solucoes-aventics\">Emerson AVENTICS</a><a href=\"/?ver=solucoes-asco\">Emerson ASCO</a><a href=\"/?ver=solucoes-hydraforce\">HydraForce</a><a href=\"/?ver=solucoes-hengst\">Hengst</a><a href=\"/?ver=solucoes-gemels\">Gemels</a><a href=\"/?ver=solucoes-hydrotechnik\">Hydrotechnik</a><a href=\"/?ver=solucoes-unipulse\">Unipulse</a><a href=\"/?ver=solucoes-emerson\">Todo o portf\u00f3lio Emerson</a><a href=\"/?ver=ce-partner\">CE Partner Bosch Rexroth</a></details><a href=\"/?ver=na-pratica\">Na Pr\u00e1tica</a><details><summary>Contato</summary><a href=\"/?ver=contato\">Fale conosco</a><a href=\"/?ver=sac\">SAC</a><a href=\"/?ver=trabalhe-conosco\">Trabalhe conosco</a><a href=\"/?ver=ouvidoria\">Ouvidoria</a></details><a href=\"/?ver=orcamento\">Solicitar or\u00e7amento</a>","conta":"<div class=\"hd\"><canvas class=\"fx-flow\" data-flow aria-hidden=\"true\"></canvas><button type=\"button\" class=\"x\" data-x aria-label=\"Fechar\">&times;</button><h2>Sua conta Fluipress</h2><p>Acompanhe pedidos, repita compras e guarde seus endere\u00e7os.</p></div><div class=\"bd\"><h3>J\u00e1 tenho cadastro</h3><p>Entre com e-mail, CPF ou CNPJ.</p><a class=\"fx-btn\" href=\"/my-account/login\"><span>Entrar</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a><hr><h3>Primeira compra</h3><p>O cadastro serve para pessoa f\u00edsica ou empresa.</p><a class=\"fx-btn alt\" href=\"/cadastro\"><span>Criar conta</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a><a class=\"lk\" href=\"/?ver=orcamento\">S\u00f3 quero um or\u00e7amento, sem cadastro</a></div>","hor":"Segunda a sexta, das 8h \u00e0s 12h e das 13h \u00e0s 17h30","fotos":{"/hidraulica":"https://fluipress.com.br/wp-content/uploads/2025/10/188039-A10_Serie-32_0032_rb2_v2_300_editada-1024x681.jpg","/pneumatica":"https://fluipress.com.br/wp-content/uploads/2024/06/Fuehrungszylinder-23537-ib_cbc781284e.jpg","/eletronica":"https://fluipress.com.br/wp-content/uploads/2026/10/Banner-Fluipress.png","/processo":"https://fluipress.com.br/wp-content/uploads/2026/12/Hero-desktop-Emerson-correto.jpg"},"pontes":[["bomba","Sua bomba pode voltar a trabalhar","Antes de trocar, fale com quem repara. A Fluipress faz manuten\u00e7\u00e3o e conserto de bombas hidr\u00e1ulicas.","reparo-bombas","Reparo de bombas","https://fluipress.com.br/wp-content/uploads/2025/11/LES09827-1024x683.jpg"],["motor(es)? (hidraulic|de (pistoes|engrenagem))","Seu motor hidr\u00e1ulico tem conserto?","A Fluipress faz manuten\u00e7\u00e3o e conserto de motores hidr\u00e1ulicos.","reparo-motores","Reparo de motores","https://fluipress.com.br/wp-content/uploads/2025/11/LES09827-1024x683.jpg"],["proporciona|servovalvula","V\u00e1lvula proporcional tamb\u00e9m se repara","A Fluipress faz manuten\u00e7\u00e3o e conserto de v\u00e1lvulas proporcionais.","reparo-valvulas","Reparo de v\u00e1lvulas","https://fluipress.com.br/wp-content/uploads/2025/11/LES09827-1024x683.jpg"],["servomotor|servodrive|inversor|drives","Servomotor ou drive parado?","A Fluipress faz manuten\u00e7\u00e3o e conserto de servomotores e drives.","reparo-servomotores","Reparo de servomotores e drives","https://fluipress.com.br/wp-content/uploads/2025/11/LES09858-1024x683.jpg"],["filtro|filtra","\u00d3leo limpo, m\u00e1quina rodando","Al\u00e9m dos elementos filtrantes, a Fluipress cuida da filtra\u00e7\u00e3o do seu \u00f3leo.","filtracao","Conhe\u00e7a a filtra\u00e7\u00e3o","https://fluipress.com.br/wp-content/uploads/2025/11/LES09858-1024x683.jpg"],["sensor|medicao|diagnostico|minimess","Saiba da falha antes da parada","Com monitoramento, a equipe acompanha a condi\u00e7\u00e3o da sua m\u00e1quina.","condition-monitoring","Conhe\u00e7a o Condition Monitoring","https://fluipress.com.br/wp-content/uploads/2025/11/LES09858-1024x683.jpg"],["pneumatic","Precisa do sistema completo?","A Fluipress projeta e fabrica sistemas pneum\u00e1ticos sob medida.","sistemas-pneumaticos","Sistemas pneum\u00e1ticos","https://fluipress.com.br/wp-content/uploads/2024/06/Fuehrungszylinder-23537-ib_cbc781284e.jpg"],["processo|solenoide|asco","Emerson, com apoio de quem conhece","Conte a aplica\u00e7\u00e3o e a nossa equipe ajuda a escolher o componente certo.","solucoes-emerson","Solu\u00e7\u00f5es Emerson","https://fluipress.com.br/wp-content/uploads/2026/12/Hero-desktop-Emerson-correto.jpg"],["hidraulic","Precisa do sistema completo?","A Fluipress projeta e fabrica unidades e sistemas hidr\u00e1ulicos.","sistemas-hidraulicos","Sistemas hidr\u00e1ulicos","https://fluipress.com.br/wp-content/uploads/2024/06/Prancheta-6-3-1024x844.png"],["","A pe\u00e7a certa e quem sabe instalar","Manuten\u00e7\u00e3o, reparo e projeto de sistemas hidr\u00e1ulicos, pneum\u00e1ticos e eletr\u00f4nicos.","servicos","Conhe\u00e7a os servi\u00e7os","https://fluipress.com.br/wp-content/uploads/2025/11/LES09858-1024x683.jpg"]],"vitrines":{"reparo-bombas":["category_id=35","Bombas novas na loja","/hidraulica/bombas-hidraulicas"],"reparo-motores":["category_id=71","Motores novos na loja","/hidraulica/motores-hidraulicos"],"reparo-valvulas":["category_id=21","V\u00e1lvulas proporcionais na loja","/valvulas-hidraulicas/valvulas-direcionais-proporcionais"],"reparo-servomotores":["category_id=23","Servomotores na loja","/eletronica/servomotores"],"filtracao":["category_id=67","Filtros na loja","/hidraulica/filtros-e-elementos-filtrantes"],"condition-monitoring":["category_id=11","Sensores e medi\u00e7\u00e3o na loja","/hidraulica/diagnostico-e-medicao-hidraulica"],"analise-de-oleo":["category_id=67","Filtros na loja","/hidraulica/filtros-e-elementos-filtrantes"],"sistemas-hidraulicos":["category_id=3","V\u00e1lvulas hidr\u00e1ulicas na loja","/valvulas-hidraulicas"],"sistemas-pneumaticos":["category_id=31","V\u00e1lvulas pneum\u00e1ticas na loja","/pneumatica/valvulas-pneumaticas"],"solucoes-bosch-rexroth":["category_id=35&brand=Bosch%20Rexroth","Bombas Bosch Rexroth na loja","/hidraulica/bombas-hidraulicas"],"solucoes-aventics":["category_id=75","Cilindros AVENTICS na loja","/pneumatica/cilindros-pneumaticos"],"solucoes-asco":["category_id=277","V\u00e1lvulas solenoides ASCO na loja","/emerson-asco"],"solucoes-hengst":["category_id=137","Elementos filtrantes Hengst na loja","/hengst"],"solucoes-gemels":["brand=Gemels","Gemels na loja","/gemels"],"solucoes-hydrotechnik":["brand=Hydrotechnik","Hydrotechnik na loja","/hydrotechnik"],"solucoes-emerson":["brand=Emerson%20Asco","Emerson na loja","/emerson-asco"]}},S={P:{}},box,home,main,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover)').matches,body=document.body,tick=[],T0=document.title,J=null,CH='fx:'+SRC.slice(-70);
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
 $('.fx-hist',root).forEach(function(h){var d=null;h.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')d={x:e.clientX,s:h.scrollLeft}});window.addEventListener('pointermove',function(e){if(d){h.classList.add('drag');h.scrollLeft=d.s-(e.clientX-d.x)}});window.addEventListener('pointerup',function(){d=null;h.classList.remove('drag')});var bs=$('[data-h]',h.parentNode);function lim(){bs[0].disabled=h.scrollLeft<8;bs[1].disabled=h.scrollLeft+h.clientWidth>h.scrollWidth-8}bs.forEach(function(b){b.onclick=function(){h.scrollBy({left:b.dataset.h*(h.clientWidth+16),behavior:calm?'auto':'smooth'})}});h.addEventListener('scroll',lim,{passive:true});addEventListener('resize',lim);setTimeout(lim,60)});
 $('[data-orc]',root).forEach(orc);/* fx-zapj: abre a janelinha de WhatsApp da loja */$('a[href*="whatsapp.com"],a[href*="wa.me"]',root).forEach(function(a){var b=el('button',a.className,a.innerHTML);b.type='button';if(!a.classList.contains('fx-btn'))b.classList.add('fx-wl');else if(1){b.classList.add('fx-wa');var ic=document.querySelector('.flp-zap-flut svg'),v=b.querySelector('svg');if(ic&&v){v.remove();b.prepend(ic.cloneNode(true))}}b.onclick=function(){var z=document.querySelector('.flp-zap-flut');if(z)z.click()};a.replaceWith(b)});$('[data-car]',root).forEach(car);$('[data-cp]',root).forEach(function(c){c.lastElementChild.addEventListener('input',function(){c.style.setProperty('--x',this.value+'%')})});$('[data-sv]',root).forEach(servicos);$('[data-f6]',root).forEach(form6);$('[data-vid]',root).forEach(video);
 onScroll();
}
/* cabecalho, painel de produtos e rodape: iguais no site e na loja */
function menu(){var D=document.documentElement,h=document.querySelector('.header'),bg=h&&h.querySelector('.bg'),lg=h&&h.querySelector('.block-logo'),nav=h&&h.querySelector('.nav');if(!lg)return;
 if(!h.querySelector('.fx-inst')){bg.prepend(el('div','fx-top',M.topo));lg.after(el('ul','fx-inst',M.nav));h.querySelector('.fx-inst').after(el('div','fx-acts',M.acoes))}
 var b=h.querySelector('.fx-acts button');b.onclick=function(){var o=D.classList.toggle('fx-busca'),i=h.querySelector('.search-wrapper input:not([type=hidden])');b.setAttribute('aria-expanded',o);if(o&&i)i.focus()};
 if(!nav)return;var pr=h.querySelector('.fx-inst .pr'),pa=pr.firstElementChild,F=$('.list>.first-level',nav),t=0,cur=F.filter(function(f){return A&&f===A.f})[0]||F[0];
 function at(f){F.forEach(function(x){x.classList.toggle('at',x===f)})}if(cur)at(cur);
 nav.querySelector('.container').appendChild(el('div','fx-mf','<a href="/?ver=loja">Ver toda a loja</a><a href="/?ver=marcas">Todas as marcas</a><span>Precisa de v\u00e1rios itens? <a href="/?ver=orcamento">Pe\u00e7a um or\u00e7amento</a></span>'));
 function op(v,w){clearTimeout(t);t=setTimeout(function(){D.classList.toggle('fx-mega',v);pa.setAttribute('aria-expanded',v);if(!v&&cur)at(cur)},w)}
 function mouse(f){return function(e){if(e.pointerType==='mouse')f()}}
 [pr,nav].forEach(function(e){e.addEventListener('pointerenter',mouse(function(){op(true,e===pr?90:0)}));e.addEventListener('pointerleave',mouse(function(){op(false,220)}))});
 F.forEach(function(f){var z=0;f.addEventListener('pointerenter',mouse(function(){z=setTimeout(function(){at(f)},70)}));f.addEventListener('pointerleave',function(){clearTimeout(z)});f.addEventListener('focusin',function(){at(f)})});
 pa.addEventListener('click',function(e){if(!fine&&innerWidth>=1000&&!D.classList.contains('fx-mega')){e.preventDefault();e.stopPropagation();op(true,0)}},true);
 pa.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();op(true,0);setTimeout(function(){F[0].querySelector('a').focus()},60)}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')op(false,0)});document.addEventListener('pointerdown',function(e){if(!e.target.closest('.header'))op(false,0)});
 nav.addEventListener('focusout',function(e){if(e.relatedTarget&&!nav.contains(e.relatedTarget))op(false,0)});nav.addEventListener('click',function(e){if(e.target.closest('a'))op(false,0)})}
function pe(){var f=document.querySelector('.footer');if(!f)return;rodape();f.prepend(el('div','',''));var c=document.createElement('canvas');c.className='fx-flow';c.setAttribute('aria-hidden','true');f.firstChild.replaceWith(c);flow(c);
 var bx=f.querySelectorAll('.cols .box')[1];if(bx){var n=el('div','box','<div class="title">Produtos</div><div class="overflow"><ul class="list">'+$('.nav .first-level>a').map(function(a){return'<li><a href="'+a.href+'">'+a.textContent.trim()+'</a></li>'}).join('')+'<li><a href="/?ver=marcas">Marcas</a></li><li><a href="/?ver=loja">Toda a loja</a></li></ul></div>');bx.before(n);
  if(innerWidth<768&&bx.classList.contains('flc-dobra')){n.classList.add('flc-dobra');var t=n.firstChild;t.setAttribute('role','button');t.tabIndex=0;t.setAttribute('aria-expanded','false');var g=function(){t.setAttribute('aria-expanded',n.classList.toggle('flc-aberta'))};t.onclick=g;t.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();g()}}}}}
/* onde estou na arvore da loja: area (f) e item (l) */
var A=null;function area(){var us=[location.pathname].concat($('.site-main .breadcrumb a').map(function(a){return a.pathname}).reverse());us.some(function(u){u=u.replace(/\/$/,'');return u.length>1&&$('.header .nav .list a').some(function(a){if(a.pathname.replace(/\/$/,'')!==u)return false;A={f:a.closest('.first-level'),l:a.closest('li'),u:u};return true})})}
function esc(s){return s.replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
/* faixa de abertura das paginas da loja */
function abre(){var p=body.className+' '+document.documentElement.className,bc=main.querySelector('.breadcrumb'),pd=main.querySelector('.product-wrapper');
 if(pd){if(bc){var t=el('div','fx','<div class="fx-tr"><canvas class="fx-flow" data-flow aria-hidden="true"></canvas><div class="c"></div></div>');var k0=bc.cloneNode(true);$('[itemprop],[itemscope]',k0).concat(k0).forEach(function(n){['itemprop','itemscope','itemtype'].forEach(function(a){n.removeAttribute(a)})});t.querySelector('.c').appendChild(k0);main.prepend(t);wire(t)}return}
 if(/^\/(cadastro|contato)\/?$/.test(location.pathname))return;var pt=main.querySelector('.page-title'),h=main.querySelector('h1');if(!h&&pt){h=document.createElement('h1');h.textContent=pt.textContent.trim();pt.remove()}if(!h||h.closest('.fx'))return;
 var mk=document.title.match(/ - Marca (.+?) - /),bq=new URLSearchParams(location.search).get('palavra_busca');if(mk){h.textContent=mk[1];if(bc)bc.lastElementChild.querySelector('span').textContent='Marcas'}else if(/busca\.php/.test(location.pathname)&&h.textContent.trim())h.textContent='Resultados para \u201c'+h.textContent.trim().toUpperCase()+'\u201d';var s=el('section','fx-ph lo','<canvas class="fx-flow" data-flow aria-hidden="true"></canvas><div class="c"></div>'),w=el('div','fx'),c=s.querySelector('.c'),k=main.querySelector('.catalog-block'),ds=k&&k.querySelector('.catalog-header .description');
 w.appendChild(s);if(bc)c.appendChild(bc);c.appendChild(h);
 if(A&&k){var i=M.fotos[A.f.querySelector('a').pathname];if(i)s.insertBefore(el('div','pi','<img alt="" src="'+i+'">'),s.firstChild)}
 if(ds){var tx=$('p',ds).map(function(q){return q.textContent.trim()}).filter(function(q){return q.length>40})[0]||'';if(!tx&&ds.textContent.trim().length>40)tx=ds.textContent.trim();if(tx){var q=document.createElement('p');q.textContent=tx;c.appendChild(q)}var sb=el('div','fx-sob');sb.appendChild(ds);k.querySelector('.col-content').appendChild(sb)}
 if(A&&k&&A.u===location.pathname.replace(/\/$/,'')){var u=A.l.querySelector(':scope>ul');if(u){var n=el('nav','fx-ch',$(':scope>li:not(.fp-all)>a',u).slice(0,innerWidth<768?30:9).map(function(a){return'<a href="'+a.href+'">'+esc(a.textContent.trim())+'</a>'}).join(''));n.setAttribute('aria-label','Tipos');c.appendChild(n)}}
 if(k)k.classList.add('fx-h');body.classList.add('fx-ht');main.prepend(w);wire(w);new MutationObserver(function(){if(main.firstElementChild!==w)main.prepend(w)}).observe(main,{childList:true})}
/* filtros: os primeiros abertos, os demais recolhidos (clique abre) */
function filtros(){var b=document.getElementById('sidebar-category');if(!b||innerWidth<768)return;function f(){var t=$('.filter-title',b);if(t.length<6)return false;t.forEach(function(x,i){var l=x.nextElementSibling;if(i>3&&!(l&&l.querySelector('input:checked')))x.classList.add('closed')});return true}if(!f()){var o=new MutationObserver(function(){if(f())o.disconnect()});o.observe(b,{childList:true,subtree:true})}}
function inicio(){$('.breadcrumb a').forEach(function(a){if(a.pathname==='/'){var s=a.querySelector('span')||a;s.textContent='In\u00edcio';a.href='/?ver=inicio'}});$('.footer a[href$="/empresa"]').forEach(function(a){a.href='/?ver=empresa'})}
/* da loja para os servicos */
function ponte(){if(!main.querySelector('.catalog-block,.product-wrapper'))return;var t=(($('.site-main .breadcrumb').map(function(b){return b.textContent}).join(' '))+' '+(document.querySelector('h1')||{}).textContent).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),x=M.pontes.filter(function(p){return new RegExp(p[0]).test(t)})[0];if(!x)return;
 var e=el('div','fx','<section class="fx-x"><canvas class="fx-flow" data-flow aria-hidden="true"></canvas><div class="c"><div><h2>'+x[1]+'</h2><p>'+x[2]+'</p><div class="fx-btns"><a class="fx-btn" href="/?ver='+x[3]+'"><span>'+x[4]+'</span></a><a class="fx-btn alt" href="/?ver=contato"><span>Falar com a equipe</span></a></div></div><img loading="lazy" alt="" src="'+x[5]+'"></div></section>');main.appendChild(e);wire(e)}
/* dos servicos para a loja: produtos de verdade */
function vitrine(k){var v=M.vitrines[k];if(!v)return;fetch('/web_api/products?available=1&limit=30&'+v[0]).then(function(r){return r.json()}).then(function(j){var a=j.Products.map(function(p){return p.Product}).filter(function(p){return p.ProductImage&&p.ProductImage[0]&&p.ProductImage[0].https}),st=Math.max(1,Math.floor(a.length/4)),l=a.filter(function(p,i){return i%st===0}).slice(0,4);if(l.length<4||ver()!==k)return;
 var e=el('section','fx-sec tint','<div class="c"><div class="fx-hh"><h2>'+v[1]+'</h2><a class="fx-btn alt" href="'+v[2]+'"><span>Ver todos na loja</span></a></div><div class="fx-pc">'+l.map(function(p){var i=p.ProductImage[0];return'<a href="'+esc(new URL(p.url.https).pathname)+'"><img loading="lazy" alt="" src="'+esc((i.thumbs&&i.thumbs[180]||i).https)+'"><b>'+esc(p.name)+'</b></a>'}).join('')+'</div></div>'),c=box.querySelector('.fx-cta');if(c)c.before(e);else box.appendChild(e)}).catch(function(){})}
/* busca grande na entrada da loja */
function buscaLoja(r){var f=r.querySelector('.fx-hs'),i=f.elements.palavra_busca,o=r.querySelector('.fx-hr'),t=0,B=window.BuscaFluipress;i.addEventListener('input',function(){clearTimeout(t);var q=i.value.trim();if(q.length<3||!B){o.innerHTML='';return}t=setTimeout(function(){B.buscar(q).then(function(s){if(i.value.trim()!==q)return;o.innerHTML=s.itens.length?'<div>'+s.itens.slice(0,5).map(function(p){return'<a href="'+esc(p.url)+'"><img alt="" src="'+esc(p.img)+'">'+esc(p.nome)+'</a>'}).join('')+'</div>':''}).catch(function(){})},300)});document.addEventListener('pointerdown',function(e){if(!e.target.closest('.fx-hl'))o.innerHTML=''})}
/* a foto do produto acompanha a troca de pagina; e a pagina seguinte ja comeca a carregar no toque */
function suave(){document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.list-product a,.fx-pc a');if(!a||calm)return;var c=a.closest('.product')||a,i=c.querySelector('img');if(!i||e.target.closest('.flp-add'))return;$('.product-gallery-image').forEach(function(g){g.style.viewTransitionName='none'});i.style.viewTransitionName='fx-foto'},true);
 addEventListener('pageshow',function(e){if(e.persisted)$('.list-product img,.fx-pc img').forEach(function(i){i.style.viewTransitionName=''})});
 if(window.HTMLScriptElement&&HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){var s=document.createElement('script');s.type='speculationrules';s.textContent=JSON.stringify({prefetch:[{where:{and:[{href_matches:'/*'}].concat(['/loja/*','/checkout*','/my-account*','/central*','/mvc/*','/admin*'].map(function(u){return{not:{href_matches:u}}}))},eagerness:'conservative'}]});document.head.appendChild(s)}}
/* tablet: a mesma gaveta do celular */
function tablet(){var D=document.documentElement,b=document.querySelector('.header .header-menu'),g=document.querySelector('.menu-mobile');if(!b||!g)return;function m(){return innerWidth>=768&&innerWidth<1000}
 b.addEventListener('click',function(e){if(m()){e.preventDefault();e.stopImmediatePropagation();D.classList.add('fx-gv')}},true);
 document.addEventListener('click',function(e){if(D.classList.contains('fx-gv')&&(!g.contains(e.target)||e.target.closest('.close-box,a')))D.classList.remove('fx-gv')});
 var l=g.querySelector('.fx-mob .lj');if(l)l.after(el('div','fx-ta',$('.nav .first-level>a').map(function(a){return'<a href="'+a.href+'">'+esc(a.textContent.trim())+'</a>'}).slice(0,4).join('')))}
/* banner principal */
function car(r){var s=$('.sl',r),d=$('.dt button',r),i=0,p=calm,hv=false,ps=r.querySelector('[data-p]');
 function go(n){n=(n+s.length)%s.length;if(n===i)return;s.forEach(function(e,k){e.classList.toggle('on',k===n);e.inert=k!==n});d.forEach(function(e,k){e.classList.toggle('on',k===n)});i=n;r.dispatchEvent(new Event('fx-go'))}
 function st(){r.classList.toggle('pa',p||hv);ps.classList.toggle('on',p);ps.setAttribute('aria-label',p?'Continuar':'Pausar')}
 r.addEventListener('fx-prox',function(){go(i+1)});
 r.addEventListener('animationend',function(e){if(e.animationName==='fx-dot')go(i+1)});
 r.addEventListener('click',function(e){var b=e.target.closest('.ct button');if(!b)return;if('p'in b.dataset){p=!p;st()}else if(b.dataset.c)go(i+ +b.dataset.c);else go(+b.dataset.i)});
 r.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){hv=true;st()}});r.addEventListener('focusout',function(){hv=false;st()});
 var x=null;r.addEventListener('touchstart',function(e){x=e.touches[0].clientX},{passive:true});r.addEventListener('touchend',function(e){if(x!==null){var m=e.changedTouches[0].clientX-x;if(Math.abs(m)>50)go(i+(m<0?1:-1))}x=null},{passive:true});st()}
/* service: lista e foto */
function servicos(r){var a=$('li a',r),m=$('.m img',r),i=0,t=null,ve=false,ps=false,ul=r.querySelector('ul');
 function vai(k){i=k;a.forEach(function(e,x){e.classList.toggle('on',x===k)});m.forEach(function(e,x){if(x===k||x===(k+1)%m.length)e.loading='eager';e.classList.toggle('on',x===k)});var q=r.querySelector('.sn b');if(q)q.textContent=k+1}
 function anda(){clearInterval(t);t=null;if(ve&&!ps&&!calm)t=setInterval(function(){if(!r.isConnected){clearInterval(t);return}vai((i+1)%a.length)},3200)}
 a.forEach(function(e,k){e.addEventListener('pointerenter',function(v){if(v.pointerType==='mouse')vai(k)});e.addEventListener('focus',function(){vai(k)})});
 $('.sn button',r).forEach(function(b){b.onclick=function(){vai((i+ +b.dataset.s+a.length)%a.length);anda()}});
 /* passa sozinho; para enquanto o mouse ou o teclado esta na lista */
 ul.addEventListener('pointerenter',function(v){if(v.pointerType==='mouse'){ps=true;anda()}});ul.addEventListener('pointerleave',function(){ps=false;anda()});
 ul.addEventListener('focusin',function(){ps=true;anda()});ul.addEventListener('focusout',function(){ps=false;anda()});
 if(window.IntersectionObserver)new IntersectionObserver(function(v){ve=v[0].isIntersecting;anda()},{threshold:.3}).observe(r)}
/* video do primeiro banner: so no computador, sem som, trecho em repeticao; a foto fica por baixo */
/* videos proprios (mp4 curto, sem som): no banner, a barra segue o video e a troca acontece no fim dele.
   So no computador; no celular ou com economia de dados fica a foto. Baixam um por vez, depois da pagina */
var FV=null;
function video(h){var car=h.closest('.fx-car'),sl=h.closest('.sl'),cn=navigator.connection,v=null,ativo=false,vis=false,morto=false,ut=0,uc=0;
 if(calm||innerWidth<=1000||cn&&cn.saveData)return;
 function on(){return!car||sl.classList.contains('on')}
 function livre(){var b=h.getBoundingClientRect();return b.height>0&&b.bottom>0&&b.top<innerHeight&&!document.hidden&&!(car&&car.classList.contains('pa'))}
 function prox(){car.dispatchEvent(new Event('fx-prox'))}
 function entra(){ativo=true;vis=false;uc=0;ut=Date.now();if(!car||morto)return;car.classList.remove('vd');car.classList.add('ev');if(v)v.currentTime=0}
 function sai(){if(!ativo)return;ativo=vis=false;car.classList.remove('vd','ev');setTimeout(function(){if(!ativo){h.classList.remove('v');if(v)v.pause()}},800)}
 if(car)car.addEventListener('fx-go',function(){if(on())setTimeout(function(){if(on()&&!ativo)entra()});else sai()});
 if(on())entra();
 var tk=setInterval(function(){if(!h.isConnected){clearInterval(tk);if(v){v.pause();URL.revokeObjectURL(v.src)}return}
  if(!ativo||morto)return;var n=Date.now();
  if(!livre()){ut=n;if(v&&!v.paused)v.pause();return}
  if(!v){if(car&&n-ut>10000)prox();return}
  if(v.paused&&!v.ended)v.play().catch(function(){});
  var c=v.currentTime;if(c!==uc){ut=n;uc=c}
  if(!vis&&c>0){vis=true;h.classList.add('v');if(car){car.classList.remove('ev');car.classList.add('vd')}}
  if(!car)return;
  if(vis)car.style.setProperty('--vp',Math.min(1,c/(v.duration-.2)).toFixed(4));
  if(v.ended||c>=v.duration-.2||n-ut>8000)prox()},100);
 function falha(){morto=true;if(car&&ativo)car.classList.remove('ev','vd')}
 function busca(){if(!h.isConnected)return;return fetch(h.dataset.vid).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(ok,no){
   var x=document.createElement('video');x.muted=true;x.playsInline=true;x.loop=!car;x.preload='auto';x.tabIndex=-1;x.setAttribute('aria-hidden','true');x.oncanplay=function(){v=x;ut=Date.now();ok()};x.onerror=no;x.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));h.appendChild(x)})}).catch(falha)}
 if(!FV)FV=document.readyState==='complete'?Promise.resolve():new Promise(function(ok){addEventListener('load',ok,{once:true})});
 var cl=h.closest('.fx-lh');
 if(cl){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();FV=FV.then(busca)}});o.observe(h)}else FV=FV.then(busca)}
/* carrinho e conta */
function gavetas(){var c=document.querySelector('#sidecart');
 if(c){var hd=c.querySelector('.header-cart');hd.insertAdjacentHTML('afterbegin','<canvas class="fx-flow" aria-hidden="true"></canvas>');flow(hd.firstChild);
  c.querySelector('.footer-cart').insertAdjacentHTML('beforeend','<a class="fx-pedir" href="/?ver=orcamento&itens=1">Pedir or\u00e7amento destes itens</a>');
  c.querySelector('.content-cart').insertAdjacentHTML('beforeend','<div class="fx-vazio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6"/><circle cx="9" cy="19" r="1.4"/><circle cx="16" cy="19" r="1.4"/></svg><b>Seu carrinho est\u00e1 vazio</b>Comece por uma das \u00e1reas:<nav>'+$('.nav .first-level>a').map(function(a){return'<a href="'+a.href+'">'+a.textContent.trim()+'</a>'}).join('')+'</nav><a class="fx-pedir" href="/?ver=orcamento">Prefiro pedir um or\u00e7amento</a></div>');
  c.addEventListener('click',function(e){if(e.target.closest('.fx-pedir')){var x=c.querySelector('.close-cart');if(x)x.click()}})}
 var d=el('dialog','fx fx-conta',M.conta);body.appendChild(d);flow(d.querySelector('canvas'));
 d.addEventListener('click',function(e){if(e.target===d||e.target.closest('[data-x],a[href^="/?ver="]'))d.close()});
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.account,.account a');if(!a||a.closest('.fx-conta'))return;var k=document.querySelector('[data-logged-user="true"]');if(k&&!k.classList.contains('tray-hide')&&getComputedStyle(k).display!=='none')return;if(/cadastro/.test((e.target.closest('a')||{}).href))return;e.preventDefault();e.stopPropagation();d.showModal()},true)}
/* Na Pratica no rodape */
function rodape(){$('footer a,.footer a').some(function(a){if(!/Sobre a empresa/.test(a.textContent))return false;var l=a.closest('li'),n=l.cloneNode(true),b=n.querySelector('a');b.href='/?ver=na-pratica';b.setAttribute('href','/?ver=na-pratica');b.title=b.textContent='Na Pr\u00e1tica';l.after(n);[['privacidade','Privacidade e LGPD'],['compliance','Compliance'],['segmentos','Segmentos']].forEach(function(x){var m=n.cloneNode(true),c=m.querySelector('a');c.setAttribute('href','/?ver='+x[0]);c.title=c.textContent=x[1];n.after(m)});return true})}
/* cadastro e contato da loja + horario novo */
function lojaForm(){var T={'/cadastro':['Crie sua conta','Leva poucos minutos e vale para pessoa f\u00edsica ou empresa.'],'/contato':['Fale conosco',M.hor+'.']}[location.pathname.replace(/\/$/,'')];
 if(T){body.classList.add('fx-ff');var b=el('div','fx','<section class="fx-ph solo"><canvas class="fx-flow" data-flow aria-hidden="true"></canvas><div class="c"><div class="fx-ph-t"><div class="h1" role="heading" aria-level="1"></div><p></p></div></div></section>');b.querySelector('.h1').textContent=T[0];b.querySelector('p').textContent=T[1];main.prepend(b);wire(b)}
 var w=document.createTreeWalker(body,4),n,l=[];while(n=w.nextNode())if(/07h30/.test(n.data))l.push(n);l.forEach(function(n){if(n.parentNode.closest('p,div,li,span'))n.data=M.hor})}
/* ENVIO DOS FORMULARIOS: fica desligado (false) no rascunho. Ligar so com autorizacao, na publicacao ou em teste combinado.
   E-mail: formulario de contato da propria Tray (chega em contato@fluipress.com.br). Planilha Leads_Tray: window.flpLead, do bloco COTACAO FLUIPRESS.
   Ouvidoria (sigilosa) e curriculo (RH) nunca vao para a planilha. */
function M1(t){return window.flpPadrao?flpPadrao(t,'texto'):t}
var ENVIO=false;
function limpaUrl(u){u=new URL(u,location.origin);['loja','opencode_theme','itens','sobre'].forEach(function(k){u.searchParams.delete(k)});Array.from(u.searchParams.keys()).forEach(function(k){if(/^(utm_|gclid|gbraid|wbraid|fbclid)/.test(k))u.searchParams.delete(k)});u.hash='';return u.href}
/* guarda a pagina em que o visitante clicou para pedir orcamento */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="ver=orcamento"]');if(a&&!/ver=orcamento/.test(location.search))try{sessionStorage.setItem('fx-origem',limpaUrl(location.href))}catch(x){}},true);
function origem(){var o=null;try{o=sessionStorage.getItem('fx-origem')}catch(x){}return o||limpaUrl(location.href)}
function envia(f,og,it,ci){if(!ENVIO)return;var ms=[M1(f.tipo.value),og,f.mensagem.value].filter(Boolean).join(' | ');
 if(window.flpLead)flpLead('Site: or\u00e7amento',{pagina:origem(),nome:f.nome.value,empresa:f.empresa.value,email:f.email.value,cidade:f.cidade.value,uf:f.estado.value,uso:'',itens:ci,fone:f.whats.value,cnpj:'',obs:ms.slice(0,1000)});
 return fetch('/contato',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){var o=new DOMParser().parseFromString(h,'text/html').querySelector('#form1');if(!o)throw 0;var v=new URLSearchParams(new FormData(o)),S={nome_contato:f.nome.value,empresa:f.empresa.value,email_contato:f.email.value,telefone_contato:f.whats.value.replace(/\s/g,''),assunto:'ORCAMENTO PELO SITE',mensagem_contato:[ms,it,f.cidade.value+'/'+f.estado.value,origem()].filter(Boolean).join(' ===== ')};Object.keys(S).forEach(function(k){v.set(k,S[k].normalize('NFD').replace(/[^\x20-\x7e\n]/g,''))});return fetch('/'+o.getAttribute('action').replace(/^\//,''),{method:'POST',credentials:'same-origin',body:v})})}
/* formulario de orcamento */
function orc(f){var st=function(n,d){f.style.setProperty('--d',d||1);f.style.setProperty('--p',n/3);$('[data-step]',f).forEach(function(e){e.hidden=+e.dataset.step!==n});er.textContent=''},er=f.querySelector('.fx-err'),q=new URLSearchParams(location.search),it='',og='',ci=[];
 if(q.get('sobre')){og=q.get('sobre').replace(/[<>]/g,'').slice(0,120);var ob=document.createElement('p');ob.className='fx-og';og=ob.textContent=/^Segmento /.test(og)?'Segmento: '+og.slice(9):'Assunto: '+og;f.mensagem.closest('label').before(ob);var r=/reparo/i.test(q.get('sobre'))?1:/campo|filtra|monitor|manuten/i.test(q.get('sobre'))?3:2;if(!/^Segmento|: Segmentos$/.test(og))f.tipo[r].checked=true}
 if(q.get('itens')&&window.cart&&cart.session)fetch('/web_api/cart/'+cart.session()).then(function(r){return r.json()}).then(function(j){var a=(Array.isArray(j)?j:j.data||[]).map(function(x){return x.Cart.quantity+' x '+(x.Cart.product_name||x.Cart.name||x.Cart.reference)});if(!a.length)return;it=a.join('\n');ci=(Array.isArray(j)?j:j.data||[]).map(function(x){return{qtd:x.Cart.quantity,nome:x.Cart.product_name||x.Cart.name||'',codigo:x.Cart.reference||''}});var b=f.querySelector('.fx-itens');b.innerHTML='<b>Itens do carrinho</b>';a.forEach(function(t){var p=document.createElement('div');p.textContent=t;b.appendChild(p)});b.hidden=false;f.mensagem.required=false}).catch(function(){});
 function ok(n){var bad=$('[data-step="'+n+'"] [required]',f).filter(function(i){var b=!i.checkValidity()||(i.type!=='checkbox'&&!i.value.trim())||(i.name==='whats'&&i.value.replace(/\D/g,'').length<10);i.closest('label').classList.toggle('bad',b);i.setAttribute('aria-invalid',b);return b});if(bad.length){var g=bad[0].name;er.textContent=g==='lgpd'&&bad.length===1?'Aceite a Pol\u00edtica de Privacidade para continuar.':g==='email'&&bad[0].value?'Confira o e-mail, por exemplo nome@empresa.com.br.':g==='whats'&&bad[0].value?'Informe o WhatsApp com DDD.':g==='mensagem'?'Conte em poucas palavras o que voc\u00ea precisa.':'Preencha os campos em vermelho.';bad[0].focus()}else er.textContent='';return!bad.length}
 f.whats.addEventListener('input',function(){var d=f.whats.value.replace(/\D/g,'').slice(0,11);f.whats.value=d.length>6?'('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4):d});
 f.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;if('next'in t.dataset&&ok(1)){st(2);f.nome.focus({preventScroll:true})}if('back'in t.dataset)st(1,-1);if('again'in t.dataset){f.reset();st(1,-1)}});
 f.addEventListener('input',function(e){var l=e.target.closest('.bad');if(l&&e.target.value)l.classList.remove('bad')});
 var TP={nome:'nome',empresa:'empresa',email:'email',whats:'fone',cidade:'cidade',mensagem:'texto'};
 /* mesma regra da loja: maiusculas, sem acento e sem simbolos (flpPadrao, bloco COTACAO FLUIPRESS) */
 function padrao(i){var t=i&&TP[i.name];if(t&&window.flpPadrao&&i.value)i.value=flpPadrao(i.value,t)}
 f.addEventListener('change',function(e){padrao(e.target)});
 f.addEventListener('submit',function(e){e.preventDefault();Object.keys(TP).forEach(function(n){padrao(f[n])});if(f.querySelector('[data-step="1"]').hidden===false){if(ok(1))st(2);return}if(!ok(2))return;f.querySelector('pre').textContent=[window.flpPadrao?flpPadrao(f.tipo.value,'texto'):f.tipo.value,it,og&&M1(og),f.mensagem.value,'',f.nome.value+', '+f.empresa.value,f.cidade.value+', '+f.estado.value,f.email.value,f.whats.value,'P\u00e1gina de origem: '+origem()].filter(function(x,i){return x||i===4}).join('\n');envia(f,og&&M1(og),it,ci);st(3);f.querySelector('.fx-ok').focus({preventScroll:true})})}
/* ouvidoria e trabalhe conosco (rascunho: nao enviam) */
function form6(f){var cp=f.querySelector('.fx-cp'),ok=f.querySelector('.fx-ok'),er=f.querySelector('.fx-err'),TP={nome:'nome',whats:'fone',email:'email',mensagem:f.id==='relato'?'':'texto'};
 function pad(i){var t=i&&TP[i.name];if(t&&window.flpPadrao&&i.value)i.value=flpPadrao(i.value,t)}
 f.addEventListener('change',function(e){pad(e.target)});f.addEventListener('input',function(e){var l=e.target.closest('.bad');if(l&&e.target.value)l.classList.remove('bad')});
 function ve(o){cp.hidden=o;ok.hidden=!o;er.textContent=''}
 f.addEventListener('click',function(e){if(e.target.closest('[data-again]')){f.reset();ve(false)}});
 f.addEventListener('submit',function(e){e.preventDefault();var bad=$('[required]',f).filter(function(i){pad(i);var b=!i.checkValidity()||i.type!=='checkbox'&&!i.value.trim()||i.name==='whats'&&i.value.replace(/\D/g,'').length<10;i.closest('label').classList.toggle('bad',b);i.setAttribute('aria-invalid',b);return b});
  if(bad.length){var n=bad[0].name;er.textContent=bad.length===1&&n==='lgpd'?'Aceite a Pol\u00edtica de Privacidade para continuar.':n==='email'&&bad[0].value?'Confira o e-mail, por exemplo nome@empresa.com.br.':n==='whats'&&bad[0].value?'Informe o telefone com DDD.':'Preencha os campos em vermelho.';bad[0].focus();return}
  ve(true);ok.focus({preventScroll:true})})}
/* textos das paginas institucionais: guardados na visita, para abrir na hora */
function carrega(){if(!J){var c=null;try{c=JSON.parse(sessionStorage.getItem(CH))}catch(e){}J=c?Promise.resolve(c):fetch(SRC).then(function(r){return r.json()}).then(function(j){try{sessionStorage.setItem(CH,JSON.stringify(j))}catch(e){}return j})}return J}
var PAI={'codigo-de-conduta':'compliance'};'garantia devolucoes distribuicao servico-sem-peca-aplicada servico-com-pecas-aplicadas uso-e-consumo-ativo-imobilizado industrializacao-e-comercializacao outros'.split(' ').forEach(function(k){PAI[k]='sac'});'verniz-oleo-hidraulico-prensas cilindro-hidraulico-reparo-ou-substituicao filtragem-hidraulica-serrarias-fabricas-mdf superaquecimento-bomba-pistao-bosch-rexroth cavitacao-ou-ar-no-oleo contaminacao-do-oleo-hidraulico vazamento-de-ar-comprimido valvula-de-pulso-filtro-de-mangas'.split(' ').forEach(function(k){PAI[k]='na-pratica'});
/* abre uma pagina sem recarregar */
function show(k,y){
 var f=function(){var lj=k==='loja',ok=Object.prototype.hasOwnProperty.call(S.P,k||'');box.innerHTML=ok?S.P[k]:'';body.classList.toggle('fx-on',ok);body.classList.toggle('fx-lj',lj);document.documentElement.classList.remove('fx-busca','fx-mega');if(lj)setTimeout(function(){dispatchEvent(new Event('resize'))},60);
  document.title=ok?box.querySelector('h1').textContent+' | Fluipress Automa\u00e7\u00e3o Industrial':lj?'Loja online | Fluipress Automa\u00e7\u00e3o Industrial':T0;
  $('.fx-inst .fx-i').forEach(function(l){l.classList.toggle('on',lj&&l.classList.contains('pr')||ok&&!!l.querySelector('a[href="/?ver='+(PAI[k]||k)+'"]'))});
  document.documentElement.style.scrollBehavior='auto';scrollTo(0,y||0);document.documentElement.style.scrollBehavior='';if(ok){wire(box);vitrine(k);var pp=new URLSearchParams(location.search).get('p'),ge=pp&&/^s\d+$/.test(pp)&&document.getElementById(pp);if(ge)setTimeout(function(){scrollTo(0,ge.getBoundingClientRect().top+scrollY-90)},80)}else onScroll()};
 if(y!==null&&document.startViewTransition&&!calm)(function(v){[v.ready,v.finished].forEach(function(q){q.catch(function(){})})})(document.startViewTransition(f));else f();
}
function lightbox(a){var L=$('[data-lb]',a.parentNode),i=L.indexOf(a),d=el('dialog','fx-lb','<img alt=""><button class="x" aria-label="Fechar">&times;</button>'+(L.length>1?'<button class="a" aria-label="Anterior">&lsaquo;</button><button class="n" aria-label="Pr&oacute;xima">&rsaquo;</button>':''));
 function set(n){i=(n+L.length)%L.length;var m=d.querySelector('img'),c=m.cloneNode();c.src=L[i].href;m.replaceWith(c)}
 d.addEventListener('click',function(e){var c=e.target.className;if(c==='a')set(i-1);else if(c==='n')set(i+1);else if(e.target.tagName!=='IMG')d.close()});
 d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')set(i-1);if(e.key==='ArrowRight')set(i+1)});d.addEventListener('close',function(){d.remove()});body.appendChild(d);set(i);d.showModal()}
function init(){
 main=document.querySelector('.site-main');var root=location.pathname==='/',ul=document.querySelector('.nav .list'),mob=document.querySelector('.nav-mobile-wrapper');
 if(!main||window.__fx)return;window.__fx=1;
 if(!calm)document.documentElement.classList.add('fx-js');
 area();menu();$('a.logo').forEach(function(a){a.href='/?ver=inicio'});inicio();abre();filtros();ponte();gavetas();lojaForm();pe();suave();if(mob)mob.appendChild(el('div','fx-mob',M.mob));tablet();
 addEventListener('scroll',sched,{passive:true});addEventListener('resize',sched);sched();
 var lp=$('.fx-inst .pr');if(!root&&main.querySelector('.catalog-block,.product-wrapper'))lp.forEach(function(l){l.classList.add('on')});
 if(!root){main.style.animationDelay='0s';var pre=function(){carrega().catch(function(){J=null})};if(window.requestIdleCallback)requestIdleCallback(pre,{timeout:4000});else setTimeout(pre,2500)}
 else{main.style.visibility='hidden';carrega().then(function(s){S=s;
  home=el('div','fx fx-home',s.home);box=el('div','fx fx-page');
  body.classList.add('fx-rt');
  var lh=el('div','fx fx-lh',s.loja);main.prepend(home,lh);main.appendChild(box);wire(lh);buscaLoja(lh);
  wire(home);show(ver(),null);
  history.scrollRestoration='manual';addEventListener('popstate',function(e){show(ver(),e.state&&e.state.y)});
 }).catch(function(e){console.error(e)}).then(function(){main.style.visibility='';document.documentElement.classList.add('fx-ok');sched()})}
 document.addEventListener('click',function(e){
  var t=e.target.closest?e.target:null,b;if(!t)return;
  if(b=t.closest('[data-yt]')){b.replaceWith(el('div',b.className,'<iframe allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="V\u00eddeo" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.yt)+'?autoplay=1"></iframe>'));return}
  if(b=t.closest('[data-go]')){var g=document.getElementById(b.dataset.go);if(g)scrollTo({top:g.getBoundingClientRect().top+scrollY-(innerWidth>1000?90:70),behavior:calm?'auto':'smooth'});return}
  if(b=t.closest('.fx [data-lb]')){e.preventDefault();lightbox(b);return}
  b=t.closest('a[href^="/?ver="]');
  if(b&&box&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();var on=document.querySelector('.fx-inst a:focus');if(on)on.blur();
   if(b.closest('.fx-mob')){var x=document.querySelector('.overlay-shadow,.overlay');if(x)x.click()}
   history.replaceState({y:scrollY},'');history.pushState({},'',b.getAttribute('href'));show(ver(),0)}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* PROPOSTA INSTITUCIONAL fim */

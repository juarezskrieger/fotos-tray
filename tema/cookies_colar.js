
/* AVISO DE COOKIES FLUIPRESS: o Google Analytics so e carregado depois do "Aceitar" */
(function(){try{ /* qualquer erro aqui dentro e engolido: a loja nunca para por causa do aviso */
  /* LOJA e SITE NUNCA se misturam: cada pagina usa UM codigo so. Vazio = nada carrega e o aviso nao aparece naquelas paginas */
  var ID_LOJA='G-7QY6YG61DK';               /* propriedade "Fluipress - Loja": o marketing vai criar. NUNCA por o G-FJ609KWZBT aqui */
  var ID_SITE='';               /* G-FJ609KWZBT, so quando o institucional for publicado na Tray */
  var INICIO='loja';            /* a pagina "/" e da loja; mudar para 'site' quando o institucional for publicado */
  var PAGINAS_SITE=[];          /* enderecos proprios do institucional, se houver, ex.: '/servicos' */
  function area(){
    var c=location.pathname.replace(/\/+$/,'')||'/',v=(location.search.match(/[?&]ver=([^&]*)/)||[])[1];
    if(PAGINAS_SITE.indexOf(c)>=0)return 'site';
    if(c!=='/')return 'loja';
    if(v)return v==='loja'?'loja':'site';
    return INICIO;
  }
  var AREA=area(),ID=AREA==='site'?ID_SITE:ID_LOJA;
  var PRIVACIDADE='';           /* endereco da pagina de privacidade, quando existir */
  var NOME='flp_cookies', DIAS=180, EVENTOS={cotacao_adicionar:1,cotacao_whatsapp:1,cotacao_email:1,whatsapp_produto:1,whatsapp_flutuante:1};
  if(!ID||window.flpCookies)return;
  var dom=/(^|\.)fluipress\.com\.br$/.test(location.hostname)?';domain=.fluipress.com.br':'';
  function ler(){var m=document.cookie.match(/(?:^|; )flp_cookies=(sim|nao)/);return m?m[1]:''}
  function gravar(v){document.cookie=NOME+'='+v+';path=/;max-age='+DIAS*86400+';SameSite=Lax;Secure'+dom}
  function apagarGA(){document.cookie.split('; ').forEach(function(c){var n=c.split('=')[0];if(/^_ga(_|$)/.test(n)){document.cookie=n+'=;path=/;max-age=0';document.cookie=n+'=;path=/;max-age=0'+dom}})}
  var ligado=false;
  function ligar(){
    if(ligado)return;ligado=true;
    var dl=window.dataLayer=window.dataLayer||[];
    function gtag(){dl.push(arguments)}
    var push=dl.push;
    window.gtag=window.gtag||gtag;
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    var antes=dl.slice();
    function repassar(o){try{if(o&&typeof o==='object'&&EVENTOS[o.event])gtag('event',o.event)}catch(e){}}
    antes.forEach(repassar);var n0=dl.length;
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    s.onload=function(){dl.slice(n0).forEach(repassar);var p=dl.push;dl.push=function(){var r=p.apply(dl,arguments);[].forEach.call(arguments,repassar);return r}};
    /* so depois da pagina pronta: Google lento ou fora do ar nao segura o carregamento da loja */
    function por(){document.head.appendChild(s)}
    if(document.readyState==='complete')por();else addEventListener('load',por);
  }
  /* enquanto o aviso esta aberto, o botao do WhatsApp sobe e o fim da pagina ganha espaco: nada fica coberto */
  function espaco(){var e=document.querySelector('.flp-ck'),r=document.documentElement;if(e)r.style.setProperty('--flp-ck',(e.offsetHeight+10)+'px');else r.style.removeProperty('--flp-ck');r.classList.toggle('flp-com-ck',!!e)}
  function fechar(){var e=document.querySelector('.flp-ck');if(e)e.remove();espaco()}
  function abrir(){
    fechar();
    var d=document.createElement('section');d.className='flp-ck';d.setAttribute('role','region');d.setAttribute('aria-label','Aviso de cookies');
    d.innerHTML='<p><b>Cookies</b>Usamos cookies necess\u00e1rios para o site funcionar. Se voc\u00ea aceitar, usamos tamb\u00e9m o Google Analytics para saber quais p\u00e1ginas e produtos s\u00e3o mais vistos. Voc\u00ea pode mudar de ideia em \u201cCookies\u201d, no fim da p\u00e1gina.'+(PRIVACIDADE?' <a href="'+PRIVACIDADE+'">Privacidade</a>':'')+'</p><div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim">Aceitar</button></div>';
    d.addEventListener('click',function(e){
      var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;
      gravar(v);fechar();
      if(v==='sim')ligar();else{window['ga-disable-'+ID]=true;apagarGA();if(ligado)location.reload()}
    });
    document.body.appendChild(d);espaco();
  }
  window.flpCookies=abrir;window.flpAnalytics={area:AREA,id:ID};
  function iniciar(){try{
    addEventListener('resize',espaco);
    var f=document.querySelector('footer')||document.body,b=document.createElement('button');
    b.type='button';b.className='flp-ck-link';b.textContent='Cookies';b.onclick=abrir;f.appendChild(b);
    var v=ler();if(v==='sim')ligar();else if(!v)abrir();
  }catch(e){fechar()}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
}catch(e){}})();
/* FIM AVISO DE COOKIES */

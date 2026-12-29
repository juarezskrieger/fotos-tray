/* ===== BUSCA FLUIPRESS inicio ===== */
(function (root) {
  'use strict';
  var API = '/web_api/products', MAX = 50;
  // termos que o cliente usa e a loja escreve de outro jeito
  var SINONIMOS = [
    [/\beletro ?v[a]lvulas?\b/g, 'valvula solenoide'],
    [/\bservo ?motor(es)?\b/g, 'servomotor'],
    [/\bbos(c)?h ?rexroth\b/g, 'rexroth'],
    [/\bbos(c)?h\b/g, 'rexroth'],
    [/\bmicra(s)?\b/g, 'um'],
    [/\bboschrexroth\b/g, 'rexroth'],
    [/\bvalv\.?(?=\s|$)/g, 'valvula'],
    [/\bdirec\.?(?=\s|$)/g, 'direcional'],
    [/\bcilindo/g, 'cilindro']
  ];
  // 'pronta entrega' e selo, nao faz parte do nome
  var VAZIAS = { pronta: 1, entrega: 1, de: 1, da: 1, do: 1, das: 1, dos: 1, para: 1, com: 1, e: 1, em: 1, a: 0 };

  function semAcento(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function colado(s) { return semAcento(s).replace(/[^a-z0-9]/g, ''); }

  // MSK061 = MSK61: tira os zeros do comeco de cada numero
  function semZeros(s) { return semAcento(s).replace(/(^|\D)0+(?=\d)/g, '$1'); }

  function misto(w) { w = colado(w); return /[a-z]/.test(w) && /\d/.test(w); }

  // "4we6 e 24": depois de um codigo, o "e" solto e a letra do simbolo (4WE 6 E), nao a palavra "e".
  // Vale para qualquer letra solta (4we6 g 24). Junta com o codigo: 4we6e. Devolve null quando e so uma palavra.
  function comLetra(bruto) {
    for (var i = 1; i < bruto.length; i++) {
      if (!/^[a-z]$/.test(bruto[i]) || (bruto[i + 1] && !temNumero(bruto[i + 1]))) continue;
      var c = i - 1; while (c > 0 && /^\d+$/.test(bruto[c])) c--;
      if (misto(bruto[c])) return bruto.slice(0, c).concat(bruto.slice(c, i + 1).join(''), bruto.slice(i + 1));
    }
    return null;
  }

  function misto2(w) { return misto(w) && !/^\d+v(cc|dc|ca|ac)?$/.test(w); }

  function palavras(q, simbolo) {
    q = semAcento(q);
    SINONIMOS.forEach(function (x) { q = q.replace(x[0], x[1]); });
    if (simbolo) q = q.replace(/(\d) +(v(cc|dc|ca|ac)?)(?=\s|$)/g, '$1$2');
    var bruto = q.split(/[\s,;"']+/).filter(colado);
    if (simbolo) {
      // "24v" depois de um codigo: no nome da valvula a tensao aparece so como numero (EG24, EW220)
      var volts = /^(\d{2,3})v(cc|dc|ca|ac)?$/, tem = bruto.some(misto2) && bruto.some(function (w) { return volts.test(w); });
      if (tem) bruto = bruto.filter(function (w) { return !/^v(cc|dc|ca|ac)?$/.test(w); }).map(function (w) { return w.replace(volts, '$1'); });
      bruto = comLetra(bruto) || (tem ? bruto : null);
      if (!bruto) return null;
    }
    return bruto.filter(function (w) { return !VAZIAS[w]; }).map(function (w) {
      return /^[a-z]{5,}s$/.test(w) ? w.slice(0, -1) : w;
    });
  }
  function curinga(ws) {
    var p = [];
    ws.forEach(function (w) { p = p.concat(w.match(/[a-z]+|\d+/g) || []); });
    return '%' + p.join('%') + '%';
  }
  function temNumero(w) { return /\d/.test(w); }

  function contem(nome, w) {
    // fracoes (3/8) precisam aparecer como fracao; o resto ignora espacos e tracos
    if (/^[^a-z]*\d+\/\d+$/.test(w)) return new RegExp('(^|[^\\d])' + w.replace(/^[^\d]+/, '').replace('/', '\\/') + '(?!\\d)').test(nome.txt);
    return nome.col.indexOf(colado(w)) >= 0 || (/[a-z]\d/.test(colado(w)) && nome.colz.indexOf(colado(semZeros(w))) >= 0);
  }

  function consultar(filtro, valor, pagina) {
    return fetch(API + '?' + filtro + '=' + encodeURIComponent(valor) + '&available=1&limit=' + MAX + '&page=' + (pagina || 1))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        return {
          total: +d.paging.total,
          itens: d.Products.map(function (x) {
            var p = x.Product, img = p.ProductImage && p.ProductImage[0];
            return {
              id: p.id, nome: p.name, url: (p.url && p.url.https) || ('/' + p.slug),
              img: img ? ((img.thumbs && img.thumbs[90] && img.thumbs[90].https) || img.https) : '',
              txt: semAcento(p.name), col: colado(p.name), colz: colado(semZeros(p.name))
            };
          })
        };
      });
  }

  function escolher(itens, q, ws) {
    var junto = colado(ws.join('')), original = colado(q);
    var inteiro = itens.filter(function (n) { return n.col.indexOf(junto) >= 0 || n.col.indexOf(original) >= 0; });
    if (inteiro.length && temNumero(junto)) {
      // "4we6 24": numero, espaco, numero sao dois numeros. Quem tem tudo seguido vem primeiro, sem esconder os outros
      var separados = ws.some(function (w, k) { return k && misto(ws[k - 1]) && /\d$/.test(ws[k - 1]) && /^\d/.test(w); });
      if (!separados) return inteiro;
      return inteiro.concat(itens.filter(function (n) { return inteiro.indexOf(n) < 0 && ws.every(function (w) { return contem(n, w); }); }));
    }
    if (temNumero(junto)) {
      var z = colado(semZeros(ws.join(' ')));
      var semZero = itens.filter(function (n) { return n.colz.indexOf(z) >= 0; });
      if (semZero.length) return semZero;
    }
    return itens.filter(function (n) { return ws.every(function (w) { return contem(n, w); }); });
  }

  // Devolve {itens, total}. Tenta: na ordem digitada > texto antes do codigo > pela palavra mais especifica > referencia
  function buscar(q) {
    var s = palavras(q, true);
    return s ? procurar(q, s).then(function (r) { return r.itens.length ? r : procurar(q, palavras(q)); }) : procurar(q, palavras(q));
  }
  function procurar(q, ws) {
    if (colado(ws.join('')).length < 3) return Promise.resolve({ itens: [], total: 0 });
    var ordem = ws.filter(function (w) { return !temNumero(w); }).concat(ws.filter(temNumero));
    var forte = ws.slice().sort(function (a, b) { return (temNumero(b) - temNumero(a)) || (colado(b).length - colado(a).length); })[0];
    var tentativas = [['name', curinga(ws)]];
    if (curinga(ordem) !== curinga(ws)) tentativas.push(['name', curinga(ordem)]);
    var cz = curinga(ws.map(semZeros));
    if (cz !== curinga(ws)) tentativas.push(['name', cz]);
    if (ws.length > 1) {
      tentativas.push(['name', curinga(ws.slice().reverse())]);
      tentativas.push(['name', curinga([forte])]);
    }
    tentativas.push(['reference', curinga(ws)]);
    // codigo digitado sem os tracos (AZPF11008 = AZPF-11-008): letra por letra, so para codigos
    if (temNumero(ws.join(''))) tentativas.push(['name', '%' + colado(ws.join('')).split('').join('%') + '%']);
    function passo(i, pg) {
      if (i >= tentativas.length) return Promise.resolve({ itens: [], total: 0 });
      var t = tentativas[i];
      return consultar(t[0], t[1], pg).then(function (r) {
        var ok = t[0] === 'reference' ? r.itens : escolher(r.itens, q, ws);
        // codigo: o produto pode estar depois dos 50 primeiros
        if (!ok.length && i === 0 && temNumero(ws.join('')) && r.total > (pg || 1) * MAX && (pg || 1) < 4) return passo(0, (pg || 1) + 1);
        if (!ok.length) return passo(i + 1);
        // quem tem a palavra inteira vem antes de quem so a contem no meio (direcional x bidirecional)
        var peso = function (n) {
          return ws.filter(function (w) { return new RegExp('(^|[^a-z0-9])' + w.replace(/[^a-z0-9]/g, '\\$&')).test(n.txt); }).length +
            // 4we6e: o simbolo E exato (4WE 6 E) antes de EA e EB; 24: a tensao antes de um 24 no meio de outro numero
            ws.filter(function (w) {
              
              return /^\d+$/.test(w) ? new RegExp('(^|\\D)' + w + '(?!\\d)').test(n.txt) :
                /\d[a-z]$/.test(w) && new RegExp('(^|[^a-z0-9])' + colado(w).split('').join('[^a-z0-9]*') + '(?![a-z0-9])').test(n.txt);
            }).length;
        };
        ok = ok.map(function (n, k) { return [peso(n), k, n]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
        return { itens: ok, total: (r.total > MAX && ok.length === r.itens.length) ? r.total : ok.length, mais: r.total > MAX && ok.length < r.itens.length,
          proxima: function (n) { var p = n + (pg || 1) - 1; return (p - 1) * MAX >= r.total ? Promise.resolve([]) : consultar(t[0], t[1], p).then(function (x) { return escolher(x.itens, q, ws); }); } };
      });
    }
    return passo(0);
  }
  root.BuscaFluipress = { buscar: buscar };
  if (typeof document === 'undefined') return;

  var CHAVE = 'fluipress_busca';
  function el(tag, classe, texto) { var e = document.createElement(tag); if (classe) e.className = classe; if (texto) e.textContent = texto; return e; }
  function cartao(n, classe) {
    var a = el('a', classe); a.href = n.url;
    var i = el('img'); i.alt = ''; i.loading = 'lazy'; if (n.img) i.src = n.img;
    a.appendChild(i); a.appendChild(el('span', '', n.nome));
    return a;
  }
  function frase(r) { return (r.mais ? 'mais de ' : '') + r.total + (r.total === 1 ? ' produto' : ' produtos'); }
  function lembrar(q) { try { sessionStorage.setItem(CHAVE, q); } catch (e) {} }
  function lembrado() { try { return sessionStorage.getItem(CHAVE) || ''; } catch (e) { return ''; } }

  function ligarCampo(form) {
    var campo = form.querySelector('[name="palavra_busca"]'); if (!campo) return;
    var caixa = el('div', 'fbusca-lista'); caixa.hidden = true; form.appendChild(caixa);
    function nativa(sim) { form.classList.toggle('fbusca-tray', !!sim); }
    form.classList.add('fbusca-form');
    if (getComputedStyle(form).position === 'static') form.style.position = 'relative';
    var espera, vez = 0;
    campo.addEventListener('input', function () {
      clearTimeout(espera);
      var q = campo.value.trim(), minha = ++vez; nativa(false);
      if (colado(q).length < 3) { caixa.hidden = true; return; }
      espera = setTimeout(function () {
        buscar(q).then(function (r) {
          if (minha !== vez) return;            // chegou resposta de uma digitacao antiga
          caixa.textContent = '';
          if (!r.itens.length) { caixa.hidden = true; nativa(true); return; }
          r.itens.slice(0, 6).forEach(function (n) { caixa.appendChild(cartao(n, 'fbusca-item')); });
          var todos = el('button', 'fbusca-todos', 'Ver ' + frase(r)); todos.type = 'submit';
          caixa.appendChild(todos); caixa.hidden = false;
        }).catch(function () { caixa.hidden = true; nativa(true); });
      }, 300);
    });
    form.addEventListener('submit', function () { lembrar(campo.value.trim()); });
    document.addEventListener('click', function (e) { if (!form.contains(e.target)) { caixa.hidden = true; nativa(false); } });
    campo.addEventListener('keydown', function (e) { if (e.key === 'Escape') { caixa.hidden = true; nativa(false); } });
  }

  function bloco(q, r) {
    var s = el('section', 'fbusca-bloco');
    s.appendChild(el('h2', 'fbusca-titulo', 'Encontramos ' + frase(r) + ' para "' + q + '"'));
    var g = el('div', 'fbusca-grade'), mostrados = 0, pagina = 1;
    var b = el('button', 'fbusca-mais', 'Mostrar mais'); b.type = 'button';
    function mais() {
      r.itens.slice(mostrados, mostrados + 12).forEach(function (n) { g.appendChild(cartao(n, 'fbusca-card')); });
      mostrados += 12;
      b.hidden = mostrados >= r.itens.length;
      if (b.hidden && pagina && r.proxima) {       // acabou o que ja veio: busca os proximos 50
        r.proxima(++pagina).then(function (novos) {
          if (!novos.length) { pagina = 0; return; }
          r.itens = r.itens.concat(novos); b.hidden = false;
          mostrados = Math.min(mostrados, r.itens.length - novos.length);
        }).catch(function () {});
      }
    }
    b.addEventListener('click', mais); mais();
    s.appendChild(g); s.appendChild(b);
    return s;
  }

  function paginaDeResultado() {
    var vazio = document.querySelector('.result-not-found');
    if (vazio) {                                  // a Tray nao achou: mostra o que a nossa busca acha
      var q = lembrado(); if (!q) return;
      var aviso = el('p', 'fbusca-aviso', 'Procurando "' + q + '"...');
      vazio.hidden = true; vazio.parentNode.insertBefore(aviso, vazio);
      var volta = function () { aviso.remove(); vazio.hidden = false; };   // nada achado: volta a mensagem da Tray
      buscar(q).then(function (r) { if (r.itens.length) { aviso.remove(); vazio.parentNode.replaceChild(bloco(q, r), vazio); } else volta(); }).catch(volta);
      return;
    }
    if (!/\/loja\/busca\.php/.test(location.pathname)) return;
    var m = /[?&]palavra_busca=([^&]*)/.exec(location.search); if (!m || /[?&]pg=/.test(location.search)) return;
    var t; try { t = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { t = unescape(m[1].replace(/\+/g, ' ')); }
    if (!/\d/.test(t)) return;                    // so codigos: a Tray mistura codigos parecidos
    var lista = document.querySelector('.product-name'); if (!lista) return;
    buscar(t).then(function (r) {
      if (!r.itens.length || r.itens.length > 12) return;
      var destino = document.querySelector('main.site-main'); if (destino) destino.insertBefore(bloco(t, r), destino.firstChild);
    }).catch(function () {});
  }

  function iniciar() {
    Array.prototype.forEach.call(document.querySelectorAll('form[data-search="suggestion"]'), ligarCampo);
    paginaDeResultado();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})(typeof window !== 'undefined' ? window : globalThis);
/* ===== BUSCA FLUIPRESS fim ===== */

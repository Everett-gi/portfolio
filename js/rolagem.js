/* ============================================================
   Portfólio · motor de rolagem
   Um único listener de rolagem + requestAnimationFrame calcula o
   progresso (0 a 1) de cada bloco registrado e escreve --p nele.
     Rolagem.registrar(el, 'preso' | 'vista', aoMudar?, alvo?)
       preso: 0 quando o topo do bloco chega no topo da tela,
              1 quando o fim do bloco chega no fim da tela
       vista: 0 quando o bloco aparece embaixo, 1 quando some em cima
       alvo:  onde escrever --p (padrão: o próprio bloco)
     Rolagem.medir()  refaz as medidas (resize, fontes, idioma)
     Rolagem.aoMedir  lista de funções chamadas antes de medir
   As medidas ficam em cache: nada de ler layout dentro do laço.
   ============================================================ */
(function () {
  'use strict';

  var mqReduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqMovel = window.matchMedia('(max-width: 860px), (pointer: coarse)');
  var itens = [];
  var agendado = false;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  var R = window.Rolagem = {
    reduzido: mqReduz.matches,
    movel: mqMovel.matches,
    clamp: clamp,
    aoMedir: [],
    registrar: registrar,
    medir: medir
  };

  function medirItem(it) {
    var r = it.el.getBoundingClientRect();
    it.topo = r.top + window.scrollY;
    it.altura = it.el.offsetHeight;
  }

  function calcular(it, y, h) {
    if (it.modo === 'preso') {
      var curso = it.altura - h;
      if (curso <= 0) return y >= it.topo ? 1 : 0;
      return clamp((y - it.topo) / curso, 0, 1);
    }
    return clamp((y + h - it.topo) / (h + it.altura), 0, 1);
  }

  function atualizarItem(it, y, h) {
    var p = calcular(it, y, h);
    if (Math.abs(p - it.p) < 0.0005) return;
    it.p = p;
    it.alvo.style.setProperty('--p', p.toFixed(4));
    if (it.aoMudar) it.aoMudar(p, it.el);
  }

  function atualizarTudo() {
    agendado = false;
    var y = window.scrollY, h = window.innerHeight;
    for (var i = 0; i < itens.length; i++) atualizarItem(itens[i], y, h);
  }

  function agendar() {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(atualizarTudo);
  }

  function registrar(el, modo, aoMudar, alvo) {
    if (!el) return;
    var it = { el: el, modo: modo, aoMudar: aoMudar, alvo: alvo || el, p: -1 };
    itens.push(it);
    medirItem(it);
    atualizarItem(it, window.scrollY, window.innerHeight);
  }

  // Força a atualização (as medidas novas podem mudar p sem a rolagem mudar)
  function medir() {
    R.movel = mqMovel.matches;
    R.aoMedir.forEach(function (fn) { fn(); });
    itens.forEach(function (it) { medirItem(it); it.p = -1; });
    atualizarTudo();
  }

  var medirAgendado = false;
  function medirDepois() {
    if (medirAgendado) return;
    medirAgendado = true;
    requestAnimationFrame(function () { medirAgendado = false; medir(); });
  }

  window.addEventListener('scroll', agendar, { passive: true });
  window.addEventListener('resize', medirDepois);
  window.addEventListener('load', medir);
  document.addEventListener('i18n:changed', medirDepois);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medirDepois);
  if ('ResizeObserver' in window) new ResizeObserver(medirDepois).observe(document.body);
  if (mqReduz.addEventListener) mqReduz.addEventListener('change', function () { R.reduzido = mqReduz.matches; });

  /* ---------- barra de progresso de leitura ---------- */
  var barra = document.querySelector('.barra-progresso');
  if (barra) registrar(document.body, 'preso', null, barra);

  /* ---------- títulos com máscara (o texto sobe de dentro de uma janela) ---------- */
  function mascarar(titulo) {
    if (titulo.querySelector(':scope > .mascara')) return;
    var fora = document.createElement('span');
    var dentro = document.createElement('span');
    fora.className = 'mascara';
    while (titulo.firstChild) dentro.appendChild(titulo.firstChild);
    fora.appendChild(dentro);
    titulo.appendChild(fora);
  }
  function mascararTodos() { document.querySelectorAll('h2.titulo').forEach(mascarar); }
  mascararTodos();
  document.addEventListener('i18n:changed', mascararTodos);

  /* ---------- hero: letras entram, nome se abre e o retrato inclina ---------- */
  function dividirLetras(el) {
    var txt = el.textContent;
    el.textContent = '';
    for (var i = 0; i < txt.length; i++) {
      var s = document.createElement('span');
      s.className = 'letra';
      s.style.setProperty('--i', i + (el.classList.contains('nome-b') ? 4 : 0));
      s.textContent = txt[i];
      el.appendChild(s);
    }
  }
  var hero = document.getElementById('inicio');
  var nomeA = document.querySelector('.nome-a');
  var nomeB = document.querySelector('.nome-b');
  var retrato = document.querySelector('.hero-palco .retrato');
  var chips = document.querySelectorAll('.hero-palco .chip');
  if (hero && nomeA && nomeB) {
    if (!R.reduzido) { dividirLetras(nomeA); dividirLetras(nomeB); }
    var sai = 0, rx = 0, ry = 0, alvoX = 0, alvoY = 0, inclinando = false;
    var fatorChip = [40, 90, 140];

    var desenharRetrato = function () {
      if (!retrato) return;
      retrato.style.transform = 'perspective(900px) translate3d(0,' + (-60 * sai).toFixed(1) + 'px,0) scale(' +
        (1 - 0.22 * sai).toFixed(4) + ') rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      retrato.style.opacity = (1 - 0.6 * sai).toFixed(3);
    };

    var aoRolarHero = function () {
      if (R.reduzido) return;
      sai = clamp(window.scrollY / (window.innerHeight * 0.9), 0, 1);
      nomeA.style.transform = 'translate3d(' + (-16 * sai).toFixed(2) + 'vw,0,0)';
      nomeB.style.transform = 'translate3d(' + (16 * sai).toFixed(2) + 'vw,0,0)';
      nomeA.style.opacity = nomeB.style.opacity = (1 - sai).toFixed(3);
      for (var i = 0; i < chips.length; i++) chips[i].style.transform = 'translate3d(0,' + (-fatorChip[i % 3] * sai).toFixed(1) + 'px,0)';
      desenharRetrato();
    };
    registrar(hero, 'vista', aoRolarHero);
    aoRolarHero();

    // Inclinação pelo cursor: só mouse/caneta em tela grande, no máximo 6 graus
    var passoInclinacao = function () {
      rx += (alvoX - rx) * 0.12;
      ry += (alvoY - ry) * 0.12;
      desenharRetrato();
      if (Math.abs(alvoX - rx) > 0.02 || Math.abs(alvoY - ry) > 0.02) requestAnimationFrame(passoInclinacao);
      else inclinando = false;
    };
    var inclinar = function () { if (!inclinando) { inclinando = true; requestAnimationFrame(passoInclinacao); } };
    hero.addEventListener('pointermove', function (ev) {
      if (R.reduzido || R.movel || ev.pointerType === 'touch' || !retrato) return;
      var r = hero.getBoundingClientRect();
      alvoY = ((ev.clientX - r.left) / r.width - 0.5) * 12;
      alvoX = -((ev.clientY - r.top) / r.height - 0.5) * 12;
      inclinar();
    });
    hero.addEventListener('pointerleave', function () { alvoX = alvoY = 0; inclinar(); });
  }

  /* ---------- sobre: manifesto que acende palavra por palavra ---------- */
  // Idempotente: desfaz as palavras antigas antes de dividir de novo (troca de idioma)
  function dividirPalavras(el) {
    el.querySelectorAll('.palavra').forEach(function (s) { s.replaceWith(document.createTextNode(s.textContent)); });
    el.normalize();
    var nos = [], walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    while (walker.nextNode()) nos.push(walker.currentNode);
    var n = 0;
    nos.forEach(function (no) {
      var partes = no.textContent.split(/(\s+)/);
      var frag = document.createDocumentFragment();
      partes.forEach(function (parte) {
        if (!parte) return;
        if (/^\s+$/.test(parte)) { frag.appendChild(document.createTextNode(parte)); return; }
        var s = document.createElement('span');
        s.className = 'palavra';
        s.textContent = parte;
        frag.appendChild(s);
        n++;
      });
      no.replaceWith(frag);
    });
    return n;
  }

  var manifesto = document.querySelector('.manifesto');
  var textoManifesto = document.querySelector('.manifesto-texto');
  if (manifesto && textoManifesto) {
    var palavras = [], acesasAgora = 0, ultimoP = 0;
    var acender = function (p) {
      ultimoP = p;
      var alvo = Math.min(palavras.length, Math.round(p * 1.15 * palavras.length));
      if (alvo === acesasAgora) return;
      var de = Math.min(alvo, acesasAgora), ate = Math.max(alvo, acesasAgora);
      for (var i = de; i < ate; i++) palavras[i].classList.toggle('acesa', i < alvo);
      acesasAgora = alvo;
    };
    var preparar = function () {
      dividirPalavras(textoManifesto);
      palavras = Array.prototype.slice.call(textoManifesto.querySelectorAll('.palavra'));
      acesasAgora = 0;
      acender(ultimoP);
    };
    preparar();
    document.addEventListener('i18n:changed', preparar);
    registrar(manifesto, 'preso', acender);
  }

  /* ---------- projetos: carrossel horizontal guiado pela rolagem ---------- */
  var secProj = document.getElementById('projetos');
  var palco = document.querySelector('.projetos-palco');
  var trilho = document.querySelector('.projetos-trilho');
  var janela = document.querySelector('.projetos-janela');
  if (secProj && palco && trilho && janela) {
    var cardsProj = Array.prototype.slice.call(trilho.children);
    var contador = secProj.querySelector('[data-atual]');
    var totalEl = secProj.querySelector('[data-total]');
    var barraProj = secProj.querySelector('.projetos-progresso');
    var desloc = 0, topoPalco = 0;
    var dois = function (n) { return (n < 10 ? '0' : '') + n; };
    if (totalEl) totalEl.textContent = dois(cardsProj.length);

    // O contador aponta um card destacado que avança por igual de 01 até o último,
    // mas nunca um card cortado: fica preso entre o primeiro e o último inteiros na tela
    var destacado = -1, larguraJanela = 0, posCards = [];
    var mostrarAtual = function (p, deslocado) {
      var i = Math.round(p * (cardsProj.length - 1));
      var primeiro = -1, ultimoVisivel = -1;
      for (var k = 0; k < posCards.length; k++) {
        var esq = posCards[k][0] - deslocado, dir = esq + posCards[k][1];
        if (esq >= -1 && dir <= larguraJanela + 1) { if (primeiro < 0) primeiro = k; ultimoVisivel = k; }
      }
      if (primeiro >= 0) i = Math.min(Math.max(i, primeiro), ultimoVisivel);
      if (i !== destacado) {
        if (destacado >= 0) cardsProj[destacado].firstElementChild.classList.remove('atual');
        cardsProj[i].firstElementChild.classList.add('atual');
        destacado = i;
      }
      var n = i + 1;
      if (contador && contador.textContent !== dois(n)) contador.textContent = dois(n);
      if (barraProj) barraProj.style.setProperty('--p', p.toFixed(4));
    };
    var livre = function () { return R.movel || R.reduzido; };

    // Onde a pessoa estava no carrossel, anotado só durante a rolagem normal (não no meio
    // de um redimensionamento), para voltar ao mesmo ponto quando o modo muda
    var eraLivre = null, altPalco = 0, redimensionando = false, fimRedim = null;
    var lugar = { dentro: false, frac: 0 };
    var anotar = function (frac) {
      if (redimensionando) return;
      var meio = window.scrollY + window.innerHeight * 0.5;
      lugar.dentro = meio >= topoPalco && meio < topoPalco + altPalco;
      lugar.frac = frac;
    };
    window.addEventListener('resize', function () {
      redimensionando = true;
      clearTimeout(fimRedim);
      fimRedim = setTimeout(function () { redimensionando = false; }, 400);
    });

    R.aoMedir.push(function () {
      var agora = livre(), mudou = eraLivre !== null && eraLivre !== agora;
      secProj.classList.toggle('projetos-livre', agora);
      larguraJanela = janela.clientWidth;
      posCards = cardsProj.map(function (li) { return [li.offsetLeft, li.offsetWidth]; });
      if (agora) {
        palco.style.height = '';
        trilho.style.transform = '';
      } else {
        var ultimo = cardsProj[cardsProj.length - 1];
        var borda = parseFloat(getComputedStyle(trilho).paddingLeft) || 0;
        desloc = Math.max(0, ultimo.offsetLeft + ultimo.offsetWidth + borda - janela.clientWidth);
        var altura = (desloc + window.innerHeight) + 'px';
        if (palco.style.height !== altura) palco.style.height = altura;
      }
      topoPalco = palco.getBoundingClientRect().top + window.scrollY;
      altPalco = palco.offsetHeight;
      eraLivre = agora;
      if (!mudou || !lugar.dentro) return;
      if (agora) {
        janela.scrollLeft = lugar.frac * (janela.scrollWidth - janela.clientWidth);
        window.scrollTo({ top: topoPalco, behavior: 'instant' });
      } else {
        window.scrollTo({ top: topoPalco + lugar.frac * (altPalco - window.innerHeight), behavior: 'instant' });
      }
    });

    registrar(palco, 'preso', function (p) {
      if (livre()) { anotar(lugar.frac); return; }
      trilho.style.transform = 'translate3d(' + (-p * desloc).toFixed(1) + 'px,0,0)';
      mostrarAtual(p, p * desloc);
      anotar(p);
    });

    // No modo livre o contador acompanha o deslize do trilho
    janela.addEventListener('scroll', function () {
      if (!livre()) return;
      var max = janela.scrollWidth - janela.clientWidth;
      var frac = max > 0 ? Math.min(1, janela.scrollLeft / max) : 0;
      mostrarAtual(frac, janela.scrollLeft);
      anotar(frac);
    }, { passive: true });

    // Foco por teclado num card: rola a página até ele aparecer
    trilho.addEventListener('focusin', function (ev) {
      if (livre()) return;
      var li = ev.target.closest('.projetos-trilho > li');
      var i = cardsProj.indexOf(li);
      if (i < 0) return;
      var p = cardsProj.length > 1 ? i / (cardsProj.length - 1) : 0;
      window.scrollTo({ top: topoPalco + p * (palco.offsetHeight - window.innerHeight), behavior: 'instant' });
    });
    medir();
  }

  /* ---------- trajetória: a linha se preenche e o ponto desce junto com a rolagem ---------- */
  document.querySelectorAll('.tempo').forEach(function (tempo) {
    var cheio = tempo.querySelector('.tempo-cheio');
    var ponto = tempo.querySelector('.tempo-ponto');
    var linha = tempo.querySelector('.tempo-linha');
    var itens = Array.prototype.slice.call(tempo.querySelectorAll('ol > li'));
    var topo = 0, alt = 1, altLinha = 0, offsets = [];
    R.aoMedir.push(function () {
      topo = tempo.getBoundingClientRect().top + window.scrollY;
      alt = tempo.offsetHeight || 1;
      altLinha = linha ? linha.offsetHeight : alt;
      offsets = itens.map(function (li) { return li.offsetTop; });
    });
    registrar(tempo, 'vista', function () {
      var q = R.reduzido ? 1 : clamp((window.scrollY + window.innerHeight * 0.6 - topo) / alt, 0, 1);
      if (cheio) cheio.style.transform = 'scaleY(' + q.toFixed(4) + ')';
      if (ponto) ponto.style.transform = 'translate3d(0,' + (q * altLinha).toFixed(1) + 'px,0)';
      for (var i = 0; i < itens.length; i++) itens[i].classList.toggle('ativo', offsets[i] <= q * alt + 1 && q > 0);
    });
  });

  /* ---------- processo: a linha corre e cada passo acende quando ela chega ---------- */
  var processo = document.querySelector('ol.processo');
  if (processo) {
    var passos = Array.prototype.slice.call(processo.children);
    var topoProc = 0;
    R.aoMedir.push(function () { topoProc = processo.getBoundingClientRect().top + window.scrollY; });
    registrar(processo, 'vista', function () {
      var q = R.reduzido ? 1 : clamp((window.scrollY + window.innerHeight * 0.8 - topoProc) / (window.innerHeight * 0.5), 0, 1);
      processo.style.setProperty('--q', q.toFixed(4));
      var n = passos.length - 1;
      for (var i = 0; i < passos.length; i++) passos[i].classList.toggle('aceso', q > 0 && q >= i / n - 0.001);
    });
  }
  /* ---------- contato: o título gigante desliza de leve com a rolagem ---------- */
  var gigante = document.querySelector('.contato-gigante');
  if (gigante && gigante.firstElementChild) {
    var miolo = gigante.firstElementChild;
    registrar(gigante, 'vista', function (p) {
      if (R.reduzido) return;
      miolo.style.transform = 'translate3d(' + ((0.5 - p) * 10).toFixed(2) + 'vw,0,0)';
    });
  }

  /* ---------- recarregar ou voltar: a posição é restaurada aqui, não pelo navegador ----------
     O navegador restaura antes das fontes carregarem (texto mais alto) e se ancora em algo
     dentro dos palcos presos, então caía depois do carrossel. Guardamos a seção e a fração
     dentro dela e reaplicamos depois que as fontes chegam, se a pessoa ainda não rolou. */
  (function () {
    var CHAVE = 'gm_rolagem';
    var secoes = function () { return Array.prototype.slice.call(document.querySelectorAll('#conteudo > [id]')); };
    var guardar = function () {
      var y = window.scrollY, lista = secoes(), dado = { u: location.pathname, y: y };
      for (var i = 0; i < lista.length; i++) {
        var r = lista[i].getBoundingClientRect(), topo = r.top + y;
        if (y >= topo && y < topo + lista[i].offsetHeight) { dado.id = lista[i].id; dado.f = (y - topo) / lista[i].offsetHeight; break; }
      }
      try { sessionStorage.setItem(CHAVE, JSON.stringify(dado)); } catch (e) { /* modo privado */ }
    };
    var lido = null;
    try { lido = JSON.parse(sessionStorage.getItem(CHAVE) || 'null'); } catch (e) { lido = null; }
    var nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    var tipo = nav ? nav.type : '';
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('pagehide', guardar);
    if (!lido || lido.u !== location.pathname || (tipo !== 'reload' && tipo !== 'back_forward')) return;

    var mexeu = false;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
      window.addEventListener(ev, function () { mexeu = true; }, { passive: true, once: true });
    });
    var restaurar = function () {
      if (mexeu) return;
      var alvo = lido.y, sec = lido.id && document.getElementById(lido.id);
      if (sec) alvo = sec.getBoundingClientRect().top + window.scrollY + lido.f * sec.offsetHeight;
      window.scrollTo({ top: alvo, behavior: 'instant' });
      medir();
    };
    restaurar();
    window.addEventListener('load', restaurar);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(restaurar);
  })();

  medir();
})();

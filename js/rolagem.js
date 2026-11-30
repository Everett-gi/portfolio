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
})();

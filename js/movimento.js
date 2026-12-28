/* ============================================================
   Portfólio · movimento
   O site segue o "reduzir movimento" do sistema. Quem tem essa
   opção ligada vê o botão #trocaMovimento no topo e pode ligar as
   animações só neste site; a escolha fica salva no navegador.
   Fica no <head> para a página já nascer no modo certo.
     Movimento.reduzido()  true quando nada deve animar
     html.vivo             a pessoa pediu as animações
   ============================================================ */
(function () {
  'use strict';

  var CHAVE = 'gm_movimento';
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ligado = false;
  try { ligado = localStorage.getItem(CHAVE) === '1'; } catch (e) { /* modo privado */ }
  if (ligado) document.documentElement.classList.add('vivo');

  window.Movimento = {
    reduzido: function () { return mq.matches && !ligado; },
    aoMudar: function (fn) { if (mq.addEventListener) mq.addEventListener('change', fn); }
  };

  // Recarrega para todos os blocos montarem de novo no modo escolhido
  document.addEventListener('click', function (ev) {
    if (!ev.target.closest('#trocaMovimento')) return;
    try {
      if (ligado) localStorage.removeItem(CHAVE); else localStorage.setItem(CHAVE, '1');
    } catch (e) { return; }
    location.reload();
  });
})();

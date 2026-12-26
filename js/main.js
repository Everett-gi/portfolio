/* ============================================================
   Portfólio · interações
   - revela as seções ao rolar e anima os números
   - destaca na navegação a seção visível
   - duplica a faixa de instituições para o loop contínuo
   - mostra a foto (img/perfil.jpg) se ela existir
   - formulário de contato: monta a mensagem e abre o WhatsApp
   ============================================================ */
(function () {
  'use strict';

  var raiz = document.documentElement;
  raiz.classList.add('js');
  var semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WHATSAPP = '5524981312273';

  function idioma() { return (window.i18n && window.i18n.lang) || 'pt'; }
  function texto(chave, alt) {
    var v = window.i18n && window.i18n.t(chave);
    return v || alt;
  }
  function formatar(n) { return n.toLocaleString(idioma() === 'en' ? 'en-US' : 'pt-BR'); }

  /* ---------- números (contadores) ---------- */
  var contadores = Array.prototype.slice.call(document.querySelectorAll('[data-contar]'));
  contadores.forEach(function (el) { el.textContent = formatar(+el.dataset.contar); });

  function animarNumero(el) {
    if (el.dataset.animado) return;
    el.dataset.animado = '1';
    var alvo = +el.dataset.contar;
    if (semAnimacao || alvo < 3) { el.textContent = formatar(alvo); return; }
    var inicio = null, duracao = 700;
    function passo(ts) {
      if (!inicio) inicio = ts;
      var p = Math.min((ts - inicio) / duracao, 1);
      var suave = 1 - Math.pow(1 - p, 3);
      el.textContent = formatar(Math.round(alvo * suave));
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  /* ---------- revelar ao rolar ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !semAnimacao) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('visivel');
        e.target.querySelectorAll('[data-contar]').forEach(animarNumero);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* reformatar números ao trocar de idioma (1.275 ↔ 1,275) */
  document.addEventListener('i18n:changed', function () {
    contadores.forEach(function (el) { el.textContent = formatar(+el.dataset.contar); });
  });

  /* ---------- navegação: seção ativa ---------- */
  var linksNav = document.querySelectorAll('.nav-link');
  var mapa = {};
  linksNav.forEach(function (a) { mapa[a.getAttribute('href').slice(1)] = a; });
  var secoes = Object.keys(mapa).map(function (id) { return document.getElementById(id); }).filter(Boolean);

  var trilhoNav = document.querySelector('.nav-links');
  function marcar(id) {
    linksNav.forEach(function (a) { a.classList.toggle('ativo', a === mapa[id]); });
    // No celular o menu desliza de lado: mantém a seção atual à vista
    var link = mapa[id];
    if (trilhoNav && link && trilhoNav.scrollWidth > trilhoNav.clientWidth) {
      trilhoNav.scrollTo({ left: link.offsetLeft - trilhoNav.offsetLeft - (trilhoNav.clientWidth - link.offsetWidth) / 2, behavior: semAnimacao ? 'auto' : 'smooth' });
    }
  }
  if ('IntersectionObserver' in window && secoes.length) {
    var obsNav = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) marcar(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(function (s) { obsNav.observe(s); });
  }

  /* ---------- faixa de instituições em loop: duplica os itens ---------- */
  document.querySelectorAll('[data-loop]').forEach(function (trilho) {
    Array.prototype.slice.call(trilho.children).forEach(function (item) {
      var copia = item.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      copia.removeAttribute('data-i18n');
      trilho.appendChild(copia);
    });
  });

  /* ---------- foto opcional (data-foto no .retrato) ---------- */
  var retrato = document.querySelector('.retrato[data-foto]');
  if (retrato && retrato.dataset.foto) {
    var foto = new Image();
    foto.className = 'retrato-foto';
    foto.width = 400; foto.height = 533;
    foto.alt = texto('hero.fotoAlt', 'Foto de Gildean Monteiro');
    foto.addEventListener('load', function () {
      retrato.insertBefore(foto, retrato.firstChild);
      retrato.classList.add('com-foto');
    });
    foto.src = retrato.dataset.foto;
  }

  /* ---------- FAQ: uma resposta aberta por vez ---------- */
  var perguntas = document.querySelectorAll('.faq details');
  perguntas.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      perguntas.forEach(function (outro) { if (outro !== d) outro.open = false; });
    });
  });

  /* ---------- formulário → WhatsApp ---------- */
  var form = document.getElementById('formContato');
  if (form) {
    var erro = document.getElementById('formErro');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nome = form.nome.value.trim();
      var empresa = form.empresa.value.trim();
      var msg = form.mensagem.value.trim();
      if (!nome || !msg) {
        erro.hidden = false;
        (nome ? form.mensagem : form.nome).focus();
        return;
      }
      erro.hidden = true;
      var linhas = [
        texto('f.whatsIntro', 'Olá, Gildean! Vi seu portfólio e gostaria de conversar.'),
        '',
        texto('f.whatsNome', 'Nome') + ': ' + nome
      ];
      if (empresa) linhas.push(texto('f.whatsEmpresa', 'Empresa') + ': ' + empresa);
      linhas.push(texto('f.whatsMsg', 'Mensagem') + ': ' + msg);
      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(linhas.join('\n'));
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------- habilidades: sanfona + tela de código ---------- */
  var habs = Array.prototype.slice.call(document.querySelectorAll('.hab'));
  if (habs.length) {
    var telaNum = document.querySelector('.tela-hab-num');
    var telaNome = document.querySelector('.tela-hab-nome');
    var ultimoPonteiro = '';
    var atualHab = habs[0];

    var mostrarNaTela = function (card) {
      if (!telaNum || !card) return;
      telaNum.textContent = card.querySelector('.hab-num').textContent;
      telaNome.textContent = card.querySelector('.hab-titulo').textContent;
    };
    var abrirHab = function (card, abrir) {
      habs.forEach(function (c) {
        var aberto = c === card && abrir !== false;
        c.classList.toggle('aberto', aberto);
        c.querySelector('.hab-cab').setAttribute('aria-expanded', aberto ? 'true' : 'false');
      });
      if (abrir !== false) { atualHab = card; mostrarNaTela(card); }
    };

    habs.forEach(function (card) {
      var botao = card.querySelector('.hab-cab');
      var espera = null;
      botao.addEventListener('pointerdown', function (ev) { ultimoPonteiro = ev.pointerType; });
      // Mouse só abre (um sempre fica aberto); teclado e toque abrem e fecham
      botao.addEventListener('click', function (ev) {
        var aberto = card.classList.contains('aberto');
        if (ev.detail > 0 && ultimoPonteiro === 'mouse') abrirHab(card);
        else abrirHab(card, !aberto);
      });
      // Hover só abre depois de 120 ms parado: passar de raspão não troca o card
      card.addEventListener('pointerenter', function (ev) {
        if (ev.pointerType !== 'mouse') return;
        clearTimeout(espera);
        espera = setTimeout(function () { if (!card.classList.contains('aberto')) abrirHab(card); }, 120);
      });
      card.addEventListener('pointerleave', function () { clearTimeout(espera); });
    });

    document.addEventListener('i18n:changed', function () { mostrarNaTela(atualHab); });

    // Linhas da tela: larguras e cores fixas (semente), repetidas para o loop
    var rolo = document.querySelector('.tela-rolo');
    if (rolo) {
      var cores = ['var(--brand-2)', 'var(--mint)', 'rgba(245,236,226,.55)', '#b99bff', 'rgba(245,236,226,.3)'];
      var semente = 7;
      var aleatorio = function () { semente = (semente * 9301 + 49297) % 233280; return semente / 233280; };
      var html = '';
      for (var i = 0; i < 24; i++) {
        html += '<i style="--w:' + Math.round(22 + aleatorio() * 58) + '%;--c:' + cores[Math.floor(aleatorio() * cores.length)] +
          ';--r:' + (Math.floor(aleatorio() * 4) * 16) + 'px"></i>';
      }
      rolo.innerHTML = html + html;
    }
  }

  /* ---------- terminal do Hub: as linhas aparecem quando ele entra na tela ---------- */
  var terminal = document.querySelector('.terminal');
  if (terminal) {
    var corpoTerm = terminal.querySelector('.terminal-corpo');
    if (corpoTerm) terminal.style.setProperty('--linhas', corpoTerm.textContent.split('\n').length);
    if ('IntersectionObserver' in window && !semAnimacao) {
      var obsTerm = new IntersectionObserver(function (ent) {
        if (!ent[0].isIntersecting) return;
        terminal.classList.add('digitando');
        obsTerm.disconnect();
      }, { threshold: 0.35 });
      obsTerm.observe(terminal);
    } else {
      terminal.classList.add('digitando');
    }
  }
})();

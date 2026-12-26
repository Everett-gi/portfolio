import { checagem, ferramentas as f } from '../nucleo.mjs';

checagem('retrato-esmaece', async () => {
  const page = await f.abrir('/');
  await page.waitForTimeout(1500);
  // o retrato só aparece com foto (data-foto); aqui a classe simula uma
  await page.evaluate(() => document.querySelector('.hero-palco .retrato').classList.add('com-foto'));
  await f.rolarPara(page, 600);
  const op = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.hero-palco .retrato')).opacity));
  f.afirmar(op < 0.9, `opacidade do retrato depois de rolar: ${op}`);
});

checagem('reduzido-ao-vivo', async () => {
  const page = await f.abrir('/');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(400);
  const r = await page.evaluate(() => ({ livre: document.getElementById('projetos').classList.contains('projetos-livre'), alt: document.querySelector('.projetos-palco').style.height }));
  f.afirmar(r.livre && !r.alt, `depois de ligar reduzir movimento: livre=${r.livre}, altura do palco="${r.alt}"`);
});

const palco = (page) => page.evaluate(() => {
  const p = document.querySelector('.projetos-palco');
  const s = document.getElementById('projetos');
  const topo = p.getBoundingClientRect().top + scrollY;
  const st = s.getBoundingClientRect().top + scrollY;
  return { topo, fim: topo + p.offsetHeight - innerHeight, secTopo: st, secFim: st + s.offsetHeight, y: scrollY };
});

checagem('carrossel-resize-modo', async () => {
  const page = await f.abrir('/', { largura: 1440, altura: 900 });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  let a = await palco(page);
  await f.rolarPara(page, a.topo + 0.5 * (a.fim - a.topo));
  await page.setViewportSize({ width: 600, height: 900 });
  await page.waitForTimeout(400);
  a = await palco(page);
  f.afirmar(a.y >= a.secTopo - 2 && a.y < a.secFim, `em 600px a tela saiu dos projetos (y=${Math.round(a.y)}, seção ${Math.round(a.secTopo)}..${Math.round(a.secFim)})`);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(400);
  a = await palco(page);
  const p = (a.y - a.topo) / (a.fim - a.topo);
  f.afirmar(p >= 0 && p < 0.9, `de volta a 1440px caiu em p=${p.toFixed(2)}`);
});

checagem('medir-sem-escrita-inutil', async () => {
  const page = await f.abrir('/');
  const n = await page.evaluate(async () => {
    const palco = document.querySelector('.projetos-palco');
    let n = 0;
    new MutationObserver((m) => { n += m.length; }).observe(palco, { attributes: true, attributeFilter: ['style'] });
    window.Rolagem.medir(); window.Rolagem.medir(); window.Rolagem.medir();
    await new Promise((r) => setTimeout(r, 50));
    return n;
  });
  f.afirmar(n === 0, `${n} escritas de style no palco sem a medida mudar`);
});

checagem('h1-nome-acessivel', async () => {
  const page = await f.abrir('/');
  const r = await page.evaluate(() => { const h = document.querySelector('h1'); return { aria: h.getAttribute('aria-label'), sr: h.querySelector('.sr-only')?.textContent || '' }; });
  f.afirmar(r.aria === null, 'o h1 ainda depende de aria-label');
  f.afirmar(/Gildean Monteiro/.test(r.sr) && /full stack/i.test(r.sr), `texto oculto do h1: "${r.sr}"`);
  const snap = await page.locator('h1').ariaSnapshot();
  f.afirmar(/Gildean Monteiro/.test(snap) && /full stack/i.test(snap), 'nome acessível do h1: ' + snap);
});

// Contraste WCAG: cor do texto (com alfa) sobre o primeiro fundo opaco dos ancestrais
const CONTRASTE = () => {
  const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  window.__contraste = (el) => {
    let fundo = [10, 8, 7];
    for (let e = el; e; e = e.parentElement) {
      const c = rgb(getComputedStyle(e).backgroundColor);
      if (c.length === 3 || (c.length === 4 && c[3] >= 0.95)) { fundo = c.slice(0, 3); break; }
    }
    const t = rgb(getComputedStyle(el).color), a = t.length === 4 ? t[3] : 1;
    const cor = [0, 1, 2].map((i) => t[i] * a + fundo[i] * (1 - a));
    const [l1, l2] = [lum(cor), lum(fundo)].sort((x, y) => y - x);
    return (l1 + 0.05) / (l2 + 0.05);
  };
};

checagem('contraste-textos', async () => {
  const page = await f.abrir('/', { reduzido: true });
  await page.evaluate(CONTRASTE);
  const ruins = await page.evaluate(() => {
    const sels = ['.faixa-rotulo', '.rodape-base', '.terminal-barra span', '.tela-barra span', '.tela-total', '.cert-data', '.canal-rotulo',
      '.graduacao-numeros dt', '.cartao-ficha dt', '.destaque-obs', '.form-obs', '.graduacao-rodape', '.mono-rotulo', '.tec-nome', '.lt-data'];
    const out = [];
    sels.forEach((s) => document.querySelectorAll(s).forEach((el) => { const c = window.__contraste(el); if (c < 4.5) out.push(`${s} ${c.toFixed(2)}`); }));
    return [...new Set(out)];
  });
  f.afirmar(ruins.length === 0, 'abaixo de 4.5: ' + ruins.join(', '));
  const page2 = await f.abrir('/');
  await page2.evaluate(CONTRASTE);
  const apagada = await page2.evaluate(() => window.__contraste(document.querySelector('.manifesto-texto .palavra:not(.acesa)')));
  f.afirmar(apagada >= 3, `palavra apagada do manifesto: ${apagada.toFixed(2)}`);
});

checagem('pre-e-atalhos', async () => {
  const page = await f.abrir('/');
  const r = await page.evaluate(() => ({
    pre: document.querySelector('.terminal-corpo').getAttribute('tabindex'),
    cta: document.querySelector('.cta-movel').closest('aside,nav,[role="complementary"],[role="navigation"]') ? 'ok' : 'fora'
  }));
  f.afirmar(r.pre === '0', 'o terminal rolável não recebe foco do teclado');
  f.afirmar(r.cta === 'ok', 'os atalhos do celular estão fora de uma região');
});

checagem('certificados-cards-botao', async () => {
  const page = await f.abrir('/certificados');
  await page.waitForTimeout(300);
  const r = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.acred')];
    return { n: cards.length, tags: [...new Set(cards.map((c) => c.tagName))], comTitulo: cards.filter((c) => c.querySelector('h1,h2,h3,h4,h5,h6')).length };
  });
  f.afirmar(r.n > 20, `${r.n} cards`);
  f.afirmar(!r.tags.includes('ARTICLE'), 'card com role=button não pode ser <article>: ' + r.tags);
  f.afirmar(r.comTitulo === 0, `${r.comTitulo} cards-botão com título de seção dentro (pula do h1 para h3)`);
  await page.keyboard.press('Tab');
  await page.focus('.acred');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(200);
  f.afirmar(await page.evaluate(() => document.getElementById('modalCred').open), 'Enter no card não abriu o certificado');
});

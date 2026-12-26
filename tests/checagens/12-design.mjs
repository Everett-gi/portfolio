import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checagem, ferramentas as f } from '../nucleo.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

// Texto dos botões sobre a cor do próprio botão: WCAG AA pede 4.5:1
checagem('contraste-botoes', async () => {
  for (const rota of ['/', '/certificados']) {
    const page = await f.abrir(rota, { reduzido: true });
    await page.waitForTimeout(300);
    const ruins = await page.evaluate(() => {
      const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
      const lum = (c) => c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
      return [...document.querySelectorAll('.btn-brand, .btn-whats, .btn-roxo, .nav-cta, .farea.ativa')].map((el) => {
        const s = getComputedStyle(el), fundo = rgb(s.backgroundColor);
        if (s.backgroundImage !== 'none' || fundo[3] === 0) return `${el.className}: fundo não é uma cor chapada`;
        const [a, b] = [lum(rgb(s.color)), lum(fundo)].sort((x, y) => y - x), c = (a + 0.05) / (b + 0.05);
        return c < 4.5 ? `${el.className}: ${c.toFixed(2)}` : '';
      }).filter(Boolean);
    });
    f.afirmar(ruins.length === 0, `${rota}: ${ruins.join(' | ')}`);
  }
});

checagem('texto-minimo', async () => {
  for (const rota of ['/', '/certificados']) for (const op of [{}, { aparelho: 'iPhone 13' }]) {
    const page = await f.abrir(rota, { ...op, reduzido: true });
    await page.waitForTimeout(300);
    const pequenos = await page.evaluate(() => {
      const out = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const el = w.currentNode.parentElement;
        if (!w.currentNode.textContent.trim() || !el.getClientRects().length) continue;
        const t = parseFloat(getComputedStyle(el).fontSize);
        if (t < 12) out.add(`${el.className || el.tagName} ${t}px`);
      }
      return [...out];
    });
    f.afirmar(pequenos.length === 0, `${rota}: abaixo de 12px: ${pequenos.slice(0, 5).join(', ')}`);
  }
});

// O botão do currículo aparece sem rolar em notebook comum
checagem('topo-cabe', async () => {
  for (const [largura, altura] of [[1366, 768], [1440, 900], [1920, 1080]]) {
    const page = await f.abrir('/', { largura, altura });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(200);
    const base = await page.evaluate(() => document.querySelector('.hero-acoes .btn-brand').getBoundingClientRect().bottom);
    f.afirmar(base <= altura - 12, `${largura}x${altura}: o botão termina em ${Math.round(base)}`);
  }
});

// No celular o menu mostra as seções, desliza de lado e acompanha a seção atual
checagem('menu-celular', async () => {
  const page = await f.abrir('/', { aparelho: 'iPhone 13' });
  const visiveis = await page.evaluate(() => [...document.querySelectorAll('.nav-links .nav-link')].filter((a) => a.getClientRects().length).length);
  f.afirmar(visiveis === 6, `${visiveis} links no menu do celular`);
  await page.evaluate(() => { const s = document.getElementById('faq'); window.scrollTo({ top: s.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }); });
  await page.waitForTimeout(1200);
  const r = await page.evaluate(() => {
    const t = document.querySelector('.nav-links').getBoundingClientRect(), a = document.querySelector('.nav-links .ativo'), b = a.getBoundingClientRect();
    return { id: a.getAttribute('href'), dentro: b.left >= t.left - 1 && b.right <= t.right + 1 };
  });
  f.afirmar(r.id === '#faq' && r.dentro, 'link da seção atual fora da vista: ' + JSON.stringify(r));
});

checagem('sem-terceiros', async () => {
  for (const rota of ['/', '/certificados', '/curriculo/curriculo.html']) {
    const page = await f.abrir(rota);
    const fora = [];
    page.on('request', (r) => { if (!r.url().startsWith(f.BASE) && !r.url().startsWith('data:')) fora.push(r.url()); });
    await page.reload({ waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    f.afirmar(fora.length === 0, `${rota} pede a outro servidor: ${fora[0]}`);
    const ok = await page.evaluate(() => document.fonts.check('16px Geist') && [...document.fonts].some((x) => x.family.replace(/["']/g, '') === 'Geist' && x.status === 'loaded'));
    f.afirmar(ok, `${rota}: a Geist não carregou`);
  }
  f.afirmar(!/googleapis|gstatic/.test(fs.readFileSync(path.join(RAIZ, 'vercel.json'), 'utf8')), 'a CSP ainda libera as fontes do Google');
});

checagem('fisionation-imagem', async () => {
  for (const op of [{}, { aparelho: 'iPhone 13' }]) {
    const page = await f.abrir('/', op);
    await page.evaluate(() => document.getElementById('fisionation').scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(700);
    const r = await page.evaluate(() => { const i = document.querySelector('.fisio-tela img'); return { w: i.naturalWidth, alt: i.alt, src: i.currentSrc.split('/').pop() }; });
    f.afirmar(r.w > 0 && r.alt.length > 30, 'imagem do Fisionation: ' + JSON.stringify(r));
    f.afirmar(r.src.includes('movel') === !!op.aparelho, 'recorte errado para a tela: ' + r.src);
  }
});

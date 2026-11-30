import { checagem, ferramentas } from "../nucleo.mjs";
const { abrir, rolarPara, afirmar } = ferramentas;

/* ================= checagens base ================= */

checagem('sem-erros-console', async () => {
  for (const c of ['/', '/certificados.html']) {
    const page = await abrir(c);
    const alt = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let i = 1; i <= 6; i++) await rolarPara(page, (alt * i) / 6);
    afirmar(page.erros.length === 0, `${c}: ${page.erros.join(' | ')}`);
  }
});

checagem('sem-rolagem-horizontal', async () => {
  for (const largura of [360, 768, 1280, 1920]) {
    const page = await abrir('/', { largura, altura: 800 });
    const alt = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let i = 0; i <= 10; i++) {
      await rolarPara(page, (alt * i) / 10);
      const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      afirmar(sw <= iw, `${largura}px, passo ${i}: scrollWidth ${sw} > ${iw}`);
    }
  }
});

checagem('i18n-completo', async () => {
  const page = await abrir('/');
  const faltando = await page.evaluate(() => {
    window.i18n.set('en');
    const attrs = ['data-i18n', 'data-i18n-ph', 'data-i18n-al', 'data-i18n-alt', 'data-i18n-href'];
    const falta = [];
    attrs.forEach((a) => document.querySelectorAll('[' + a + ']').forEach((el) => {
      const k = el.getAttribute(a);
      if (!window.i18n.t(k)) falta.push(k);
    }));
    return [...new Set(falta)];
  });
  afirmar(faltando.length === 0, 'chaves sem EN: ' + faltando.join(', '));
});

checagem('sem-travessao', async () => {
  for (const idioma of ['pt', 'en']) {
    const page = await abrir('/', { idioma, reduzido: true });
    await page.waitForTimeout(900);
    const achados = await page.evaluate(() => (document.body.innerText.match(/.{0,30}[—–].{0,30}/g) || []));
    afirmar(achados.length === 0, `${idioma}: ${achados.slice(0, 3).join(' | ')}`);
  }
});

checagem('sem-js', async () => {
  const page = await abrir('/', { semJs: true });
  const ruins = await page.evaluate(() => [...document.querySelectorAll('h2, .projeto, .cert, .servico, .hab')]
    .filter((el) => { const s = getComputedStyle(el); return s.opacity !== '1' || s.visibility === 'hidden'; })
    .map((el) => el.className || el.tagName));
  afirmar(ruins.length === 0, 'invisíveis sem JS: ' + ruins.slice(0, 5).join(', '));
});


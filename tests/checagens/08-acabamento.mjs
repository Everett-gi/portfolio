import { checagem, ferramentas as f } from '../nucleo.mjs';

checagem('cortina-uma-vez', async () => {
  const page = await f.abrir('/');
  await page.evaluate(() => { window.__trocas = 0; document.addEventListener('i18n:changed', () => window.__trocas++); });
  await page.click('#trocaIdioma');
  await page.waitForTimeout(200);
  const durante = await page.evaluate(() => !!document.querySelector('.cortina.cortina-sobe'));
  f.afirmar(durante, 'a cortina não subiu');
  await page.waitForTimeout(900);
  const r = await page.evaluate(() => ({ n: window.__trocas, lang: document.documentElement.lang, sobe: !!document.querySelector('.cortina.cortina-sobe') }));
  f.afirmar(r.n === 1, `${r.n} eventos i18n:changed`);
  f.afirmar(r.lang === 'en', 'lang ' + r.lang);
  f.afirmar(!r.sobe, 'a cortina ficou na tela');
});

checagem('cortina-reduzido', async () => {
  const page = await f.abrir('/', { reduzido: true });
  await page.click('#trocaIdioma');
  await page.waitForTimeout(50);
  const r = await page.evaluate(() => ({ lang: document.documentElement.lang, sobe: !!document.querySelector('.cortina.cortina-sobe') }));
  f.afirmar(r.lang === 'en' && !r.sobe, `reduzido: lang ${r.lang}, cortina ${r.sobe}`);
});

checagem('faixa-loop', async () => {
  const page = await f.abrir('/');
  const r = await page.evaluate(() => {
    const li = [...document.querySelectorAll('.faixa-lista li')];
    return { n: li.length, ocultos: li.filter((e) => e.getAttribute('aria-hidden') === 'true').length };
  });
  f.afirmar(r.n === 18 && r.ocultos === 9, `faixa: ${r.n} itens, ${r.ocultos} ocultos`);
});

checagem('contato-gigante', async () => {
  const page = await f.abrir('/');
  const r = await page.evaluate(() => { const e = document.querySelector('.contato-gigante'); return e ? { aria: e.getAttribute('aria-hidden'), tam: parseFloat(getComputedStyle(e).fontSize) } : null; });
  f.afirmar(r && r.aria === 'true' && r.tam >= 56, 'contato gigante: ' + JSON.stringify(r));
  await page.evaluate(() => document.getElementById('contato').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(1200);
  await f.foto(page, 'contato');
  const ocultos = await page.evaluate(() => [...document.querySelectorAll('h2.titulo .mascara > span')]
    .filter((s) => { const r = s.closest('h2').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; })
    .filter((s) => !['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(getComputedStyle(s).transform)).length);
  f.afirmar(ocultos === 0, `${ocultos} títulos visíveis ainda escondidos na máscara`);
});

checagem('certificados-pagina', async () => {
  const page = await f.abrir('/certificados');
  await page.waitForTimeout(300);
  const antes = await page.evaluate(() => document.querySelectorAll('#arquivoGrid > *').length);
  f.afirmar(antes > 20, `${antes} certificados listados`);
  await page.fill('#busca', 'java');
  await page.waitForTimeout(300);
  const depois = await page.evaluate(() => document.querySelectorAll('#arquivoGrid > *:not([hidden])').length);
  f.afirmar(depois > 0 && depois < antes, `busca "java": ${depois} de ${antes}`);
  await page.click('#trocaIdioma');
  await page.waitForTimeout(1000);
  f.afirmar(await page.evaluate(() => document.documentElement.lang) === 'en', 'troca de idioma na página de certificados');
  f.afirmar(page.erros.length === 0, page.erros.join(' | '));
});

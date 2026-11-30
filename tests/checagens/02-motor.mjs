import { checagem, ferramentas as f } from '../nucleo.mjs';

const pBarra = (page) => page.evaluate(() => {
  const b = document.querySelector('.barra-progresso');
  return b ? parseFloat(getComputedStyle(b).getPropertyValue('--p')) : NaN;
});

checagem('barra-progresso', async () => {
  const page = await f.abrir('/');
  const ini = await pBarra(page);
  f.afirmar(Math.abs(ini) < 0.02, `no topo --p = ${ini}`);
  await f.rolarPara(page, 1e7);
  const fim = await pBarra(page);
  f.afirmar(Math.abs(fim - 1) < 0.02, `no fim --p = ${fim}`);
});

checagem('restaura-rolagem', async () => {
  const page = await f.abrir('/');
  const y = await page.evaluate(() => document.getElementById('sobre').offsetTop + 300);
  await f.rolarPara(page, y);
  await page.reload({ waitUntil: 'load' });
  const p = await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => {
    const b = document.querySelector('.barra-progresso');
    r(b ? parseFloat(getComputedStyle(b).getPropertyValue('--p')) : NaN);
  })));
  f.afirmar(p > 0.01, `após recarregar no meio, --p = ${p}`);
});

checagem('reduzido-titulos', async () => {
  const page = await f.abrir('/', { reduzido: true });
  const r = await page.evaluate(() => {
    const s = [...document.querySelectorAll('h2.titulo .mascara > span')];
    return { n: s.length, ruins: s.filter((e) => getComputedStyle(e).transform !== 'none').length };
  });
  f.afirmar(r.n > 0, 'nenhum título com máscara');
  f.afirmar(r.ruins === 0, `${r.ruins} títulos com transform no modo reduzido`);
});

checagem('titulo-revela', async () => {
  const page = await f.abrir('/');
  const y = await page.evaluate(() => document.querySelector('#processo h2.titulo').getBoundingClientRect().top + scrollY - 300);
  const antes = await page.evaluate(() => getComputedStyle(document.querySelector('#processo h2.titulo .mascara > span')).transform);
  f.afirmar(antes !== 'none', 'título já revelado antes de chegar nele');
  await f.rolarPara(page, y);
  await page.waitForTimeout(1200);
  const depois = await page.evaluate(() => getComputedStyle(document.querySelector('#processo h2.titulo .mascara > span')).transform);
  f.afirmar(depois === 'none' || depois === 'matrix(1, 0, 0, 1, 0, 0)', `título não revelou: ${depois}`);
});

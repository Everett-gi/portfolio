import { checagem, ferramentas as f } from '../nucleo.mjs';

checagem('hero-nome', async () => {
  const page = await f.abrir('/');
  const label = await page.evaluate(() => document.querySelector('h1')?.getAttribute('aria-label'));
  f.afirmar(label === 'Gildean Monteiro', `aria-label do h1: ${label}`);
  const h = await page.evaluate(() => document.getElementById('inicio').offsetHeight);
  await f.rolarPara(page, h * 0.9);
  const op = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.nome-a')).opacity));
  f.afirmar(op < 0.5, `opacidade de .nome-a depois de rolar: ${op}`);
  await f.foto(page, 'hero-rolado');
});

// fração de palavras acesas do manifesto
const acesas = (page) => page.evaluate(() => {
  const p = [...document.querySelectorAll('.manifesto-texto .palavra')];
  return { total: p.length, acesas: p.filter((e) => e.classList.contains('acesa')).length };
});
const limites = (page) => page.evaluate(() => {
  const m = document.querySelector('.manifesto');
  const topo = m.getBoundingClientRect().top + scrollY;
  return { topo, fim: topo + m.offsetHeight - innerHeight };
});

checagem('manifesto-acende', async () => {
  for (const op of [{}, { aparelho: 'iPhone 13' }]) {
    const page = await f.abrir('/', op);
    const { topo, fim } = await limites(page);
    await f.rolarPara(page, topo + 5);
    const a = await acesas(page);
    f.afirmar(a.total > 30, `manifesto com ${a.total} palavras`);
    f.afirmar(a.acesas / a.total < 0.2, `no início: ${a.acesas}/${a.total} acesas`);
    await f.foto(page, 'manifesto-inicio' + (op.aparelho ? '-movel' : ''));
    await f.rolarPara(page, (topo + fim) / 2);
    await f.foto(page, 'manifesto-meio' + (op.aparelho ? '-movel' : ''));
    await f.rolarPara(page, fim);
    const b = await acesas(page);
    f.afirmar(b.acesas === b.total, `no fim: ${b.acesas}/${b.total} acesas`);
    const fixo = await page.evaluate(() => document.querySelector('.manifesto-preso').getBoundingClientRect().top);
    f.afirmar(Math.abs(fixo) < 2, `bloco não está preso no topo (top=${fixo})`);
  }
});

checagem('manifesto-idioma', async () => {
  const page = await f.abrir('/');
  const original = await page.evaluate(() => document.querySelector('.manifesto-texto').textContent);
  const { topo, fim } = await limites(page);
  await f.rolarPara(page, (topo + fim) / 2);
  await page.evaluate(() => window.i18n.set('en'));
  await page.waitForTimeout(900);
  const en = await page.evaluate(() => document.querySelector('.manifesto-texto').textContent);
  f.afirmar(en !== original && /build/.test(en), 'manifesto não trocou para inglês');
  await page.evaluate(() => window.i18n.set('pt'));
  await page.waitForTimeout(900);
  const r = await page.evaluate(() => ({
    aninhadas: document.querySelectorAll('.palavra .palavra').length,
    texto: document.querySelector('.manifesto-texto').textContent,
    acesas: document.querySelectorAll('.manifesto-texto .palavra.acesa').length
  }));
  f.afirmar(r.aninhadas === 0, `${r.aninhadas} palavras aninhadas`);
  f.afirmar(r.texto === original, 'texto PT mudou depois de ir e voltar');
  f.afirmar(r.acesas > 0, 'nenhuma palavra acesa após trocar o idioma no meio');
});

checagem('manifesto-reduzido', async () => {
  const page = await f.abrir('/', { reduzido: true });
  const r = await page.evaluate(() => {
    const preso = getComputedStyle(document.querySelector('.manifesto-preso')).position;
    const cores = new Set([...document.querySelectorAll('.manifesto-texto .palavra')].filter((e) => !e.closest('strong,em')).map((e) => getComputedStyle(e).color));
    return { preso, cores: [...cores] };
  });
  f.afirmar(r.preso === 'static', `position no modo reduzido: ${r.preso}`);
  f.afirmar(r.cores.length === 1, `cores das palavras no modo reduzido: ${r.cores.join(' / ')}`);
});

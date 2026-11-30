import { checagem, ferramentas as f } from '../nucleo.mjs';

const info = (page, sel, classe) => page.evaluate(([s, c]) => {
  const el = document.querySelector(s);
  const itens = [...el.querySelectorAll(':scope > li, :scope ol > li')];
  const r = el.getBoundingClientRect();
  return { topo: r.top + scrollY, alt: el.offsetHeight, n: itens.length, ativos: itens.filter((i) => i.classList.contains(c)).length };
}, [sel, classe]);

checagem('tempo-ponto', async () => {
  const page = await f.abrir('/');
  let a = await info(page, '.tempo', 'ativo');
  f.afirmar(a.n >= 5, `.tempo com ${a.n} itens`);
  f.afirmar(a.ativos === 0, `${a.ativos} ativos antes de chegar`);
  await f.rolarPara(page, a.topo - 900 * 0.3);
  a = await info(page, '.tempo', 'ativo');
  f.afirmar(a.ativos >= 1, 'nenhum item ativo com a linha do tempo no meio da tela');
  f.afirmar(a.ativos < a.n, 'todos ativos cedo demais');
  await f.foto(page, 'trajetoria');
  await f.rolarPara(page, a.topo + a.alt);
  a = await info(page, '.tempo', 'ativo');
  f.afirmar(a.ativos === a.n, `no fim: ${a.ativos}/${a.n}`);
  const n = await page.evaluate(() => document.querySelectorAll('.tempo').length);
  f.afirmar(n === 2, `${n} linhas do tempo`);
});

checagem('processo-acende', async () => {
  const page = await f.abrir('/');
  let a = await info(page, 'ol.processo', 'aceso');
  f.afirmar(a.ativos === 0, `${a.ativos} acesos antes`);
  await f.rolarPara(page, a.topo + a.alt);
  a = await info(page, 'ol.processo', 'aceso');
  f.afirmar(a.ativos === 5, `no fim: ${a.ativos}/5`);
});

checagem('tempo-reduzido', async () => {
  const page = await f.abrir('/', { reduzido: true });
  const t = await info(page, '.tempo', 'ativo');
  const p = await info(page, 'ol.processo', 'aceso');
  f.afirmar(t.ativos === t.n && p.ativos === 5, `reduzido: tempo ${t.ativos}/${t.n}, processo ${p.ativos}/5`);
});

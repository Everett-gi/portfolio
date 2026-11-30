import { checagem, ferramentas as f } from '../nucleo.mjs';

const palco = (page) => page.evaluate(() => {
  const p = document.querySelector('.projetos-palco');
  const topo = p.getBoundingClientRect().top + scrollY;
  return { topo, fim: topo + p.offsetHeight - innerHeight };
});
const atual = (page) => page.evaluate(() => document.querySelector('[data-atual]').textContent.trim());
const ultimoDentro = (page) => page.evaluate(() => {
  const cards = document.querySelectorAll('.projetos-trilho .projeto');
  return cards[cards.length - 1].getBoundingClientRect().right <= innerWidth + 1;
});

checagem('carrossel-avanca', async () => {
  const page = await f.abrir('/');
  const { topo, fim } = await palco(page);
  f.afirmar(fim - topo > 300, `palco sem curso de rolagem (${fim - topo}px)`);
  await f.rolarPara(page, topo + 2);
  f.afirmar(await atual(page) === '01', 'início: ' + await atual(page));
  f.afirmar(!(await ultimoDentro(page)), 'o último card já aparece no início');
  await f.foto(page, 'projetos-inicio');
  await f.rolarPara(page, (topo + fim) / 2);
  await f.foto(page, 'projetos-meio');
  await f.rolarPara(page, fim);
  f.afirmar(await atual(page) === '06', 'fim: ' + await atual(page));
  f.afirmar(await ultimoDentro(page), 'o último card não ficou visível no fim');
  await f.foto(page, 'projetos-fim');
});

checagem('carrossel-resize', async () => {
  const page = await f.abrir('/');
  let { topo, fim } = await palco(page);
  await f.rolarPara(page, (topo + fim) / 2);
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.waitForTimeout(300);
  ({ topo, fim } = await palco(page));
  await f.rolarPara(page, fim);
  f.afirmar(await ultimoDentro(page), 'depois do resize o último card não é alcançado');
  const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  f.afirmar(sw <= iw, `rolagem horizontal depois do resize: ${sw} > ${iw}`);
});

checagem('carrossel-foco', async () => {
  const page = await f.abrir('/');
  const { topo } = await palco(page);
  await f.rolarPara(page, topo + 2);
  await page.evaluate(() => document.querySelectorAll('.projetos-trilho .projeto')[4].querySelector('a').focus());
  await page.waitForTimeout(400);
  const r = await page.evaluate(() => { const b = document.querySelectorAll('.projetos-trilho .projeto')[4].getBoundingClientRect(); return [b.left, b.right, innerWidth]; });
  f.afirmar(r[0] >= -1 && r[1] <= r[2] + 1, `5º card fora da tela com foco: ${r.map(Math.round)}`);
});

checagem('carrossel-movel', async () => {
  const page = await f.abrir('/', { aparelho: 'iPhone 13' });
  const r = await page.evaluate(() => {
    const t = document.querySelector('.projetos-janela');
    return { livre: document.getElementById('projetos').classList.contains('projetos-livre'), sw: t.scrollWidth, cw: t.clientWidth };
  });
  f.afirmar(r.livre, '#projetos sem .projetos-livre no celular');
  f.afirmar(r.sw > r.cw, 'trilho não rola na horizontal no celular');
  await page.evaluate(() => document.getElementById('projetos').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(200);
  await f.foto(page, 'projetos-movel');
});

checagem('terminal-digita', async () => {
  const page = await f.abrir('/');
  const n = await page.evaluate(() => parseInt(getComputedStyle(document.querySelector('.terminal')).getPropertyValue('--linhas'), 10));
  f.afirmar(n >= 8, `terminal com ${n} linhas`);
  f.afirmar(!(await page.evaluate(() => document.querySelector('.terminal').classList.contains('digitando'))), 'digitou antes de aparecer');
  await page.evaluate(() => document.querySelector('.terminal').scrollIntoView({ behavior: 'instant', block: 'center' }));
  await page.waitForTimeout(400);
  f.afirmar(await page.evaluate(() => document.querySelector('.terminal').classList.contains('digitando')), 'terminal não começou a digitar');
});

import { checagem, ferramentas as f } from '../nucleo.mjs';

const estados = (page) => page.evaluate(() => [...document.querySelectorAll('.hab-cab')].map((b) => b.getAttribute('aria-expanded')));
const irPara = (page) => page.evaluate(() => document.getElementById('habilidades').scrollIntoView({ behavior: 'instant' }));

checagem('sanfona-teclado', async () => {
  const page = await f.abrir('/');
  await irPara(page);
  const ini = await estados(page);
  f.afirmar(ini.length === 10, `${ini.length} cards de habilidade`);
  f.afirmar(ini[0] === 'true' && ini.slice(1).every((e) => e === 'false'), 'o primeiro deveria começar aberto: ' + ini);
  await page.focus('.hab:nth-of-type(3) .hab-cab');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(100);
  const e = await estados(page);
  f.afirmar(e[2] === 'true' && e.filter((x) => x === 'true').length === 1, 'Enter no 3º: ' + e);
  const num = await page.evaluate(() => document.querySelector('.tela-hab-num')?.textContent.trim());
  f.afirmar(num === '03', `tela mostra ${num}`);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(100);
  const e2 = await estados(page);
  f.afirmar(e2[2] === 'false', 'Enter de novo deveria fechar o 3º: ' + e2);
  await f.foto(page, 'habilidades');
});

checagem('sanfona-hover', async () => {
  const page = await f.abrir('/');
  await irPara(page);
  await page.waitForTimeout(300);
  const caixa = await page.evaluate(() => { const r = document.querySelectorAll('.hab-cab')[1].getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await page.mouse.move(caixa.x, caixa.y);
  await page.waitForTimeout(50);
  await page.mouse.move(5, 5);
  await page.waitForTimeout(250);
  let e = await estados(page);
  f.afirmar(e[0] === 'true' && e[1] === 'false', 'passagem rápida não deveria abrir: ' + e);
  await page.mouse.move(caixa.x, caixa.y);
  await page.waitForTimeout(260);
  e = await estados(page);
  f.afirmar(e[1] === 'true', 'parado 260 ms deveria abrir o 2º: ' + e);
});

checagem('sanfona-movel', async () => {
  const page = await f.abrir('/', { largura: 390, altura: 844 });
  const d = await page.evaluate(() => { const t = document.querySelector('.tela-codigo'); return t ? getComputedStyle(t).display : 'ausente'; });
  f.afirmar(d === 'none', `tela de código no celular: ${d}`);
});

checagem('encaixe-lados', async () => {
  const page = await f.abrir('/');
  const lados = await page.evaluate(() => [...document.querySelectorAll('#encaixe .de-lado')].map((e) => e.dataset.lado));
  f.afirmar(lados.join() === 'esq,dir', 'lados do encaixe: ' + lados);
});

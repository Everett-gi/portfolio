import { checagem, ferramentas as f } from '../nucleo.mjs';

const palco = (page) => page.evaluate(() => {
  const p = document.querySelector('.projetos-palco');
  const topo = p.getBoundingClientRect().top + scrollY;
  return { topo, fim: topo + p.offsetHeight - innerHeight };
});

checagem('carrossel-recarrega', async () => {
  for (const [largura, altura] of [[1440, 900], [1920, 1080]]) for (const q of [0.5, 0.8]) {
    const page = await f.abrir('/', { largura, altura });
    await page.waitForTimeout(500);
    const { topo, fim } = await palco(page);
    await page.mouse.wheel(0, topo + q * (fim - topo));
    await page.waitForTimeout(800);
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(1200);
    const y = await page.evaluate(() => scrollY);
    const p = (y - topo) / (fim - topo);
    f.afirmar(Math.abs(p - q) < 0.1, `${largura}px: recarregou em q=${q} e voltou em p=${p.toFixed(2)}`);
  }
});

// O contador aponta o card destacado, e esse card está inteiro na tela
const estado = (page) => page.evaluate(() => {
  const cards = [...document.querySelectorAll('.projetos-trilho .projeto')];
  const i = cards.findIndex((c) => c.classList.contains('atual'));
  const r = i >= 0 ? cards[i].getBoundingClientRect() : null;
  return { contador: document.querySelector('[data-atual]').textContent.trim(), i, dentro: !!r && r.left >= -1 && r.right <= innerWidth + 1 };
});

checagem('carrossel-contador', async () => {
  for (const largura of [1440, 1024]) {
    const page = await f.abrir('/', { largura, altura: 800 });
    const { topo, fim } = await palco(page);
    for (const q of [0, 0.08, 0.2, 0.3, 0.45, 0.58, 0.7, 0.9, 1]) {
      await f.rolarPara(page, topo + 2 + q * (fim - topo - 4));
      const e = await estado(page);
      f.afirmar(e.i >= 0, `${largura}px q=${q}: nenhum card destacado`);
      f.afirmar(e.contador === String(e.i + 1).padStart(2, '0'), `${largura}px q=${q}: contador ${e.contador}, destacado ${e.i + 1}`);
      f.afirmar(e.dentro, `${largura}px q=${q}: card destacado fora da tela`);
    }
    await f.rolarPara(page, topo + 2);
    await page.evaluate(() => document.querySelectorAll('.projetos-trilho .projeto')[2].querySelector('a').focus());
    await page.waitForTimeout(300);
    const e = await estado(page);
    f.afirmar(e.contador === '03' && e.i === 2 && e.dentro, `${largura}px foco no 3º: contador ${e.contador}, destacado ${e.i + 1}`);
  }
});

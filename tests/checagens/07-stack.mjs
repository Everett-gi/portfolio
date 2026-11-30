import { checagem, ferramentas as f } from '../nucleo.mjs';

checagem('tec-imagens', async () => {
  const page = await f.abrir('/');
  await page.evaluate(() => document.getElementById('stack').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(800);
  const r = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('#stack img')];
    return { n: imgs.length, ruins: imgs.filter((i) => !i.complete || i.naturalWidth === 0 || !/^img\/tech\//.test(i.getAttribute('src'))).map((i) => i.getAttribute('src')) };
  });
  f.afirmar(r.n >= 25, `${r.n} ícones em #stack`);
  f.afirmar(r.ruins.length === 0, 'ícones quebrados ou externos: ' + r.ruins.join(', '));
  await f.foto(page, 'stack');
});

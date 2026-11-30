import { checagem, ferramentas as f } from '../nucleo.mjs';

checagem('certificados-sem-travessao', async () => {
  for (const idioma of ['pt', 'en']) {
    const page = await f.abrir('/certificados', { idioma, reduzido: true });
    await page.waitForTimeout(300);
    const n = await page.evaluate(() => document.querySelectorAll('.acred').length);
    const achados = [];
    const nos = await page.evaluate(() => document.body.innerText.match(/.{0,25}[—–].{0,25}/g) || []);
    achados.push(...nos);
    for (let i = 0; i < n; i++) {
      await page.evaluate((k) => document.querySelectorAll('.acred')[k].click(), i);
      const t = await page.evaluate(() => document.getElementById('modalCred').innerText.match(/.{0,25}[—–].{0,25}/g) || []);
      achados.push(...t);
      await page.evaluate(() => document.getElementById('modalCred').close());
    }
    f.afirmar(achados.length === 0, `${idioma}: ${achados.length} travessões, ex.: ${achados.slice(0, 2).join(' | ')}`);
  }
});

checagem('manifesto-cabe', async () => {
  const telas = [[1280, 720], [1312, 700], [1366, 768], [1440, 900], [1536, 864], [1920, 1080], [360, 640], [390, 844]];
  for (const [largura, altura] of telas) {
    const page = await f.abrir('/', { largura, altura });
    const fim = await page.evaluate(() => { const m = document.querySelector('.manifesto'); return m.getBoundingClientRect().top + scrollY + m.offsetHeight - innerHeight; });
    await f.rolarPara(page, fim);
    const r = await page.evaluate(() => { const b = document.querySelector('.manifesto-texto').getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom), innerHeight]; });
    const folga = largura <= 860 ? 84 : 8; // no celular a barra de WhatsApp ocupa o rodapé
    f.afirmar(r[0] >= 60 && r[1] <= r[2] - folga, `${largura}x${altura}: manifesto de ${r[0]} a ${r[1]} numa tela de ${r[2]}`);
  }
});

checagem('ordem-secoes', async () => {
  const page = await f.abrir('/');
  const r = await page.evaluate(() => ({
    secoes: [...document.querySelectorAll('#conteudo > [id]')].map((s) => s.id),
    nav: [...document.querySelectorAll('.nav .nav-link')].map((a) => a.getAttribute('href').slice(1)),
    rodape: [...document.querySelectorAll('.rodape-colunas div:first-child a')].map((a) => a.getAttribute('href').slice(1)),
    nums: [...document.querySelectorAll('#conteudo .secao-num')].map((s) => s.textContent.trim())
  }));
  const ordem = ['inicio', 'sobre', 'projetos', 'trajetoria', 'habilidades', 'faq'];
  f.afirmar(r.nav.join() === ordem.join(), 'menu: ' + r.nav.join());
  f.afirmar(r.rodape.join() === ordem.join(), 'rodapé: ' + r.rodape.join());
  const pos = ordem.map((id) => r.secoes.indexOf(id));
  f.afirmar(pos.every((p, i) => p >= 0 && (i === 0 || p > pos[i - 1])), 'seções fora de ordem: ' + r.secoes.join());
  const esperado = ['§ 01', '§ 02', '§ 03', '§ 04', '§ 05', '§ 06', '§ 07', '§ 08', '§ 09'];
  f.afirmar([...new Set(r.nums)].join() === esperado.join(), 'numeração: ' + r.nums.join(' '));
});

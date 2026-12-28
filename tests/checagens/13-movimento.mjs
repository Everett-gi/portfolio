import { checagem, ferramentas as f } from '../nucleo.mjs';

const estado = (page) => page.evaluate(() => ({
  vivo: document.documentElement.classList.contains('vivo'),
  botao: document.getElementById('trocaMovimento')?.getClientRects().length > 0,
  texto: document.getElementById('trocaMovimento')?.innerText.trim(),
  letras: document.querySelectorAll('.nome-gigante .letra').length,
  livre: document.getElementById('projetos').classList.contains('projetos-livre'),
  preso: getComputedStyle(document.querySelector('.manifesto')).height !== 'auto' && document.querySelector('.manifesto').offsetHeight > innerHeight * 1.5,
  rodando: document.getAnimations().length
}));

// Quem tem "reduzir movimento" no sistema vê tudo parado, mas pode ligar as animações só neste site
checagem('movimento-escolha', async () => {
  const page = await f.abrir('/', { reduzido: true });
  let e = await estado(page);
  f.afirmar(e.botao && e.texto === 'Ligar animações', `botão no modo reduzido: visível=${e.botao}, "${e.texto}"`);
  f.afirmar(!e.vivo && e.livre && e.rodando === 0, `parado por padrão: ${JSON.stringify(e)}`);
  await Promise.all([page.waitForEvent('load'), page.click('#trocaMovimento')]);
  await page.waitForTimeout(400);
  e = await estado(page);
  f.afirmar(e.vivo && e.letras === 15 && !e.livre && e.preso && e.rodando > 0, `depois de ligar: ${JSON.stringify(e)}`);
  f.afirmar(e.texto === 'Parar animações', `texto depois de ligar: "${e.texto}"`);
  await page.goto(f.BASE + '/certificados');
  f.afirmar(await page.evaluate(() => document.documentElement.classList.contains('vivo') && !window.Movimento.reduzido()), 'a escolha não vale na página de certificados');
  await page.goto(f.BASE + '/?lang=en');
  f.afirmar((await estado(page)).texto === 'Stop animations', 'botão sem tradução');
  await Promise.all([page.waitForEvent('load'), page.click('#trocaMovimento')]);
  e = await estado(page);
  f.afirmar(!e.vivo && e.livre && e.rodando === 0, `depois de parar: ${JSON.stringify(e)}`);
  f.afirmar(page.erros.length === 0, page.erros.join(' | '));
});

checagem('movimento-sem-botao', async () => {
  const e = await estado(await f.abrir('/'));
  f.afirmar(!e.botao && !e.livre && e.rodando > 0, `sem preferência no sistema: ${JSON.stringify(e)}`);
});

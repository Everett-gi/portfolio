import { checagem, ferramentas as f } from '../nucleo.mjs';

// Decisão do dono do site: as animações ficam sempre ligadas, sem botão, mesmo com "reduzir movimento" no sistema
checagem('animacoes-sempre', async () => {
  for (const reduzido of [false, true]) {
    const page = await f.abrir('/', { reduzido });
    await page.waitForTimeout(300);
    const e = await page.evaluate(() => ({
      letras: document.querySelectorAll('.nome-gigante .letra').length,
      carrossel: !document.getElementById('projetos').classList.contains('projetos-livre'),
      manifesto: document.querySelector('.manifesto').offsetHeight > innerHeight * 1.5,
      rodando: document.getAnimations().length > 0,
      botao: !!document.getElementById('trocaMovimento')
    }));
    f.afirmar(e.letras === 15 && e.carrossel && e.manifesto && e.rodando && !e.botao, `reduzido=${reduzido}: ${JSON.stringify(e)}`);
  }
});

// Todo link de currículo abre um PDF que existe, nos dois idiomas
checagem('curriculos-links', async () => {
  for (const idioma of ['pt', 'en']) {
    const page = await f.abrir('/', { idioma });
    const r = await page.evaluate(async () => {
      const urls = [...new Set([...document.querySelectorAll('a[href*="curriculo/"]')].map((a) => a.href))];
      const ruins = [];
      for (const u of urls) { const x = await fetch(u); if (!x.ok || x.headers.get('content-type') !== 'application/pdf') ruins.push(u); }
      return { n: urls.length, ruins };
    });
    f.afirmar(r.n === 7 && r.ruins.length === 0, `${idioma}: ${r.n} currículos com link, quebrados: ${r.ruins.join(', ')}`);
  }
});

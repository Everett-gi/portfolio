// Provas do portfólio no navegador (Playwright + Chromium).
// Uso: node tests/verifica.mjs            roda todas
//      node tests/verifica.mjs --so=nome  roda só uma
//      node tests/verifica.mjs --fotos    também salva capturas em tests/saida/
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORTA = 8137;
const BASE = `http://127.0.0.1:${PORTA}`;
const SAIDA = path.join(RAIZ, 'tests', 'saida');
const args = process.argv.slice(2);
const SO = (args.find((a) => a.startsWith('--so=')) || '').slice(5);
export const FOTOS = args.includes('--fotos');

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.json': 'application/json' };

// Servidor estático que imita o cleanUrls da Vercel
function servidor() {
  return http.createServer((req, res) => {
    let rota = decodeURIComponent(new URL(req.url, BASE).pathname);
    if (rota.endsWith('/')) rota += 'index.html';
    let arq = path.join(RAIZ, rota);
    if (!arq.startsWith(RAIZ)) { res.writeHead(403); return res.end(); }
    if (!fs.existsSync(arq) && fs.existsSync(arq + '.html')) arq += '.html';
    if (!fs.existsSync(arq) || fs.statSync(arq).isDirectory()) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arq)] || 'application/octet-stream' });
    fs.createReadStream(arq).pipe(res);
  });
}

const checagens = [];
export function checagem(nome, fn) { checagens.push({ nome, fn }); }

let navegador;
const abertas = [];

// Abre uma página com as opções pedidas; guarda os erros de console em page.erros
async function abrir(caminho = '/', { largura = 1440, altura = 900, reduzido = false, semJs = false, idioma = 'pt', aparelho = null } = {}) {
  const opcoes = aparelho ? { ...devices[aparelho] } : { viewport: { width: largura, height: altura } };
  const ctx = await navegador.newContext({ ...opcoes, reducedMotion: reduzido ? 'reduce' : 'no-preference', javaScriptEnabled: !semJs });
  // Fontes do Google ficam de fora (a prova não depende de rede externa)
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  if (idioma === 'en') await ctx.addInitScript(() => { try { localStorage.setItem('gm_lang', 'en'); } catch (e) {} });
  const page = await ctx.newPage();
  page.erros = [];
  page.on('pageerror', (e) => page.erros.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') page.erros.push('console: ' + m.text()); });
  await page.goto(BASE + caminho, { waitUntil: 'load' });
  await page.waitForTimeout(150);
  abertas.push(ctx);
  return page;
}

// Rola até y e espera dois quadros
async function rolarPara(page, y) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.waitForTimeout(60);
}

async function foto(page, nome) {
  if (!FOTOS) return;
  fs.mkdirSync(SAIDA, { recursive: true });
  await page.screenshot({ path: path.join(SAIDA, nome + '.png') });
}

function afirmar(cond, msg) { if (!cond) throw new Error(msg); }

export const ferramentas = { abrir, rolarPara, foto, afirmar, BASE };

/* ================= checagens base ================= */

checagem('sem-erros-console', async () => {
  for (const c of ['/', '/certificados.html']) {
    const page = await abrir(c);
    const alt = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let i = 1; i <= 6; i++) await rolarPara(page, (alt * i) / 6);
    afirmar(page.erros.length === 0, `${c}: ${page.erros.join(' | ')}`);
  }
});

checagem('sem-rolagem-horizontal', async () => {
  for (const largura of [360, 768, 1280, 1920]) {
    const page = await abrir('/', { largura, altura: 800 });
    const alt = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let i = 0; i <= 10; i++) {
      await rolarPara(page, (alt * i) / 10);
      const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      afirmar(sw <= iw, `${largura}px, passo ${i}: scrollWidth ${sw} > ${iw}`);
    }
  }
});

checagem('i18n-completo', async () => {
  const page = await abrir('/');
  const faltando = await page.evaluate(() => {
    window.i18n.set('en');
    const attrs = ['data-i18n', 'data-i18n-ph', 'data-i18n-al', 'data-i18n-alt', 'data-i18n-href'];
    const falta = [];
    attrs.forEach((a) => document.querySelectorAll('[' + a + ']').forEach((el) => {
      const k = el.getAttribute(a);
      if (!window.i18n.t(k)) falta.push(k);
    }));
    return [...new Set(falta)];
  });
  afirmar(faltando.length === 0, 'chaves sem EN: ' + faltando.join(', '));
});

checagem('sem-travessao', async () => {
  for (const idioma of ['pt', 'en']) {
    const page = await abrir('/', { idioma, reduzido: true });
    await page.waitForTimeout(900);
    const achados = await page.evaluate(() => (document.body.innerText.match(/.{0,30}[—–].{0,30}/g) || []));
    afirmar(achados.length === 0, `${idioma}: ${achados.slice(0, 3).join(' | ')}`);
  }
});

checagem('sem-js', async () => {
  const page = await abrir('/', { semJs: true });
  const ruins = await page.evaluate(() => [...document.querySelectorAll('h2, .projeto, .cert, .servico, .hab')]
    .filter((el) => { const s = getComputedStyle(el); return s.opacity !== '1' || s.visibility === 'hidden'; })
    .map((el) => el.className || el.tagName));
  afirmar(ruins.length === 0, 'invisíveis sem JS: ' + ruins.slice(0, 5).join(', '));
});

/* ================= checagens das seções (importadas) ================= */
const dirChecagens = path.join(RAIZ, 'tests', 'checagens');
if (fs.existsSync(dirChecagens)) {
  for (const f of fs.readdirSync(dirChecagens).filter((n) => n.endsWith('.mjs')).sort()) {
    await import(path.join(dirChecagens, f));
  }
}

/* ================= execução ================= */
const srv = servidor();
await new Promise((r) => srv.listen(PORTA, '127.0.0.1', r));
navegador = await chromium.launch();
let falhas = 0;
for (const { nome, fn } of checagens) {
  if (SO && nome !== SO) continue;
  try {
    await fn();
    console.log('OK      ' + nome);
  } catch (e) {
    falhas++;
    console.log('FALHOU  ' + nome + ': ' + e.message.split('\n')[0]);
  }
  while (abertas.length) await abertas.pop().close();
}
await navegador.close();
srv.close();
console.log(falhas ? `\n${falhas} falha(s)` : '\ntodas OK');
process.exit(falhas ? 1 : 0);

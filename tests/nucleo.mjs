// Provas do portfólio no navegador (Playwright + Chromium).
// Núcleo das provas. Uso: node tests/verifica.mjs            roda todas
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
  await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y);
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

/* ================= execução ================= */
export async function rodar() {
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
}

/* Gera os PDFs do currículo a partir dos HTMLs desta pasta.
   Uso:  node curriculo/gerar-pdf.js
   Requer o Playwright (npm i -g playwright && npx playwright install chromium). */
const path = require('path');
const { execSync } = require('child_process');

function carregarPlaywright() {
  try { return require('playwright'); } catch (e) { /* tenta a instalação global */ }
  return require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
}

const ARQUIVOS = [
  ['curriculo.html', 'Gildean_Monteiro_Curriculo.pdf'],
  ['resume-en.html', 'Gildean_Monteiro_Resume_EN.pdf'],
  ['curriculo-redes-seguranca.html', 'Gildean_Monteiro_Curriculo_Redes_Seguranca.pdf'],
  ['curriculo-geral.html', 'Gildean_Monteiro_Curriculo_Geral.pdf'],
  ['curriculo-automacao-ia.html', 'Gildean_Monteiro_Curriculo_Automacao_IA.pdf'],
  ['curriculo-suporte.html', 'Gildean_Monteiro_Curriculo_Suporte_TI.pdf'],
  ['curriculo-dados.html', 'Gildean_Monteiro_Curriculo_Dados.pdf'],
  ['curriculo-estagio-web.html', 'Gildean_Monteiro_Curriculo_Estagio_Web.pdf'],
  ['curriculo-administrativo.html', 'Gildean_Monteiro_Curriculo_Administrativo.pdf'],
  ['curriculo-growth.html', 'Gildean_Monteiro_Curriculo_Growth_IA.pdf'],
  ['curriculo-react.html', 'Gildean_Monteiro_Curriculo_React.pdf'],
  ['curriculo-tecnico-informatica.html', 'Gildean_Monteiro_Curriculo_Tecnico_Informatica.pdf'],
  ['curriculo-processos-ti.html', 'Gildean_Monteiro_Curriculo_Processos_TI.pdf']
];

(async () => {
  const { chromium } = carregarPlaywright();
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  for (const [origem, destino] of ARQUIVOS) {
    const fonte = path.join(__dirname, origem);
    await pagina.goto('file://' + fonte, { waitUntil: 'networkidle' });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.emulateMedia({ media: 'print' });
    await pagina.pdf({ path: path.join(__dirname, destino), format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
    console.log('gerado:', destino);
  }
  await navegador.close();
})();

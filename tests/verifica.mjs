// Provas do portfólio no navegador (Playwright + Chromium).
// Uso: node tests/verifica.mjs            roda todas
//      node tests/verifica.mjs --so=nome  roda só uma
//      node tests/verifica.mjs --fotos    também salva capturas em tests/saida/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { rodar } from "./nucleo.mjs";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "checagens");
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".mjs")).sort()) {
  await import(pathToFileURL(path.join(dir, f)).href);
}
await rodar();

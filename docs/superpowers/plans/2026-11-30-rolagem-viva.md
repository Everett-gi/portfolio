# Portfólio vivo na rolagem · plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dar ao portfólio a coreografia de rolagem do site de referência (seções presas, palavras que acendem, carrossel horizontal, linhas do tempo com ponto, sanfona, ícones), mantendo conteúdo e identidade.

**Architecture:** Um motor único (`js/rolagem.js`) com um listener de rolagem passivo + `requestAnimationFrame` calcula o progresso (0→1) de cada elemento registrado e escreve `--p` nele; o CSS anima com `transform`/`opacity`. Revelações de entrada continuam no `IntersectionObserver` do `main.js`. Tudo só liga com `html.js` e sem `prefers-reduced-motion`.

**Tech Stack:** HTML, CSS e JS puros (ES5-compatível como o código atual, IIFE, sem módulos), Playwright (Chromium do ambiente) para as provas, Node 22.

**Spec:** `docs/superpowers/specs/2026-11-30-rolagem-viva-design.md`

## Global Constraints

- Sem dependências, sem build, sem CDN de script/imagem; `vercel.json` (CSP) não muda.
- Todo texto visível novo tem chave `data-i18n*` com valor em `EN` no `js/i18n.js`; sem travessão (`—`, `–`) em texto visível.
- `prefers-reduced-motion: reduce` ⇒ nada preso, nada horizontal, palavras acesas, linhas cheias.
- Sem a classe `.js` no `<html>` todo o conteúdo aparece.
- Animação contínua só com `transform`/`opacity`; nenhuma leitura de layout dentro do laço de rolagem.
- Ids e âncoras atuais mantidos (`inicio, sobre, encaixe, habilidades, projetos, hub, processo, stack, trajetoria, graduacao, certificados, faq, contato`).
- Breakpoint "celular": `(max-width: 860px), (pointer: coarse)`.
- Paleta e fontes: tokens atuais do `:root` (`--brand`, `--brand-2`, `--mint`, `--font-*`).
- Nada vai para a `main`; commits na `claude/elegant-johnson-irk7wa`.

## Review Focus

- **Troca de idioma no meio da rolagem** (no Sobre preso ou no carrossel): o manifesto é refeito, nada duplica (`.palavra` dentro de `.palavra`), as medidas são refeitas e o estado não pula. Teste em Task 3.
- **Redimensionar / girar o celular** com o carrossel no meio: largura do trilho e altura da seção recalculadas, sem rolagem horizontal da página. Teste em Task 5.
- **Navegação por âncora/teclado** (clicar "Projetos" no menu, Tab dentro do carrossel): o card focado fica visível. Teste em Task 5.
- **`certificados.html`** compartilha `styles.css`, `i18n.js`, `main.js`: código novo não pode errar quando os elementos não existem. Teste em Task 1 (sem erro de console nas duas páginas).
- **Recarregar com a página já rolada** (o navegador restaura a posição no meio de uma seção presa): o primeiro quadro já mostra o estado certo. Teste em Task 2.

---

## Estrutura de arquivos

| Arquivo | Responsabilidade |
|---|---|
| `js/rolagem.js` (novo) | motor: registro, medição, laço rAF, barra de progresso, efeitos por seção |
| `css/rolagem.css` (novo) | estilos de tudo que é novo (hero, manifesto, sanfona, carrossel, linhas do tempo, ícones, cortina) |
| `css/styles.css` | só ajustes do que já existe (remover regras do hero/seções substituídas) |
| `js/main.js` | + sanfona (Task 4) e terminal digitando (Task 5); o resto como está |
| `js/i18n.js` | + chaves EN novas, + cortina na troca (Task 8) |
| `img/tech/*.svg` (novo) | ícones das tecnologias |
| `tests/verifica.mjs` (novo) | servidor estático + checagens Playwright; `node tests/verifica.mjs [--so=nome]` |
| `.vercelignore` (novo) | `docs/` e `tests/` fora do deploy |

Ordem dos `<link>`/`<script>` em `index.html` e `certificados.html`: `styles.css`, depois `rolagem.css`; scripts `i18n.js`, `main.js`, `rolagem.js`.

---

### Task 1: Harness de provas e base

**Files:**
- Create: `tests/verifica.mjs`, `.vercelignore`, linha `tests/saida/` no `.gitignore`, `css/rolagem.css` (vazio com cabeçalho), `js/rolagem.js` (IIFE vazia)
- Modify: `index.html`, `certificados.html` (incluir os dois arquivos novos)

**Interfaces:**
- Produces: `tests/verifica.mjs` com `checagem(nome, async ({ page, url, abrir }) => { ... })` registrando checagens; `abrir(caminho, { largura, altura, reduzido, semJs, idioma })` devolve `page`; flag `--so=<nome>` roda só uma; sai com código 1 se alguma falhar e imprime `OK nome` / `FALHOU nome: motivo`.
- Servidor: `http.createServer` servindo a raiz do repo na porta 8137, com `cleanUrls` imitado (`/certificados` → `certificados.html`).

- [ ] **Step 1: Escrever as checagens base**
  - `sem-erros-console`: abre `/` e `/certificados.html`; zero `pageerror` e zero `console.error`.
  - `sem-rolagem-horizontal`: em 360, 768, 1280 e 1920 px de largura, rolando até o fim em 10 passos, `document.documentElement.scrollWidth <= innerWidth` em todos.
  - `i18n-completo`: todo valor de `data-i18n`, `data-i18n-ph`, `data-i18n-al`, `data-i18n-alt`, `data-i18n-href` do `index.html` existe no dicionário (`window.i18n.t(chave)` após `definir('en')`, ou leitura do objeto via `page.evaluate`).
  - `sem-travessao`: `document.body.innerText` (PT e EN) não contém `—` nem `–`.
  - `sem-js`: com `javaScriptEnabled: false`, todos os `h2` têm `opacity` computada 1 e estão no DOM visíveis.
- [ ] **Step 2: Rodar** `node tests/verifica.mjs` · esperado: falha só por `rolagem.css`/`rolagem.js` 404 → erro de console (arquivos ainda não incluídos/criados).
- [ ] **Step 3: Criar os arquivos vazios, incluir nas duas páginas, escrever `.vercelignore`** (`docs`, `tests`).
- [ ] **Step 4: Rodar** · esperado: todas OK (o site atual já passa). Se `sem-travessao` falhar no conteúdo atual, corrigir o texto (vírgula ou dois-pontos) nos dois idiomas.
- [ ] **Step 5: Commit** `test: harness de provas Playwright e base da rolagem`

### Task 2: Motor de rolagem + barra de progresso + títulos com máscara

**Files:** Modify `js/rolagem.js`, `css/rolagem.css`, `index.html`, `certificados.html`; Test `tests/verifica.mjs`

**Interfaces:**
- Produces (global `window.Rolagem`):
  - `Rolagem.reduzido: boolean` (media query reduce)
  - `Rolagem.movel: boolean` (breakpoint celular; atualizado no `resize`)
  - `Rolagem.registrar(el: Element, modo: 'preso' | 'vista', aoMudar?: (p: number, el) => void): void`
    - `preso`: `p = clamp((scrollY - topo) / (altura - innerHeight), 0, 1)`
    - `vista`: `p = clamp((scrollY + innerHeight - topo) / (innerHeight + altura), 0, 1)`
    - sempre escreve `el.style.setProperty('--p', p.toFixed(4))`; chama `aoMudar` só se `p` mudou > 0.0005.
  - `Rolagem.medir(): void` (refaz `topo`/`altura` de todos; chamado no `resize`, no `load`, em `i18n:changed` e via `ResizeObserver` no `body`)
- `<div class="barra-progresso" aria-hidden="true"><span></span></div>` no topo do `<body>` das duas páginas; `span` com `transform: scaleX(var(--p))`, origem à esquerda, 3 px, `--brand-2`.
- Títulos com máscara: `h2.titulo` ganha, via JS, o texto dentro de `<span class="mascara"><span>…</span></span>` **sem** quebrar o `data-i18n` (envolver o filho, não o elemento; refazer em `i18n:changed`). Quando `.visivel` (já aplicado pelo `main.js`), o `span` interno vai de `translateY(105%)` a `0`.

- [ ] **Step 1: Checagens**
  - `barra-progresso`: no topo, `--p` da barra ≈ 0; após `scrollTo(0, documentElement.scrollHeight)`, ≈ 1 (tolerância 0.02).
  - `restaura-rolagem`: abre `/`, rola até o meio de `#sobre`, recarrega; no primeiro `requestAnimationFrame` após `load`, `--p` da barra ≠ 0.
  - `reduzido-titulos`: com `reducedMotion: 'reduce'`, todo `h2.titulo .mascara > span` tem `transform` computado `none`.
- [ ] **Step 2: Rodar** `node tests/verifica.mjs --so=barra-progresso` · esperado: FAIL (barra não existe).
- [ ] **Step 3: Implementar o motor** (um só listener `scroll` passivo + `resize`, rAF com flag "agendado", medida inicial e um quadro no `load` e no `DOMContentLoaded`); barra registrada como `preso` no `document.body`; máscara dos títulos; CSS com tudo sob `html.js` e anulado em `@media (prefers-reduced-motion: reduce)`.
- [ ] **Step 4: Rodar a suíte** · esperado: todas OK.
- [ ] **Step 5: Commit** `feat: motor de rolagem, barra de progresso e títulos com máscara`

### Task 3: Hero com nome gigante + Sobre com manifesto

**Files:** Modify `index.html` (hero e início do `#sobre`), `css/rolagem.css`, `css/styles.css` (remover `.hero-grid`, `.hero-titulo`, posicionamento antigo do `.retrato` que deixar de valer), `js/rolagem.js`, `js/i18n.js`; Test `tests/verifica.mjs`

**Interfaces:**
- Consumes: `Rolagem.registrar`, `Rolagem.movel`, `Rolagem.reduzido`.
- HTML do hero: `<h1 class="nome-gigante"><span class="nome-a">Gildean</span><span class="nome-b">Monteiro</span><span class="sr-only" data-i18n="hero.papelSr">, desenvolvedor full stack</span></h1>` com o `.retrato` (mesmo markup e `data-foto`) posicionado entre as duas metades; abaixo `<p class="papel" aria-hidden="true">FULL STACK <em>·</em> DEVELOPER</p>`, a linha de stack em mono, e a frase atual como `<p class="hero-frase" data-i18n="hero.h1">` (chave `hero.h1` mantida). Bio, ações e marquee como hoje.
- Efeito: `#inicio` registrado como `vista`; `aoMudar(p)` define `--sai = clamp((p - 0.5) * 2, 0, 1)` (só a fase de saída). CSS: `.nome-a { transform: translateX(calc(var(--sai) * -18vw)); opacity: calc(1 - var(--sai)) }`, `.nome-b` espelhado, retrato `scale(1 - .25 * var(--sai)) translateY(calc(var(--sai) * -40px))`, chips com fatores de paralaxe 0.6/1/1.4.
- Inclinação: `pointermove` no `#inicio` (só se `!movel && !reduzido`) escreve `--rx`/`--ry` no `.retrato`, máximo 6°, suavizado em rAF; zera no `pointerleave`.
- Entrada: cada letra do nome em `<span class="letra" style="--i:N">` gerado por JS (`aria-hidden` nas letras, nome lido pelo `h1` via `aria-label="Gildean Monteiro"`), animação `subir` com `animation-delay: calc(var(--i) * 40ms)`.
- Manifesto: `<section id="sobre">` começa com `<div class="manifesto"><div class="manifesto-preso"><p class="rotulo-script" data-i18n="s1.label">…</p><p class="manifesto-texto" data-i18n="s1.manifesto">…</p></div></div>` e depois o conteúdo atual (os cinco blocos, ficha e métricas) intacto.
  - Altura do `.manifesto`: 250vh (desktop) / 200vh (celular); `.manifesto-preso { position: sticky; top: 0; height: 100vh }`.
  - `dividirPalavras(el: Element): number` em `rolagem.js`: idempotente (desembrulha `.palavra` existentes, `normalize()`, envolve cada palavra de cada nó de texto, preservando `<strong>`/`<em>` em volta), devolve o total; cada `.palavra` recebe `style="--i:N"`.
  - `aoMudar(p)`: `acesas = round(p * 1.15 * total)`; marca `.acesa` nas `N` primeiras (só altera as que mudaram).
  - Palavra apagada: `color: rgba(245,236,226,.32)` (≥ 3:1 sobre `--bg-2`); acesa: `--ink`; dentro de `strong`/`em` acesa: `--brand-2`.
  - Refaz em `i18n:changed` e chama `Rolagem.medir()`.
- Texto PT do manifesto (fatos do site, ~60 palavras, sem travessão), com o EN equivalente em `s1.manifesto`:
  > Eu aprendo construindo. Mantenho no ar o **Hub Atlética Dragões**, usado por mais de 80 alunos, com Java, Spring Boot e PostgreSQL. Venho de **redes e segurança**, então protejo cada rota desde o primeiro commit. Antes da TI, liderei uma operação com 700 clientes por dia. Hoje quero **somar ao seu time** e entregar coisas que as pessoas usam de verdade.

- [ ] **Step 1: Checagens**
  - `hero-nome`: `h1` tem `aria-label="Gildean Monteiro"`; após rolar 0.9 × altura do hero, `opacity` de `.nome-a` < 0.5.
  - `manifesto-acende`: no início do `#sobre`, < 20% das `.palavra` com `.acesa`; no fim do `.manifesto`, 100%.
  - `manifesto-idioma`: no meio do manifesto, trocar para EN e voltar para PT: nenhum `.palavra .palavra`, `textContent` do PT igual ao original, número de `.acesa` > 0.
  - `manifesto-reduzido`: com `reducedMotion: 'reduce'`, `.manifesto-preso` tem `position` computada `static` e todas as palavras com a cor final.
- [ ] **Step 2: Rodar** `--so=manifesto-acende` · esperado: FAIL.
- [ ] **Step 3: Implementar** hero, manifesto, chaves EN novas (`hero.papelSr`, `s1.manifesto`, e qualquer outra).
- [ ] **Step 4: Rodar a suíte** · esperado: todas OK. Capturar `tests/saida/hero-*.png` e `sobre-*.png` (1440×900 e iPhone 13, em p = 0, 0.5, 1) e olhar.
- [ ] **Step 5: Commit** `feat: hero com nome gigante e manifesto que acende na rolagem`

### Task 4: Habilidades em sanfona com tela de código + Encaixe

**Files:** Modify `index.html` (`#habilidades`, `#encaixe`), `css/rolagem.css`, `js/main.js`, `js/i18n.js`; Test `tests/verifica.mjs`

**Interfaces:**
- HTML de cada card: `<article class="hab"><i class="canto c1"></i><i class="canto c2"></i><i class="canto c3"></i><i class="canto c4"></i><h3><button class="hab-cab" aria-expanded="false" aria-controls="habN"><span class="hab-num">0N</span><span data-i18n="hNt">…</span><span class="chev" aria-hidden="true"></span></button></h3><div class="hab-corpo" id="habN"><div><p data-i18n="hNd">…</p><ul class="tags">…</ul></div></div></article>`. Chaves `hNt`/`hNd` mantidas. Primeiro com `aria-expanded="true"`.
- Corpo animado por `grid-template-rows: 0fr → 1fr` (sem medir altura).
- `main.js`: `abrirHab(card: Element): void` fecha os outros, abre este, atualiza a tela de código (`.tela-hab-num`, `.tela-hab-nome` copiam o número e o texto do `h3`). Clique/Enter/Espaço alternam; `pointerenter` (só `pointerType === 'mouse'`) agenda `abrirHab` após 120 ms, cancelado no `pointerleave`.
- Título misto: `<h2 class="titulo-misto" data-i18n="s3.mix">O que eu <em>entrego</em> para o <b>seu time</b></h2>` (o `secao-cab` com § 03 fica).
- Tela de código (`.tela-codigo`, `aria-hidden="true"`, só desktop, `position: sticky; top: 20vh`): moldura de monitor em CSS, 24 linhas `<i style="--w:NN%;--c:var(--x)">` geradas por JS com larguras e cores (coral, mint, ink, roxo) pseudo-aleatórias de semente fixa, rolando com `@keyframes` em loop (pausado com reduce); cabeçalho mostra `0N / 09` e o nome da habilidade aberta.
- Tags por card (sem tradução): 1 `Java 25, Spring Boot 4.1, JPA, Hibernate, JUnit 5` · 2 `REST, OAuth2, SMTP, S3 / R2, Web Push, Groq` · 3 `PostgreSQL, Flyway, SQL, Índices` · 4 `HTML, CSS, JavaScript, React 18, Vite, PWA` · 5 `Linux, SSH, Caddy, Docker, GitHub Actions, Oracle Cloud` · 6 `JWT, BCrypt, CSP, OWASP Top 10, LGPD` · 7 `JUnit 5, Mockito, CI` · 8 `LLM, Groq, RAG, Cache` · 9 tags traduzíveis `data-i18n="h9tag1..3"`: `Comunicação, Liderança, Atendimento`.
- Encaixe: os dois `.cartao.encaixe` recebem `.de-lado` com `data-lado="esq|dir"`; ao `.visivel`, saem de `translateX(∓40px)` e opacidade 0; `li` com atraso escalonado `--i`.

- [ ] **Step 1: Checagens**
  - `sanfona-teclado`: foco no 3º `.hab-cab` + `Enter` ⇒ 3º `aria-expanded="true"`, os outros `"false"`; `.tela-hab-num` = `03`.
  - `sanfona-hover`: mouse sobre o 2º card por 50 ms e sai ⇒ continua o 1º aberto; por 200 ms ⇒ 2º aberto.
  - `sanfona-movel`: em 390 px, `.tela-codigo` tem `display` computado `none`.
- [ ] **Step 2: Rodar** `--so=sanfona-teclado` · esperado: FAIL.
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: Rodar a suíte** · esperado: todas OK; capturas da seção em desktop e celular.
- [ ] **Step 5: Commit** `feat: habilidades em sanfona com tela de código e encaixe animado`

### Task 5: Projetos em carrossel horizontal + terminal digitando

**Files:** Modify `index.html` (`#projetos`), `css/rolagem.css`, `js/rolagem.js`, `js/main.js`, `js/i18n.js`; Test `tests/verifica.mjs`

**Interfaces:**
- HTML: `#projetos` > `.projetos-preso` (sticky, 100vh) > cabeçalho (`secao-cab`, título `s4.title`, `<p class="projetos-contagem"><b data-atual>01</b> / <span data-total>06</span></p>`, `<span class="projetos-barra"><span></span></span>`) + `<ul class="projetos-trilho">` com os 6 `article.projeto` atuais dentro de `<li>`. O `#hub` (destaque) sai do sticky e fica logo depois, ainda dentro de `#projetos`.
- Desktop: `rolagem.js` mede `deslocamento = trilho.scrollWidth - preso.clientWidth + padding`; altura do wrapper `.projetos-palco` = `deslocamento + innerHeight` px; registrado `preso`; CSS `transform: translateX(calc(var(--p) * -1 * var(--desloc)))` com `--desloc` em px escrito no `medir()`. `aoMudar(p)`: atual = `min(6, floor(p * 6) + 1)` com dois dígitos; barra `scaleX(p)`.
- Celular ou reduzido: classe `.projetos-livre` no `#projetos` (sem sticky, palco com altura automática, trilho `overflow-x: auto; scroll-snap-type: x mandatory`, cards `scroll-snap-align: start`); contador acompanha `scroll` do trilho.
- Foco: `focusin` num card (desktop) rola a janela até `palco.top + (indice / 5) * deslocamento`.
- Terminal: `main.js` ao `.terminal` ficar visível (IntersectionObserver, uma vez) adiciona `.digitando`; cada linha do `pre` vira `<span class="linha" style="--i:N">` por JS, aparecendo com `animation-delay: calc(var(--i) * 140ms)`; com reduce, tudo aparece de uma vez.

- [ ] **Step 1: Checagens**
  - `carrossel-avanca`: em 1440×900, no início da seção `[data-atual]` = `01`; no fim, `06`, e o último card com `getBoundingClientRect().right <= innerWidth`.
  - `carrossel-resize`: no meio do carrossel, mudar viewport para 1024×768 ⇒ continua sem rolagem horizontal e o último card ainda é alcançável no fim.
  - `carrossel-foco`: Tab até o link do 5º card ⇒ o card está dentro da viewport.
  - `carrossel-movel`: em iPhone 13, `#projetos` tem `.projetos-livre` e o trilho rola na horizontal (`scrollWidth > clientWidth`).
- [ ] **Step 2: Rodar** `--so=carrossel-avanca` · esperado: FAIL.
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: Rodar a suíte** · esperado: todas OK; capturas em p = 0, 0.5, 1.
- [ ] **Step 5: Commit** `feat: projetos em carrossel horizontal guiado pela rolagem`

### Task 6: Processo e Trajetória com linhas que se preenchem

**Files:** Modify `index.html` (`#processo`, `#trajetoria`), `css/rolagem.css`, `js/rolagem.js`; Test `tests/verifica.mjs`

**Interfaces:**
- Trajetória: as duas listas `.linha-tempo` viram `.tempo` em largura total, uma abaixo da outra, cada uma com `<span class="tempo-linha" aria-hidden="true"><span class="tempo-ponto"></span></span>`; cada `li` em grade `cargo+empresa | período | descrição` (desktop) e empilhado no celular. Textos e chaves (`e1t…`, `f1t…`) iguais.
- Cada `.tempo` registrado `vista` com faixa útil: `q = clamp((p - 0.2) / 0.6, 0, 1)`; CSS: preenchimento `scaleY(var(--q))`, ponto `translateY(calc(var(--q) * var(--alt)))` com `--alt` = altura da lista em px (no `medir()`); `li.ativo` quando o topo do `li` (offset em cache) ≤ `q * altura`.
- Processo: `ol.processo` ganha `<span class="processo-linha" aria-hidden="true"></span>` (horizontal no desktop, vertical no celular), mesma fórmula `q`; `li.aceso` quando `q ≥ indice / 4`.
- Reduzido: `--q: 1` fixo, todos `ativo`/`aceso`.

- [ ] **Step 1: Checagens**
  - `tempo-ponto`: com a 1ª `.tempo` acima do meio da tela, ≥ 1 `li.ativo`; rolada além do fim, todos `ativo`.
  - `processo-acende`: idem para `li.aceso`.
  - `tempo-reduzido`: com reduce, todos `ativo` sem rolar.
- [ ] **Step 2: Rodar** `--so=tempo-ponto` · esperado: FAIL.
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: Rodar a suíte** · esperado: todas OK; capturas.
- [ ] **Step 5: Commit** `feat: linhas do tempo e processo que se preenchem com a rolagem`

### Task 7: Stack com ícones em círculos

**Files:** Create `img/tech/*.svg`; Modify `index.html` (`#stack`), `css/rolagem.css`, `README.md` (crédito Devicon MIT); Test `tests/verifica.mjs`

**Interfaces:**
- Obter SVGs do pacote npm `devicon` (`npm pack devicon@2.16.0` num diretório de rascunho, extrair, copiar só os usados para `img/tech/<nome>.svg`, minificados). Nomes: `java, spring, postgresql, javascript, html5, css3, react, vite, linux, ubuntu, docker, oracle, amazonwebservices, githubactions, git, github, python, junit` (o que não existir no pacote vira SVG próprio).
- SVG próprio (traço simples, `currentColor`, 32×32) para: `tcpip, dns, tls, proxy, ssh, flyway, jwt, lgpd, owasp, llm, pwa, mockito, neon, caddy` (os que não houver no Devicon).
- HTML: cada `.stack-col` vira `<div class="tec-grupo"><h3>…</h3><ul class="tec-grade"><li><span class="tec-circulo"><img src="img/tech/java.svg" alt="" width="28" height="28"></span><span class="tec-nome">Java 25</span></li>…</ul></div>`. Nomes e chaves traduzíveis atuais mantidos.
- CSS: `.tec-circulo img { filter: grayscale(1) brightness(1.6); opacity: .7 }`; `li:hover`, `li:focus-within` ⇒ `filter: none; opacity: 1`, círculo com borda `--brand-2` e `scale(1.06)`; entrada em cascata (`--i` por item, só ao `.visivel` do grupo).

- [ ] **Step 1: Checagens**
  - `tec-imagens`: toda `img` em `#stack` carrega (`naturalWidth > 0`) e o `src` é local (começa com `/img/tech/` ou `img/tech/`).
  - (as checagens globais de CSP e console já cobrem o resto)
- [ ] **Step 2: Rodar** `--so=tec-imagens` · esperado: FAIL.
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: Rodar a suíte** · esperado: todas OK; captura da seção.
- [ ] **Step 5: Commit** `feat: stack com ícones de tecnologia em círculos`

### Task 8: Acabamento: faixa, certificados, FAQ, contato, cortina de idioma

**Files:** Modify `index.html`, `css/rolagem.css`, `js/main.js`, `js/i18n.js`, `README.md`; Test `tests/verifica.mjs`

**Interfaces:**
- Faixa de instituições: loop igual ao marquee, sentido oposto (`animation-direction: reverse`), itens duplicados por JS com `aria-hidden` (mesma função do marquee, generalizada para `[data-loop]`).
- Certificados: `.cert` com `--i` e entrada em cascata; inclinação no hover (`rotateX/rotateY` até 4°, só ponteiro fino).
- FAQ: `details` com `::details-content` animado onde houver suporte; fallback: o `p` entra com `fadeUp`.
- Contato: `<p class="contato-gigante" aria-hidden="true" data-i18n="ct.big">Vamos conversar</p>` acima do cartão, com `font-size: clamp(56px, 14vw, 220px)`, revelado por máscara; registrado `vista`, desliza `translateX` levemente com `--p`.
- Cortina: `i18n.js` `definir(lang)` passa a: se `!reduzido`, adicionar `.cortina-sobe` num `<div class="cortina" aria-hidden="true"><span></span></div>` (criado por JS), mostrar a sigla nova, trocar os textos aos 350 ms, sair aos 700 ms; com reduce, troca direto. O evento `i18n:changed` continua disparando uma vez por troca.
- README: seção Design reescrita (inspiração na coreografia do portfólio do JhotaDev, código próprio; Devicon MIT), estrutura de pastas e "tarefas comuns" atualizadas (onde mudar o manifesto, tags das habilidades, ícones, ordem do carrossel).

- [ ] **Step 1: Checagens**
  - `cortina-uma-vez`: contar `i18n:changed` ao clicar EN ⇒ exatamente 1; após 900 ms `document.documentElement.lang === 'en'` e `.cortina` sem `.cortina-sobe`.
  - `faixa-loop`: `.faixa-lista` tem o dobro de `li`, metade com `aria-hidden="true"`.
  - `certificados-pagina`: `/certificados` abre, o filtro e a busca funcionam como antes (digitar "java" reduz a contagem), troca de idioma funciona.
- [ ] **Step 2: Rodar** `--so=cortina-uma-vez` · esperado: FAIL.
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: Rodar a suíte** · esperado: todas OK.
- [ ] **Step 5: Commit** `feat: cortina de idioma, faixa em loop e acabamento das seções`

### Task 9: Revisão final e entrega

- [ ] **Step 1:** Rodar a suíte inteira e capturar a página toda (desktop e celular, PT e EN) em `tests/saida/` (fora do git).
- [ ] **Step 2:** Revisão de acessibilidade (skill `design:accessibility-review`) e de animações (skill de revisão de animação disponível); corrigir o que for de verdade.
- [ ] **Step 3:** Medir: Lighthouse (Chromium em `/opt/pw-browsers/chromium`) em celular, desempenho ≥ 85 e acessibilidade ≥ 95; registrar os números.
- [ ] **Step 4:** `git status` limpo de `tests/saida`; commit final; `git push -u origin claude/elegant-johnson-irk7wa`; conferir a prévia da Vercel da branch (se existir) e repassar o link.

# Portfólio "vivo na rolagem" · design

Data: 30/11/2026 · Repositório: `Everett-gi/portfolio` · Branch: `claude/elegant-johnson-irk7wa`

## 1. Intenção

Gil viu o portfólio do JhotaDev (github.com/JhotaDev/portfolio) e quer o dele "vivo da mesma maneira":
o que o atraiu foram **as animações guiadas pela rolagem**, que deixam o site dinâmico e agradável
de ver. Não é o boneco 3D. O site tem que continuar sendo o dele: o conteúdo, a identidade visual
(escuro quente, coral, Geist + Instrument Serif itálico + JetBrains Mono) e o propósito
(convencer recrutador a chamar para estágio ou vaga júnior).

Caminho escolhido por Gil: **A. refazer a coreografia de rolagem do site de referência com o conteúdo
e a identidade dele, em JS puro, sem 3D.**

## 2. Objetivos, não objetivos e antiobjetivos

**Objetivos**
- Hero com o nome gigante dividido e elementos que reagem à rolagem.
- Seções presas (sticky) com progresso: texto que acende palavra por palavra, carrossel horizontal
  de projetos, linhas do tempo que se preenchem com um ponto que anda.
- Cards de habilidades em sanfona com cantos marcados; ícones de tecnologia em círculos que ganham cor.
- Títulos com revelação por máscara, contadores, cortina na troca de idioma, barra de progresso de leitura.
- Todo o conteúdo atual preservado (PT e EN), inclusive certificados, currículos, FAQ e formulário → WhatsApp.

**Não objetivos**
- Avatar 3D, three.js, modelo GLB, a cena das "cordas" LinkedIn × TikTok.
- Tema claro (o site continua só escuro; pode virar outra fatia).
- Terceiro idioma (espanhol).
- Redesenhar a página `certificados.html` (só não pode quebrar).

**Antiobjetivos (seria fracasso mesmo funcionando)**
- Copiar código, textos ou recursos do repositório de referência (ele não tem licença). Só a ideia
  da coreografia é reaproveitada; o código é escrito do zero.
- Site pesado ou travando: rolagem com engasgo no celular, layout pulando, rolagem horizontal da página.
- Conteúdo escondido atrás de animação: quem usa leitor de tela, teclado ou "reduzir movimento"
  tem que ler tudo, sem esperar nada acender.
- Afrouxar a CSP ou depender de CDN para script ou imagem.
- Recrutador perder o caminho rápido: currículo, WhatsApp e projetos a um clique, como hoje.

## 3. Restrições

- HTML, CSS e JS puros, sem build e sem dependências (como hoje). Deploy estático na Vercel.
- CSP atual fica igual: `script-src 'self'`, `img-src 'self' data:`. Ícones de tecnologia ficam
  hospedados no próprio repositório (SVGs do Devicon, licença MIT, com o crédito no README).
- i18n atual (`data-i18n*`, dicionário EN em `js/i18n.js`, evento `i18n:changed`) continua sendo o
  mecanismo; todo texto novo ganha chave EN.
- Textos visíveis sem travessão (o site já usa `·`, vírgula e dois-pontos).
- `prefers-reduced-motion: reduce` desliga tudo que é guiado por rolagem e mostra o conteúdo final.
- Sem JS: o conteúdo inteiro aparece (as animações só ligam com a classe `.js` no `<html>`).

## 4. Abordagens consideradas

| | Abordagem | Troca | Decisão |
|---|---|---|---|
| A | Coreografia de rolagem própria em JS puro, identidade atual | Mais trabalho de layout; nada de peso extra | **Escolhida por Gil** |
| B | A + avatar 3D que segue o cursor | Mais parecido; +4,6 MB, CSP mais frouxa, lento no celular | Descartada |
| C | Só animar o layout atual | Rápido; pouco parecido, falta o "preso + horizontal" que dá a vida | Descartada |

Dentro de A, decisões de técnica (chamadas minhas):
- **Motor de rolagem em JS** (um único listener passivo + `requestAnimationFrame`, medidas em cache
  refeitas no `resize`), escrevendo o progresso em variáveis CSS (`--p`) e o CSS fazendo o resto com
  `transform`/`opacity`. Motivo: CSS scroll-driven animations ainda não são confiáveis em todos os
  navegadores-alvo (Firefox).
- `IntersectionObserver` para revelações de entrada (já é o que o site usa).

## 5. O que muda, seção por seção

Ordem final da página (as âncoras e ids atuais se mantêm):

1. **Barra de progresso** fina no topo da página (coral), acompanhando a rolagem.
2. **Navegação**: a pílula flutuante atual continua (seção ativa, EN/PT, "Falar comigo").
   A troca de idioma ganha uma **cortina**: um painel sobe cobrindo a tela com "PT"/"EN", troca os
   textos e sai por cima (~700 ms; instantâneo com reduzir movimento).
3. **Hero** (`#inicio`)
   - Linha do topo: selo "Disponível" + localização (mantidos).
   - Nome gigante em duas metades: **"Gildean"** à esquerda e **"Monteiro"** à direita, com o
     **retrato** (monograma `gm` ou foto opcional, mecanismo `data-foto` mantido) no centro entre elas.
     Abaixo, o papel em caixa alta ("FULL STACK · DEVELOPER") e a linha de stack em mono.
   - O `h1` atual (frase "Desenvolvedor Full Stack que constrói, *protege*…") vira o subtítulo
     ao lado da bio, mantendo o SEO: o `h1` passa a ser o nome + papel, e a frase fica como `<p>`
     de destaque.
   - Ao rolar: as duas metades do nome se afastam para os lados e esmaecem, o retrato encolhe e sobe
     levemente; os chips do retrato flutuam em velocidades diferentes (paralaxe).
   - No desktop, o retrato inclina de leve seguindo o cursor (no máximo 6°).
   - Entrada: as letras do nome sobem da máscara com atraso escalonado.
   - Bio, botões (currículo, ver projetos) e marquee de tecnologias continuam logo abaixo.
4. **Faixa de instituições**: mantida, agora rolando em loop como o marquee (sentido oposto).
5. **§ 01 Sobre** (`#sobre`)
   - Bloco preso: um **manifesto** curto (~60 palavras, texto novo em PT e EN, montado com fatos que
     já estão no site) que acende palavra por palavra conforme a rolagem. Palavras-chave em coral.
     Altura da seção ≈ 250 vh no desktop, 200 vh no celular.
   - Depois do bloco preso: os três parágrafos atuais + a ficha rápida + as métricas com contador,
     entrando com revelação escalonada.
6. **§ 02 Encaixe**: os dois cartões entram deslizando um de cada lado; itens da lista em sequência.
7. **§ 03 Habilidades** (`#habilidades`)
   - Título misto grande (palavras em peso forte, itálico serif e coral), no espírito do "O que eu faço".
   - Duas colunas no desktop: à esquerda, presa, uma **"tela de código"** feita em CSS (linhas
     coloridas rolando, sem 3D) com o número e o nome da habilidade aberta; à direita, os **9 cards em
     sanfona** com cantos marcados (os quatro cantos em L) e borda tracejada.
   - Abre ao passar o mouse (desktop) ou no clique/toque/teclado (`<button aria-expanded>`).
     Um aberto por vez. O primeiro começa aberto.
   - Cada card ganha uma lista de tags de tecnologia (nomes técnicos, sem tradução).
8. **§ 04 Projetos** (`#projetos`)
   - Seção presa com **carrossel horizontal movido pela rolagem vertical** (desktop): os 6 cards
     atuais passam da direita para a esquerda; cabeçalho com "Projetos reais, *não só exercícios*",
     contador "01 / 06" e barra de progresso.
   - Celular (≤ 860 px ou toque): sem prender; trilho com deslize lateral nativo e `scroll-snap`.
   - Depois do carrossel, o **destaque do Hub** continua; o terminal "digita" as linhas uma a uma
     quando entra na tela (uma vez).
9. **§ 05 Processo**: os 5 passos com uma linha que se preenche pela rolagem; cada passo acende
   quando a linha chega nele.
10. **§ 06 Stack** (`#stack`): os 6 grupos viram grupos de **ícones em círculos**, cinza por padrão
    e coloridos ao passar o mouse/focar, com o nome embaixo. Itens sem ícone oficial (ex.: "TCP/IP",
    "Proxy reverso", "LGPD", "OWASP Top 10") ganham um ícone simples desenhado em SVG próprio.
    Entrada em cascata.
11. **§ 07 Trajetória** (`#trajetoria`)
    - **Linha do tempo de experiência** em largura total (cargo + empresa | período | descrição),
      com a linha vertical que se preenche e um ponto coral que desce junto com a rolagem; o item
      que o ponto alcança fica "ativo".
    - **Linha do tempo de formação** logo abaixo, mesmo comportamento.
    - Card da graduação e nota dos currículos: mantidos, com revelação.
12. **§ 08 Certificados**: os 4 cards entram em cascata e inclinam de leve ao passar o mouse.
13. **§ 09 FAQ**: a abertura dos `<details>` passa a ter altura animada.
14. **Contato**: título enorme "Vamos conversar" que se revela ao entrar; formulário e canais mantidos.
15. **Rodapé**: mantido.

Elementos que somem: os "orbes" e o brilho do hero atual podem ficar como fundo, se não brigarem com
o nome gigante (decisão do builder ao ver o resultado).

## 6. Comportamento transversal

- **Reduzir movimento**: nada preso, nada horizontal, palavras todas acesas, linhas cheias, cards
  todos visíveis; a sanfona continua funcionando (sem animação de altura).
- **Celular**: tudo funciona por rolagem vertical; o carrossel vira deslize; a tela de código das
  habilidades some (os cards ocupam a largura toda); a inclinação pelo cursor desliga.
- **Acessibilidade**: o texto do manifesto existe inteiro no DOM (as palavras são `<span>` dentro do
  mesmo parágrafo; o "apagado" é só cor com contraste mínimo de 3:1, nunca invisível); o carrossel é
  uma lista navegável por Tab (o foco num card rola até ele); `aria-expanded` na sanfona; foco visível
  em tudo.
- **i18n**: ao trocar o idioma, o manifesto é refeito palavra por palavra e as medidas são recalculadas.
- **Desempenho**: só `transform` e `opacity` nas animações contínuas; nenhum layout lido dentro do
  laço de rolagem (medidas em cache); imagens dos certificados continuam `loading="lazy"`.

## 7. Arquivos

- `index.html`: estrutura nova das seções (ids atuais mantidos).
- `css/styles.css`: tokens atuais mantidos; estilos novos por seção. Se passar de ~60 KB, separar as
  partes novas em `css/rolagem.css`.
- `js/rolagem.js` (novo): motor de rolagem (progresso de seções presas, palavras, carrossel, linhas
  do tempo, paralaxe do hero, barra de progresso, inclinação do retrato).
- `js/main.js`: mantém o que já faz (contadores, nav ativa, marquee, foto, FAQ, formulário) + sanfona.
- `js/i18n.js`: chaves EN novas + cortina na troca.
- `img/tech/*.svg` (novo): ícones de tecnologia hospedados localmente.
- `README.md`: seção de design atualizada (créditos de inspiração ao layout do JhotaDev e ao Devicon),
  tabela de "tarefas comuns" atualizada.
- `.vercelignore`: não publicar `docs/`.

## 8. Como provar

- Playwright (Chromium já instalado), servindo a pasta localmente:
  - capturas em desktop (1440×900) e celular (iPhone 13) em vários pontos da rolagem de cada seção;
  - sem rolagem horizontal da página (`scrollWidth === clientWidth`) em 360, 768, 1280 e 1920 px;
  - nenhum erro no console;
  - troca PT ↔ EN: todos os `data-i18n` com chave EN existente (nenhuma chave faltando);
  - com `reducedMotion: 'reduce'`: nada preso e todo o texto do manifesto em cor final;
  - sem JS: o conteúdo inteiro aparece.
- `certificados.html` abre e funciona como antes.
- Revisão de acessibilidade e de design antes de entregar.

## 9. Chamadas feitas por mim (Claude) na revisão

- **Publicação:** o trabalho fica na branch `claude/elegant-johnson-irk7wa`. A Vercel publica a `main` em
  produção, então nada vai para a `main` sem o OK do Gil. Cada seção é feita de forma a funcionar sozinha.
- **Sobre:** abaixo do manifesto ficam os cinco blocos atuais (frase de abertura, três parágrafos e a
  frase final), não só três.
- **Sanfona com hover:** para o card de baixo não "pular" para debaixo do cursor e abrir em cascata,
  o hover só abre depois de ~120 ms parado em cima, e a lista tem altura estável durante a troca.
- **certificados.html** usa o mesmo `styles.css`, `i18n.js` e `main.js`: o código novo só age se os
  elementos existirem na página, e a prova cobre essa página também (inclusive a cortina de idioma).

## 10. Deixado para o builder

- Durações e curvas exatas das animações, alturas exatas das seções presas.
- Texto exato do manifesto (dentro do que já é fato no site) e das chaves EN novas.
- Lista de tags por card de habilidade e a escolha dos ícones de cada tecnologia.
- Se os orbes do hero ficam.

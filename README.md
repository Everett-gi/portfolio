# Portfólio · Gildean Monteiro

Portfólio pessoal de Gildean Monteiro do Nascimento, em busca de estágio ou vaga júnior em desenvolvimento (Java, Spring Boot, PostgreSQL), redes, cloud e cibersegurança.

**Stack:** HTML, CSS e JavaScript puros. Sem dependências e sem build. Deploy estático na Vercel com cabeçalhos de segurança (CSP, HSTS, X-Frame-Options).

**Design:** fundo escuro quente, coral de destaque, títulos em Geist com uma palavra em Instrument Serif itálico e rótulos em JetBrains Mono, com seções numeradas (§ 01, § 02…). Botões chapados com texto escuro sobre o coral (contraste acima de 7:1), nenhum texto abaixo de 12 px e uma sombra só, sem brilhos. Inspirado no layout de thainanprado.com.br; todo o conteúdo é meu.

**Rolagem viva:** o site reage à rolagem: o nome gigante se abre no topo, o manifesto do Sobre acende palavra por palavra, as habilidades viram sanfona com uma tela de código, os projetos passam num carrossel horizontal, as linhas do tempo se preenchem com um ponto que desce e a troca de idioma passa por uma cortina. A coreografia foi inspirada no portfólio do [JhotaDev](https://github.com/JhotaDev/portfolio); o código é próprio, sem bibliotecas. Quem usa "reduzir movimento" no sistema (no Windows, "Efeitos de animação" desligado) vê tudo pronto, sem nada preso na tela, e ganha no topo o botão **Ligar animações**, que vale só para este site e fica salvo. Sem JavaScript o conteúdo inteiro continua aparecendo.

**Fontes:** Geist, Instrument Serif e JetBrains Mono (SIL Open Font License, em `fonts/OFL.txt`), hospedadas no próprio site: nenhuma página pede nada a outro servidor.

**Imagem do Fisionation:** tela real do app. Os modelos 3D são de Anatomed, Z-Anatomy e BodyParts3D, sob CC BY-SA, e o crédito aparece ao lado da imagem.

**Ícones de tecnologia:** [Devicon](https://github.com/devicons/devicon) (licença MIT), hospedados em `img/tech/`; os que não existem lá foram desenhados à mão no mesmo diretório.

## Estrutura

```
portfolio/
├── index.html               # página principal: hero, § 01 Sobre, § 02 Encaixe, § 03 Projetos, § 04 Processo, § 05 Trajetória, § 06 Certificados, § 07 Habilidades, § 08 Stack, § 09 FAQ, contato
├── certificados.html        # arquivo completo de certificados, com filtro, busca e modal
├── css/styles.css           # identidade visual (tokens em :root, no topo)
├── css/fontes.css           # fontes do site; css/fontes-cv.css tem os pesos fixos usados nos PDFs
├── css/rolagem.css          # tudo que é animado pela rolagem (hero, manifesto, sanfona, carrossel, linhas do tempo, ícones, cortina)
├── js/
│   ├── i18n.js              # português (no HTML) + dicionário em inglês
│   ├── movimento.js         # decide se o site anima: preferência do sistema + botão do topo (carregado no <head>)
│   ├── main.js              # revelações, números, menu ativo, foto opcional, sanfona, terminal, formulário → WhatsApp
│   ├── rolagem.js           # motor de rolagem: progresso de cada bloco (--p), hero, manifesto, carrossel, linhas do tempo
│   └── certificados.js      # dados dos certificados + filtros + busca + modal
├── fonts/                   # arquivos .woff2 e a licença
├── img/
│   ├── fisionation-*.webp   # tela do Fisionation (desktop e recorte de celular)
│   ├── og-image.png         # imagem de pré-visualização (LinkedIn, WhatsApp)
│   ├── tech/                # ícones das tecnologias (SVG)
│   └── certificados/        # imagens dos certificados
├── curriculo/
│   ├── curriculo.html       # fonte do currículo em português
│   ├── resume-en.html       # fonte do currículo em inglês
│   ├── gerar-pdf.js         # gera os sete PDFs a partir dos HTMLs
│   ├── curriculo-*.html     # versões por área: redes e segurança, geral, automação e IA, suporte, dados
│   ├── Gildean_Monteiro_Curriculo.pdf
│   └── Gildean_Monteiro_Resume_EN.pdf
├── tests/                   # provas no navegador (Playwright): node tests/verifica.mjs
├── docs/                    # design e plano da rolagem viva (fora do deploy)
├── PRODUCT.md               # público, objetivo e fatos do portfólio, base para novas mudanças (fora do deploy)
└── vercel.json              # cleanUrls + cabeçalhos de segurança
```

## Idiomas (PT · EN)

O site abre em português. O botão **EN** da navegação troca para inglês sem recarregar, a escolha fica salva e `?lang=en` abre direto em inglês (bom para mandar a recrutadores de fora).

O texto em português é o que está escrito no HTML. Cada elemento traduzível tem uma chave:

| Atributo          | Efeito                         |
| ----------------- | ------------------------------ |
| `data-i18n`       | troca o conteúdo               |
| `data-i18n-ph`    | troca o `placeholder`          |
| `data-i18n-al`    | troca o `aria-label`           |
| `data-i18n-href`  | troca o link (ex.: currículo)  |
| `data-i18n-title` | troca o `<title>` da aba       |
| `data-i18n-desc`  | troca a meta description       |

Para mudar um texto: edite o português no HTML e a mesma chave no bloco `EN` de `js/i18n.js`.

## Tarefas comuns

| O que mudar                 | Onde |
| --------------------------- | ---- |
| **Colocar sua foto**        | salve em `img/perfil.jpg` (3:4, ~800×1066) e preencha `data-foto="img/perfil.jpg"` no `<div class="retrato">` do `index.html`. Sem foto, o nome ocupa o topo sozinho. |
| Cores                       | `css/styles.css` → bloco `:root` |
| Números da seção Sobre      | `index.html` → atributos `data-contar` |
| Projetos                    | `index.html` → § 03, cada `<li>` do `.projetos-trilho` é um card do carrossel (a ordem do HTML é a ordem na tela; o contador se ajusta sozinho) |
| Manifesto do Sobre          | `index.html` → `.manifesto-texto` (PT) e `s1.manifesto` em `js/i18n.js` (EN); `<strong>` fica em coral |
| Habilidades (sanfona)       | `index.html` → § 07, `<article class="hab">` com título, descrição e `<ul class="tags">` |
| Ícones da stack             | `img/tech/<nome>.svg` + o `<img>` no § 08 do `index.html` |
| Certificados                | `js/certificados.js` → array `CREDENCIAIS` (a imagem vai em `img/certificados/`) |
| Perguntas do FAQ            | `index.html` → § 09, blocos `<details>` |
| Número do WhatsApp          | `js/main.js` → constante `WHATSAPP`, os links `wa.me` do `index.html` e `s1.whatsHref` em `js/i18n.js` (hoje: WhatsApp (24) 98131-2273, ligações (11) 98295-3630) |

## Provas

```bash
node tests/verifica.mjs              # todas as checagens
node tests/verifica.mjs --so=nome    # uma só
node tests/verifica.mjs --fotos      # também salva capturas em tests/saida/
```

As checagens ficam em `tests/checagens/` (rolagem horizontal, erros de console, i18n completo, sem travessão, sem JS, modo reduzido, carrossel, sanfona, linhas do tempo, cortina, página de certificados).

## Currículo em PDF

O currículo é escrito em HTML (coluna única, texto real: é o formato que os sistemas de triagem leem melhor) e convertido em PDF pelo Chromium:

```bash
npm i -g playwright && npx playwright install chromium
node curriculo/gerar-pdf.js
```

Depois de editar `curriculo.html` ou `resume-en.html`, rode o comando e faça o commit dos PDFs junto.

## Deploy

Push na `main` → a Vercel publica sozinha (Framework Preset: **Other**, sem configuração extra).

Para conferir os cabeçalhos de segurança depois do deploy:

```bash
curl -I https://portfolio-ten-livid-56.vercel.app | grep -iE "content-security|x-frame|strict-transport|x-content"
```

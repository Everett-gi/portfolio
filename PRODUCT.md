# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Leitor principal: recrutador ou RH em triagem.** Chega por um link (LinkedIn, currículo, WhatsApp), decide em poucos minutos se vale chamar e precisa achar rápido: que vaga a pessoa procura, formação, disponibilidade, currículo em PDF e um jeito de falar.

**Leitor seguinte: gestor técnico ou dev do time.** Entra depois da triagem para conferir se o que está escrito é verdade: projetos no ar, código, testes, arquitetura e segurança.

Quando os dois disputam espaço, o recrutador vem primeiro. Clientes de freelance não são público do site.

## Product Purpose

Portfólio pessoal de Gildean Monteiro do Nascimento, na reta final do Tecnólogo em TIC da FAETERJ Petrópolis. Existe para conseguir um estágio ou vaga júnior em TI.

Sucesso é o recrutador entrar em contato (WhatsApp, e-mail, telefone ou LinkedIn) ou baixar o currículo e chamar para entrevista.

**Frentes de vaga, com o mesmo peso:**

- Desenvolvimento: back-end Java ou full stack.
- Redes, infraestrutura, cloud e segurança da informação.

Nenhuma das duas é a principal com a outra de apoio.

## Positioning

Constrói, protege e mantém sistemas reais no ar. O Hub Atlética Dragões é um sistema próprio em produção, usado por alunos reais, em que a mesma pessoa modela o banco, escreve o back-end, monta a interface, administra o servidor Linux, cuida da segurança e faz o deploy. Isso sustenta as duas frentes de vaga com a mesma prova.

Apoiam essa posição a graduação centrada em redes, sistemas e segurança, e mais de 6 anos de atendimento e liderança antes da TI.

## Operating Context

- Site estático publicado na Vercel a cada push na `main`. Repositório público.
- Duas páginas: `index.html` (página única com seções § 01 a § 09 e contato) e `certificados.html` (arquivo com filtro, busca e modal).
- Treze currículos em PDF, gerados de HTML por `curriculo/gerar-pdf.js`: desenvolvimento (PT), inglês, redes e segurança, geral (atendimento e administrativo), automação e IA, suporte técnico, dados, estágio web, administrativo, growth com IA, React, técnico de informática (hardware e impressoras) e processos de TI (documentação e controle). O site tem link para todos, menos o geral, o administrativo, o de growth, o de React, o de técnico de informática e o de processos de TI, que são enviados direto. Os HTMLs são em coluna única, com texto real, para leitura por sistemas de triagem.
- `?lang=en` abre o site direto em inglês, para recrutadores de fora.
- Provas no navegador com Playwright: `node tests/verifica.mjs`.

## Capabilities and Constraints

**Funcionalidades confirmadas**

- Troca entre português e inglês sem recarregar, com a escolha salva.
- Formulário de contato que só monta a mensagem e abre o WhatsApp. Nada é salvo no site.
- Certificados com filtro por área, busca e visualização da imagem.
- Todo o conteúdo principal aparece sem JavaScript; a lista completa de certificados precisa dele.

**Compromisso fixo**

- Todo texto existe em português e inglês. O português é o padrão e fica no HTML; o inglês fica em `js/i18n.js`, na mesma chave.

**Estado atual, aberto a mudança**

Descreve o site de hoje. Não foi marcado como compromisso fixo, então um trabalho que peça outra solução pode propor a troca.

- HTML, CSS e JavaScript puros, sem dependências nem build, com fontes e ícones hospedados no próprio site.
- CSP que só libera recursos do próprio domínio (`vercel.json`). Qualquer afrouxamento é decisão de segurança e precisa ser conversado.
- Identidade visual e coreografia de rolagem, descritas no `README.md` e em `docs/superpowers/specs/`.

**Fatos a respeitar no texto**

- Inglês é "avançado". Não escrever fluente nem C2.
- Ainda não houve emprego com carteira assinada em TI, e o FAQ diz isso abertamente. Houve suporte técnico por conta própria (montagem, troca de peças, formatação, impressoras e acesso remoto) para clientes particulares, família e amigos. Datas e quantidade de atendimentos não foram informadas: não inventar.
- Emprego atual: Auxiliar de Logística na Shopee, desde dez/2026. Não escrever que pode começar de imediato.
- O emprego na Estapar está encerrado (nov/2025 a set/2026).
- OmniRate está fora do ar. DocSage está em desenvolvimento.
- A formação Hackers do Bem está em andamento. A graduação tem conclusão prevista para 2027.
- O código do Hub é privado porque guarda dados de alunos reais. A arquitetura e o código são mostrados em entrevista.
- Os modelos 3D do Fisionation são de Anatomed, Z-Anatomy e BodyParts3D, sob CC BY-SA. O crédito acompanha a imagem.

## Brand Commitments

- Nome: Gildean Monteiro (completo: Gildean Monteiro do Nascimento).
- Voz: primeira pessoa, direta e honesta, com número concreto no lugar de adjetivo. Diz o que ainda não tem, sem rodeio.
- Textos sem travessão. Usar ponto, vírgula, "·" ou parênteses; as provas conferem isso.

## Evidence on Hand

**Projetos que podem ser abertos**

- Hub Atlética Dragões: `atleticadragoes.com.br`, com modo visitante sem login. 80+ contas ativas, 1.600+ testes automatizados, ~380 endpoints REST, 54 migrações Flyway, migração da AWS para a Oracle Cloud com custo mensal de ~R$ 170 para zero.
- Fisionation: site no ar e código privado. Não pôr link para o repositório. 1.830 estruturas anatômicas em 3D. Telas em `img/fisionation-*.webp`.
- Este portfólio, com código público.

**Formação e certificados**

- FAETERJ: 2.420 horas, 28 de 31 disciplinas concluídas.
- 40+ certificados, com imagens em `img/certificados/` e dados em `js/certificados.js`.
- EF SET 82/100 (leitura e audição).

**Experiência**

- Subgerente de uma operação com 700+ clientes por dia (2022 a 2023), promovido a partir de atendente.
- Presidente da Atlética Dragões e Conselheiro Acadêmico desde mai/2024.

Os números vêm do site e dos currículos. Ao mudar um deles, atualizar todos os lugares em que aparece.

**Não existe hoje, e não deve ser inventado:** depoimentos, recomendações, logotipos de clientes, métricas de uso além das listadas e foto de perfil (há espaço para ela em `index.html`, hoje vazio).

## Product Principles

1. **O caminho rápido do recrutador vem primeiro.** Currículo, contato e projetos ficam sempre a um clique, e nenhum efeito atrasa isso.
2. **Prova no lugar de promessa.** Cada afirmação aponta para algo que dá para abrir, contar ou conferir.
3. **Duas frentes, mesmo peso.** Desenvolvimento e redes/segurança aparecem com o mesmo destaque, sustentados pelas mesmas provas.
4. **Honestidade sobre o estágio de carreira.** Projeto fora do ar, curso em andamento e falta de experiência formal são ditos como são.
5. **O próprio site é amostra de trabalho.** Segurança, desempenho, acessibilidade e privacidade (sem cookies nem rastreadores) contam como evidência para o leitor técnico.

## Accessibility & Inclusion

Padrões que o site já segue e que as provas em `tests/checagens/` cobrem em parte:

- Contraste WCAG AA no texto dos botões (4,5:1 no mínimo).
- Nenhum texto abaixo de 12 px.
- Animações sempre ligadas, sem botão, mesmo com "reduzir movimento" no sistema. Decisão de Gildean em 28/12/2026; não reintroduzir o modo parado sem perguntar.
- Navegação por teclado com foco visível e link para pular ao conteúdo.
- Conteúdo principal legível sem JavaScript e sem rolagem horizontal da página no celular.

# A regra fechada + as três decisões — storytelling do website BFApp

**Data:** 2026-09-14
**Modo:** revisão com a hierarquia de benchmark corrigida, mais recomendações (não decisões) para as três questões em aberto. **Zero alterações a código, CSS, copy, traduções, imagens, rotas, documentos antigos.** Não fiz mais alterações ao canvas nesta sessão — as três questões abaixo são para decidires antes de eu voltar a mexer nele.
**Base:** `docs/2026-09-14-revisao-critica-bfapp.md` + a regra que fechaste nesta sessão.

## A regra fechada — registada para não se voltar a misturar

| | Benchmark | Usa-se para |
|---|---|---|
| **1. Principal** | **Website da WHOOP** | Arquitetura da landing, navegação, hero, ordem de secções, storytelling, ritmo, apresentação da proposta de valor, apresentação do produto, pricing, CTAs, transições, densidade/composição, experiência de conversão |
| **2. Secundária** | **App da WHOOP** | Só qualidade/estrutura da UI de produto: dashboards, apresentação de dados, coach, hierarquia dentro de uma app, progressive disclosure, progresso, interação entre áreas |
| **3. Resultado** | **Black Forge website** | Adaptação da lógica (1) à marca/produto — nunca cópia de identidade, texto ou conteúdo |
| **4. Futuro** | **BFApp** | O produto que o website apresenta — com qualidade inspirada em (2), sempre conceptual, nunca apresentado como já disponível |

A partir daqui, qualquer revisão de arquitetura de página passa primeiro pela pergunta "isto está ao nível do **site** da WHOOP?" — só depois "os mockups do BFApp têm qualidade de **produto**?".

---

## Como isto muda a leitura do que já foi construído

**[FACTO, da Fase 0, secção B — a base de tudo o que se segue]**
- Hero da WHOOP: headline + subheadline + **um único CTA**. Nada mais no hero.
- Homepage: valor core → **grelha de 8 painéis de funcionalidades** (claim + prova, lado a lado) → CTA de produto → Advanced Labs → prova social → disclaimers. **Não é uma sequência de secções gigantes, uma por conceito** — é uma grelha densa de blocos pequenos.
- Pricing: grelha de tiers, tudo incluído, sem upsell.
- Tom: "compressão radical" — a WHOOP resume dezenas de sinais a um número (Recovery); no website, resume conceitos complexos a blocos curtos de claim+prova, não a ensaios.

**O que isto confirma no que já construí**: o hero (uma mensagem, um CTA) já está certo — bate com o FACTO. O pricing (grelha, tudo incluído) já está certo.

**O que isto questiona**: o `SistemaBFApp.dc.html` (storyboard linear de 3 quadros ligados por setas) e o `BFAppReveal.dc.html` (composição de 3 telemóveis sobrepostos e rodados) são **ambos, honestamente, mais parecidos com padrões de app-store/landing-page genérica do que com o padrão real da WHOOP**, que é uma grelha de blocos, não uma sequência narrativa nem uma pilha de screenshots em leque. Isto não invalida o trabalho — mas significa que a próxima iteração (depois da tua decisão abaixo) deve aproximar-se mais da grelha.

---

## Decisão 1 — Storytelling comprimido vs. expandido

### Opção A — Comprimida (o que está hoje no canvas)
Hero → Como funciona → Método → O sistema (teaser, 3 quadros) → BFApp (reveal) → Planos.

**Vantagens**: landing curta, ritmo rápido, menos risco de cansar.
**Problemas**: não é o padrão real da WHOOP (que usa uma grelha densa, não uma sequência linear) — comprime por instinto, não por benchmark.
**Impacto**: rápido de manter, mas não é a versão que melhor cumpre "estudar a lógica do site da WHOOP".

### Opção B — Expandida (a tua ordem literal: Sistema, Coach, Ação, Progresso como secções separadas)
**Vantagens**: ensina o loop passo a passo, dá a cada conceito o seu momento.
**Problemas**: **[FACTO]** a própria WHOOP não faz isto na homepage — usa uma grelha compacta de 8 painéis, não 8 secções sequenciais com hero próprio cada uma. Expandir desta forma criaria uma landing mais longa do que a referência principal que escolhemos.
**Impacto**: risco real de a página ficar cansativa e de diluir a única CTA principal em vários pontos de decisão.

### Opção C — Grelha de painéis (nova, recomendada)
Uma secção **"O sistema"** única, estruturada como **grelha de 4 blocos lado a lado** — Contexto→Coach, Ação→Treino, Registo→Nutrição, Progresso — cada um um claim curto + uma prova visual pequena (não uma frase de marketing solta). Isto é literalmente a estrutura observada na homepage da WHOOP (grelha de painéis, claim+prova), aplicada aos 4 estágios do loop em vez de a especificações de hardware.
Depois: **BFApp** (a revelação do produto completo, um visual só, mais forte) → Planos.

**Vantagens**: é a opção com fundamento direto no FACTO sobre o site da WHOOP — não é uma escolha estética minha, é o padrão medido. Dá a cada estágio o seu momento (resolve a tua preocupação de granularidade) sem multiplicar secções inteiras (resolve o risco de a página alongar).
**Problemas**: exige um mockup novo (a grelha de 4 painéis) que ainda não construí — mais uma iteração antes de fechar.

### [RECOMENDAÇÃO] Opção C.

---

## Decisão 2 — Espaço em branco do hero

### Opção A — Manter como está (bastante espaço negativo, uma coluna de texto + uma visual)
**[FACTO]** O hero real da WHOOP é simples: headline, subheadline, um CTA — nada mais. Não há grelha de números nem prova adicional no hero em si (isso vem depois, na grelha de painéis). O hero atual do Black Forge já seguia este padrão antes desta revisão.
**Vantagens**: já bate com o benchmark real, mantém "um objeto principal por ecrã", a prova (o plano real gerado) já está na coluna visual — a função de "provar" já está cumprida sem precisar de mais elementos.
**Problemas**: pode parecer "vazio" a um primeiro olhar rápido, mas isso é o mesmo risco que o hero real da WHOOP corre — e resulta.

### Opção B — Aumentar densidade do hero (mais elementos, badges, números extra)
**Vantagens**: sensação imediata de "mais conteúdo".
**Problemas**: contradiz diretamente o FACTO sobre o hero da WHOOP, que é deliberadamente simples — e entraria em conflito com "um objeto principal por ecrã", regra já estabelecida no produto.

### Opção C — Reduzir só o padding vertical, mantendo o conteúdo simples
**Vantagens**: hero mais compacto, mais conteúdo visível sem scroll.
**Problemas**: risco de comprimir a leitura da frase central, que é a peça mais importante da página.

### [RECOMENDAÇÃO] Opção A — não mexer. É a que tem fundamento mais direto no benchmark principal.

---

## Decisão 3 — Composição do `BFAppReveal`

### Opção A — Manter como está (3 telemóveis sobrepostos, rodados, um em primeiro plano)
**Vantagens**: já tem hierarquia e profundidade, resolveu o problema de "3 cards iguais" da versão anterior.
**Problemas — honestamente**: telemóveis em leque, sobrepostos e rodados, é um padrão muito comum de **landing page de app genérica** (App Store, templates de SaaS) — o oposto do que se pediu para evitar ("aparência de template"). E não é o padrão da WHOOP: a WHOOP não mostra "screenshots em leque", mostra um visual de produto limpo com pequenas chamadas de dados à volta.

### Opção B — Grelha de 4 painéis simples (Coach/Treino/Nutrição/Progresso lado a lado, sem rotação)
**Vantagens**: mais alinhado à grelha real da WHOOP.
**Problemas**: perde a hierarquia (tudo ao mesmo nível outra vez) — reabre o problema que a versão anterior (3 cards iguais) já tinha.

### Opção C — Um visual central limpo + chamadas anotadas (nova, recomendada)
Um único ecrã "Coach" grande, **sem rotação, sem sobreposição** — como um "product shot" direto — com 2-3 pequenas etiquetas/linhas de chamada ao lado (não telemóveis inteiros, só um chip pequeno com um número ou uma frase curta: "Nutrição — registas por conversa", "Progresso — 4/5 esta semana"), à semelhança de como a WHOOP anota o dashboard na sua própria imagem de homepage (Sleep 74% / Recovery 85% / Strain 14.2, lado a lado, sobre uma imagem de produto).

**Vantagens**: mantém a hierarquia (o Coach continua a ser o visual dominante — é a interface principal), evita o cliché de "screenshots em leque", aproxima-se mais do FACTO sobre a própria imagem da homepage da WHOOP (chamadas de dados sobre um visual de produto, não uma pilha de ecrãs).
**Problemas**: exige reconstruir o mockup — mais uma iteração.

### [RECOMENDAÇÃO] Opção C.

---

## Se aprovares as três recomendações (C, A, C)

A próxima iteração do canvas passa a ter: uma grelha de 4 painéis para "O sistema", o hero sem alterações, e o `BFAppReveal` reconstruído como um visual central limpo com chamadas anotadas em vez de telemóveis em leque. Não construí nada disto ainda — fica para depois da tua decisão, para não gastar outra iteração em cima de uma direção que ainda podes não querer.

**[DECISÃO TUA]**: aprovas as três recomendações (C / A / C), queres alguma das outras opções, ou uma combinação diferente?

**Nenhum ficheiro de produto foi alterado nesta sessão.**

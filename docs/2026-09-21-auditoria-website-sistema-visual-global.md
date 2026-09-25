# Auditoria do website inteiro + sistema visual global

**Data:** 2026-09-21
**Estado:** `WRITTEN` — auditoria e plano. **Zero código alterado.**
**Branch:** `feat/redesenho-nova-direcao`
**Precede:** a implementação da homepage, que fica em espera até esta direção
estar fechada.
**Continuidade de:** `docs/2026-09-21-whoop-benchmark-reconstrucao-homepage.md`
(análise dos vídeos e arquitetura da homepage).

---

## 0. Nota de âmbito

Tinhas aprovado a implementação da homepage e eu tinha começado a fase de
leitura. A tua correção chegou antes de eu escrever qualquer ficheiro de
código — **nada foi implementado, nada foi alterado.** O `git status` continua
com os mesmos dois ficheiros modificados que já lá estavam quando a sessão
começou (`Carousel.tsx`, `SistemaSection.tsx`), mais os dois documentos.

A correção é a certa, e apanha-me a tempo de evitar exatamente o erro que
descreves. Ver §3.1: havia uma decisão que eu ia tomar por causa do âmbito
estreito e que estava errada.

---

## 1. Método

Fontes, por ordem de fiabilidade:

1. **Vídeo 1** (80 s) — o site a correr. Cobre `/`, `/como-funciona`,
   `/planos`, `/historias`, `/perguntas`. É prova direta.
2. **Vídeo 2** (48 s) — WHOOP: `/how-it-works`, `/membership`,
   `/whoop-trials`, `/difference`. É o benchmark.
3. **Código** — para `/questionario` e autenticação, que o vídeo não cobre, e
   para medir a estrutura em vez de a estimar.

### 1.1 — Contagem estrutural (medida, não estimada)

Ocorrências por ficheiro nas quatro páginas de marketing e nas nove secções
da homepage:

| Ficheiro | `max-w-` | `border-t border-linha` | `superficie` | `display-secao` | `ImagemEmFalta` |
|---|---|---|---|---|---|
| `FAQPage.tsx` | 7 | 0 | 5 | 4 | **0** |
| `HowItWorksPage.tsx` | 8 | 3 | 5 | 1 | 3 |
| `PlanosPage.tsx` | 10 | 7 | 3 | 3 | **0** |
| `StoriesPage.tsx` | 11 | 10 | 5 | 8 | 3 |
| Homepage (9 secções) | 21 | 9 | 9 | 8 | 26 |
| **Total** | **57** | **29** | **27** | **24** | **32** |

**57 contentores de largura máxima e 29 réguas horizontais em cinco páginas.**
É isto que faz o site inteiro ler como o mesmo template repetido. Não é uma
impressão — é uma contagem.

A WHOOP, nas quatro páginas do vídeo 2: **zero réguas de separação de secção**,
e largura máxima aplicada só a blocos de texto, nunca a secções.

---

## 2. O defeito partilhado por todas as páginas

Todas as cinco páginas, sem exceção, são a mesma sequência:

```
section.secao.border-t.border-linha
  └── div.mx-auto.max-w-Nxl
        ├── p.eyebrow
        ├── h2.display-secao        ← 34px, sempre
        └── grelha de div.superficie
```

Três consequências medidas:

- **Uma só escala.** `display-secao` = 34px em todo o site. O título de secção
  da WHOOP anda nos 72px. **O título de secção deles é maior do que o nosso
  título de hero** (60px).
- **Quase nenhuma média.** `FAQPage` e `PlanosPage` têm **zero** espaços de
  imagem. `StoriesPage` tem 3 em 626 linhas. A página que mais precisa de
  caras — Histórias — é quase toda texto.
- **Nenhuma variação de ritmo.** Cada secção tem o mesmo peso visual que a
  anterior. Uma página não tem clímax; tem uma lista.

---

## 3. Duas conclusões que a auditoria mudou

### 3.1 — A escala tipográfica passa a ser global (mudei de ideias)

Quando o âmbito era só a homepage, eu ia **adicionar** tokens novos
(`.display-editorial`, `.display-capitulo`) e deixar `.display-secao` a 34px,
para não rebentar as quatro páginas interiores que não ia tocar. Ia registar
isso como divergência a resolver depois.

**Com o website inteiro em âmbito, isso é a decisão errada** — criava duas
escalas a conviver durante meses e obrigava a uma migração depois.

**Decisão nova:** os tokens existentes sobem de valor. `.display-hero`,
`.display-secao` e `.display-cartao` passam a valer o que a nova direção pede,
e **todas as páginas sobem ao mesmo tempo**, na Fase 1. É mais trabalho numa
vez só, e é a única forma de não ter duas linguagens.

Consequência aceite: no fim da Fase 1 as páginas interiores ficam maiores mas
ainda com a arquitetura antiga. É um estado intermédio visível. É preferível a
duas escalas permanentes.

### 3.2 — `/perguntas` já tem o padrão que eu ia inventar

No vídeo 1 (`f_072`, `f_075`), a `/perguntas` já tem uma **fila de pills como
sub-navegação** (O Método · Resultados · O Plano · Pagamento · Coach · Começar)
que muda de estado ao rolar. É exatamente o mecanismo que a WHOOP usa em
`/difference` (MINIMALIST · COMPREHENSIVE · CUSTOMIZABLE · ALWAYS ON ·
GOAL-FOCUSED) e em "Sleep quality quantified".

**Não é para substituir. É para extrair e promover a componente partilhada do
sistema**, e depois usá-la na homepage e em `/como-funciona`. Já temos a peça;
está escondida na página menos visível.

---

## 4. Auditoria por página

### `/` — Homepage

| | |
|---|---|
| **Estado atual** | 9 secções, todas `max-w-6xl` + régua. Hero em split texto\|cartão. 26 espaços de imagem, nenhum preenchido. Preço duas vezes. |
| **Problema** | Lê como landing SaaS. Sete elementos a competir no hero. ~40 blocos de informação. |
| **Referência WHOOP** | `/how-it-works` (hero full-bleed, acordeão+média fixa) + `/membership` (pricing) + `/difference` (folha clara) |
| **Nova direção** | Arquitetura de 11 secções já aprovada — ver documento anterior, §C |
| **Assets** | A6 (hero, vídeo/foto) · A7 (4 fotos lifestyle) · #8–#11 · #13 · #14–#16 re-enquadradas · #17 |
| **Motion** | Nav auto-hide · CTA flutuante · reveal de títulos · acordeão+sticky · pills · folha clara · carrossel |

### `/como-funciona` — 513 linhas

| | |
|---|---|
| **Estado atual** | Hero **igual ao da homepage** (texto + cartão do plano). Depois: "O que isto é, em concreto" (texto + 4 mini-cartões com ✓), 4 passos alternados com imagem, "Para quem é isto?" em **8 cartões de texto minúsculos**, tabela comparativa "Método Black Forge vs Planos Genéricos", FAQ curto, CTA final. |
| **Problema** | **Duplica o hero da homepage** — quem clica de uma para a outra vê a mesma coisa. Os 8 cartões de "Para quem é isto" são o pior bloco do site: oito caixas com uma frase cada. A tabela comparativa é boa e está a 34px, escondida a meio. |
| **Referência WHOOP** | `/how-it-works` — hero B&W próprio + pausa tipográfica + 3–4 blocos de acordeão+média + "What to expect in the first 30 days" com pills temporais |
| **Nova direção** | Hero **próprio e diferente** do da home (recorte e mensagem distintos). "O que isto é, em concreto" vira pausa tipográfica. Os 4 passos viram 2–3 blocos de acordeão+média grandes. "Para quem é isto" **sai** (vai para `/historias`, onde pertence). A tabela comparativa **sai** (vai para `/planos`, onde decide). Ganha um bloco de pills temporais: "Semana 1 / Semana 4 / Quando a vida mudar". |
| **Assets** | Hero próprio (B1) · 3 fotos de bloco (B2–B4) · o plano real como média fixa |
| **Motion** | Acordeão+sticky · pills temporais com cross-fade · reveal |

### `/planos` — 385 linhas

| | |
|---|---|
| **Estado atual** | Hero de texto centrado. 3 cartões de preço com CTA por cartão (**já correto**). Bloco "Incluído / A caminho antes do lançamento". "O que recebes, em concreto". CTA final. **Zero imagens.** 7 réguas. |
| **Problema** | Lê como tabela de preços SaaS. Nenhuma média em toda a página. A honestidade sobre o que não existe está lá e está certa, mas em 34px e sem presença. |
| **Referência WHOOP** | `/membership` — hero em vídeo a cores com pessoas, cartões com visual no topo, "Compare the lineup" com tabela comparativa, pausa tipográfica a fechar |
| **Nova direção** | Hero com média (pessoas, não produto). Cartões mantêm CTA próprio e ganham presença. **Recebe a tabela comparativa** vinda de `/como-funciona`, à escala. "Incluído / Próxima evolução" sobe de escala — é o nosso diferenciador e não tem equivalente na WHOOP. Fecha com pausa tipográfica. |
| **Assets** | Hero (C1, vídeo ou foto) · 1 foto de contexto (#17, já especificada) |
| **Motion** | Reveal · cabeçalho fixo na tabela comparativa · sem carrossel |
| **Preços** | `€9,99` / `€26,99` / `€89,99` — inalterados, sempre de `src/lib/pricing.ts` |

### `/historias` — 626 linhas, a maior

| | |
|---|---|
| **Estado atual** | Hero de texto centrado, duas linhas grandes. "Não és o único". **6 perfis em cartões de texto** (pai ocupado, estudante, turnos, já tentou, nunca gostou de ginásios, sem disciplina — e mais 3 em `messages`: `lostConsistency`, `deskJob`, `mirror`, num total de **9 perfis escritos**). "O esforço nunca foi o problema". Valores, princípios, FAQ, CTA. 10 réguas, 8 títulos a 34px, 3 imagens. |
| **Problema** | **O melhor conteúdo do site inteiro, sem uma única cara.** Nove perfis escritos com voz real, apresentados como nove caixas de texto cinzento. É a página que mais depende de identificação e é a que menos a permite. |
| **Referência WHOOP** | O carrossel de `/whoop-trials` — fotos domésticas reais (mãe com criança, alguém na cama, alguém a apertar um ténis), título por cima, "+" para expandir. **Nunca fotos de treino.** |
| **Nova direção** | A página passa a ser **conduzida por fotografia**. Cada perfil é uma fotografia de vida real em escala grande, com a citação por cima ou ao lado. Formato alternado: alguns full-bleed, outros 4:5, outros em carrossel. **Os 9 perfis reduzem-se a 6** — os 4 fortes vão também para a homepage (§5 da nova home), os outros 2 ficam só aqui. Texto inalterado: a copy está aprovada e é boa. |
| **Assets** | **6 fotografias** (D1–D6). É a maior encomenda de assets do site. |
| **Motion** | Reveal por perfil · carrossel · sem paralaxe |

### `/perguntas` — 487 linhas

| | |
|---|---|
| **Estado atual** | Hero de texto. **Fila de pills sticky** (6 categorias). Acordeões `+`. Bloco "Mito vs Realidade" (6 pares). Timeline de 4 semanas. "Ainda com dúvidas". CTA final. **Zero réguas** (a única página sem) e **zero imagens**. |
| **Problema** | Hierarquia achatada: perguntas, mitos e timeline têm todos o mesmo peso. Acordeões sem refinamento (`+` simples, sem animação de altura). Nenhuma média — aceitável numa FAQ, mas a página não tem um único momento de respiração. |
| **Referência WHOOP** | O sub-nav sticky de `/difference` (que **nós já temos aqui**) + os acordeões numerados de "Take on-demand ECGs" |
| **Nova direção** | **Manter a fila de pills e promovê-la a componente global.** Acordeão premium (animação de altura, chevron a rodar, um aberto de cada vez). Escala maior nos títulos de categoria. A timeline de 4 semanas vira o momento visual da página. Uma pausa tipográfica antes do CTA final. |
| **Assets** | Nenhum obrigatório. **Opcional:** 1 foto na timeline. Não encomendar já. |
| **Motion** | Acordeão com altura animada · pills sticky · reveal |

### `/questionario` — 17 passos, `QuizShell` + 17 componentes

| | |
|---|---|
| **Estado atual** | `h-[100dvh]`, `overflow-hidden`, barra de progresso, `AnimatePresence` com `SlideWrapper` (slide ±28px + fade, 0.32s, ease `[0.22,0.61,0.36,1]`), `max-w-lg` centrado. Componentes partilhados já existem e são consistentes (`BigOptionCard`, `MultiOptionCard`, `StepTitle`, `StepCTA`, sliders, `ScaleSelector`). |
| **Problema** | **Bem menos do que eu esperava.** O funil já é focado, já é mobile-first, já tem transição entre passos e já tem componentes partilhados. Os problemas são de escala tipográfica (herda os mesmos 34px/21px) e de o `PREMIUM_EASE` estar duplicado em vez de vir do sistema. |
| **Referência WHOOP** | **Nenhuma — e é deliberado.** A WHOOP não tem funil comparável. Copiar-lhes aqui seria copiar por copiar. |
| **Nova direção** | **Não reconstruir.** Herda os tokens novos da Fase 1 (escala, motion, superfícies) e mais nada. Os **17 passos ficam fixos.** A única mudança estrutural: extrair o easing e as durações para o sistema global, para o funil e o site partilharem a mesma física de movimento. |
| **Assets** | Nenhum novo |
| **Motion** | Já existe; passa a ler os tokens globais |

### Autenticação — `AuthLayout` + 19 componentes

| | |
|---|---|
| **Estado atual** | Split 42/58: painel de marca à esquerda (logo + tagline + citação, sobre `bg-superficie`), cartão de formulário à direita. Entrada em fade+translate. |
| **Problema** | O painel de marca é uma superfície cinzenta com o logótipo ao centro. É o padrão de auth mais genérico que existe. |
| **Nova direção** | **Mudança mínima, prioridade baixa.** O painel esquerdo passa a aceitar um espaço de média (a mesma linguagem fotográfica do resto), com o texto por cima. Herda a escala nova. Nada mais. |
| **Assets** | 1 fotografia partilhada por todos os ecrãs de auth (E1). Baixa prioridade. |
| **Motion** | Inalterado |

### Navegação e rodapé — globais

| | |
|---|---|
| **Estado atual** | Nav `fixed`, sempre visível, 5 links + Admin + 3 chips de locale + CTA (só sem sessão). Rodapé de uma linha: wordmark 14px, tagline, copyright, 3 links legais. |
| **Problema** | O nav come ~64px de viewport em todos os momentos, incluindo os que deviam ser full-bleed. Os 3 chips de idioma e o `Admin` são peso de navegação interna numa barra de conversão. O rodapé não fecha nada — desaparece. |
| **Referência WHOOP** | Nav que se esconde ao descer e volta ao subir; CTA sempre presente; locale no rodapé; rodapé com wordmark grande e frase de missão |
| **Nova direção** | Auto-hide. Locale para o rodapé. `Admin` fora do nav público. **CTA flutuante persistente** com inversão de cor. Rodapé com wordmark grande e a tagline à escala. |
| **Assets** | Nenhum |
| **Motion** | Auto-hide (220ms) · CTA flutuante (entrada + inversão) |

---

## 5. FASE 1 — O sistema visual global

Isto é o coração do plano. Nenhuma página inventa a sua própria linguagem: tudo
o que segue vive em `globals.css` e em `src/components/ui/`.

### 5.1 — Escala tipográfica (substitui a atual em todo o site)

| Token | Agora | Novo | Usa-se em |
|---|---|---|---|
| `.display-hero` | 36→60px | **44→96px** | h1 de hero, uma vez por página |
| `.display-capitulo` | *(novo)* | **32→72px** | Pausas tipográficas e títulos de capítulo |
| `.display-secao` | 24→34px | **28→44px** | h2 de secção |
| `.display-bloco` | *(novo)* | **22→28px** | Títulos dentro de blocos |
| `.display-cartao` | 18→21px | inalterado | h3 de cartão |
| `.display-numero` | 36→52px | inalterado | Números que são conteúdo |
| `.eyebrow` | 11px | inalterado | Label de secção |

Mobile escala proporcionalmente pelo `clamp()`, com o mínimo a manter impacto
(44px de hero em telemóvel é grande, e é para ser).

### 5.2 — Ritmo e contentores

- **`.secao-full`** — nova. Sem `max-width`, sem `padding-inline` no
  contentor. A largura máxima aplica-se **só a blocos de texto**, por
  `.medida-texto` (65ch) ou `.medida-titulo` (18ch).
- **`.secao`** — mantém-se para blocos que de facto querem uma coluna, mas
  perde a régua.
- **`border-t border-linha` entre secções — eliminado em todo o site.** A
  separação faz-se por média, por fundo, ou por vazio. **29 ocorrências a
  remover.**

### 5.3 — Superfícies e claro/escuro

- Escuro é a regra. `#0A0A0C` → `#121216` → `#1B1B21`, teto inalterado.
- **`.folha-clara`** — nova. Não é um cartão: é uma **secção inteira** clara,
  full-bleed, com raio grande no topo, que sobe sobre o escuro. Reservada a
  dois usos por página no máximo: o argumento e a decisão de comprar.
- `.cartao-claro` mantém-se para cartões de preço dentro de uma folha.
- `.bloco-futuro` e `.selo-futuro` inalterados. A honestidade não negoceia.

### 5.4 — Componentes partilhados

Quatro a extrair, um a criar. **Todos vivem em `src/components/ui/`.**

| Componente | Origem | Usado em |
|---|---|---|
| `PillNav` | **Extrair de `FAQPage`** (já existe lá) | `/perguntas`, `/`, `/como-funciona` |
| `Acordeao` | **Extrair de `FAQPage` + `PorqueBlackForgeAccordion`** | `/perguntas`, `/`, `/como-funciona` |
| `Carousel` | Já existe, generalizar | `/`, `/historias` |
| `BlocoMedia` | **Novo** — acordeão + média fixa | `/`, `/como-funciona` |
| `Revelar` | **Novo** — scroll reveal por `IntersectionObserver` | Todo o site |
| `MediaFullBleed` | **Novo** — vídeo com poster/fallback/reduced-*, ou placeholder | Todos os heros |
| `CtaFlutuante` | **Novo** | Todo o site |

### 5.5 — Motion global

Uma física só, em tokens, lida pelo site **e** pelo questionário:

```
--motion-rapido: 180ms    (hover, estados ativos)
--motion-base:   280ms    (acordeão, cross-fade)
--motion-lento:  420ms    (reveal de título, folha clara)
--motion-ease:   cubic-bezier(0.22, 0.61, 0.36, 1)
```

O `PREMIUM_EASE` duplicado em `SlideWrapper.tsx` passa a ler daqui.

**Regras invioláveis:** nada anima em repouso; todo o movimento é disparado por
scroll, foco ou clique; `prefers-reduced-motion` já é respeitado globalmente
(`globals.css:414`) e continua.

**Transições entre páginas:** **não** implementar agora. Em Next.js App Router
obrigam a View Transitions ou a um shell persistente, e o custo/risco não se
justifica antes das páginas existirem na forma nova. Fica para a Fase 5.

### 5.6 — Fotografia e vídeo — regras globais

- Nunca estúdio. Sempre um sítio real, reconhecível como Portugal.
- Idades 25–55, distribuídas. Géneros equilibrados **ao nível do conjunto de
  cada página**, não de cada foto.
- Ninguém posa em forma. Ninguém olha para a câmara.
- O sujeito descentrado; o espaço negativo é onde o texto assenta.
- **Nunca** torso nu, barra e discos, saco de boxe, argolas, corda, espelhos de
  ginásio, roupa de marca legível. Nada que nomeie calistenia, militar ou boxe.
- Vídeo só onde uma fotografia não chega: heros. Sempre mudo, autoplay, loop,
  full-bleed, com poster. Nunca um embed com botão de play.

### 5.7 — CTAs

- **Um** CTA primário (brasa) por viewport. A regra "um acento por ecrã"
  mantém-se.
- O CTA flutuante é o CTA persistente do site e **não** conta como acento de
  secção: inverte de cor e vive fora do fluxo.
- Preço aparece **uma vez** por página.

---

## 6. O que fica · evolui · é substituído · é novo (nível website)

### O QUE FICA — não tocar

1. **Paleta de 15 tokens** e `scripts/contraste.mjs`.
2. **`.bloco-futuro` / `.selo-futuro`** e toda a honestidade sobre os ecrãs 6–9.
3. **Os 17 passos do questionário** — fixos, como pediste.
4. **`src/lib/pricing.ts`** como fonte única. Preços inalterados.
5. **`gerarPlanoExemplo()`** — o único produto real que temos para mostrar.
6. **`ImagemEmFalta`** — reserva espaço, descreve o que falta, é
   inconfundível com conteúdo.
7. **Toda a copy aprovada.** Nada neste plano pede texto novo.
8. **`ContrasteSection`** — o mecanismo já é o certo.
9. **`SistemaSection`** — a única secção que já fala a língua do benchmark.
10. **As duas colunas "Incluído / Próxima evolução"** — melhores do que o
    equivalente da WHOOP, que não existe.
11. **A fila de pills de `/perguntas`** — promovida a componente global.
12. **A física de transição do questionário** — passa a vir dos tokens.

### O QUE EVOLUI — mesma ideia, outra escala

1. Escala tipográfica, em todo o site.
2. `SistemaSection` → full-bleed, 55–70vh, com `PillNav`.
3. `ContrasteSection` → escala de capítulo.
4. `BFAppReveal` → full-bleed, mantendo os marcadores de futuro.
5. Nav → auto-hide; locale para o rodapé; `Admin` fora do público.
6. Rodapé → wordmark grande, missão à escala, locale.
7. Acordeões da FAQ → altura animada, chevron, um aberto de cada vez.
8. `AuthLayout` → painel esquerdo aceita média.
9. Tabela comparativa → sobe de escala e **muda de página**.

### O QUE É SUBSTITUÍDO

1. **29 réguas `border-t border-linha`** → separação por média/fundo/vazio.
2. **Hero em split** (homepage **e** `/como-funciona`) → full-bleed com título
   dentro da média.
3. **Tabs de "Porquê o Black Forge"** → sequência dentro de folha clara.
4. **"Para quem é isto?" em 8 cartões** (`/como-funciona`) → sai da página.
5. **"O que o plano cobre" em 4 cartões** (homepage) → volta a `/como-funciona`.
6. **Preço na posição 4 da homepage** → preço uma vez só.
7. **6–9 perfis em cartões de texto** (`/historias`) → 6 perfis conduzidos por
   fotografia.
8. **Ficha do Asset #7** → substituída pela A6 (full-bleed).

### O QUE É NOVO

1. `CtaFlutuante` — global. **Maior impacto por esforço de toda a lista.**
2. `MediaFullBleed` — vídeo com poster/fallback/reduced-motion/reduced-data.
3. `BlocoMedia` — acordeão + média fixa.
4. `Revelar` — scroll reveal global.
5. `.folha-clara` — mudança de capítulo.
6. `.secao-full` + `.medida-texto` + `.medida-titulo`.
7. Tokens de motion globais.
8. Secção "Para quem é isto" na homepage.
9. Secção de perguntas na homepage.
10. Pausas tipográficas como peça reutilizável.

---

## 7. Ordem de implementação

Cada fase entrega valor sozinha e nenhuma depende de assets que não existem.
**Cada fase acaba com os 10 verificações que definiste e com o browser antes de
qualquer merge.**

| Fase | O quê | Assets? | Risco |
|---|---|---|---|
| **1** | **Sistema visual global** — tokens de escala e motion, `.secao-full`, `.folha-clara`, medidas de texto, remoção das 29 réguas, extração de `PillNav`/`Acordeao`, criação de `Revelar`/`MediaFullBleed`/`CtaFlutuante`/`BlocoMedia`, nav auto-hide, rodapé | **Não** | Médio — toca todas as páginas, mas em tokens |
| **2** | **Homepage** — 11 secções, arquitetura aprovada | Não (placeholders) | Alto |
| **3** | **`/como-funciona`** — hero próprio, `BlocoMedia`, pills temporais; perde "Para quem é isto" e a tabela | Não | Médio |
| **4** | **`/planos`** — hero com média, cartões com presença, recebe a tabela, fecho tipográfico | Não | Médio |
| **5** | **`/historias`** — conduzida por fotografia, 6 perfis | Não | Médio |
| **6** | **`/perguntas`** — hierarquia, acordeão premium, timeline como momento visual | Não | Baixo |
| **7** | **`/questionario`** — só herdar tokens; 17 passos fixos | Não | Baixo |
| **8** | **Autenticação** — painel com média | Não | Baixo |
| **9** | **Assets** — produzires as fotografias e vídeos; eu integro | **Sim** | Baixo |
| **10** | **Refinamentos** — transições entre páginas, afinação | Não | Baixo |

**A Fase 1 é a que mais muda o site por menos trabalho**, e é a que garante que
as fases seguintes não se contradizem. É onde eu começaria.

**Fases 1 a 8 não precisam de uma única fotografia.** Os assets entram na 9,
nos espaços já reservados e dimensionados.

---

## 8. Asset map do website inteiro

Pediste o mapa com 22 campos por asset, para o site todo. Vou ser direto sobre
o que consigo entregar bem agora e o que seria inventar:

**O inventário completo posso fechá-lo já** — página, secção, localização,
função, tipo, proporção, dimensões, estado. Está abaixo.

**As fichas de 22 campos só ficam honestas quando a arquitetura da página
estiver fechada.** Escrever agora o enquadramento, o espaço negativo e a
posição do sujeito para `/historias` — cuja composição ainda não foi desenhada —
seria produzir especificação que muda na semana seguinte, e tu ias produzir
assets contra ela. **As fichas completas saem no fim de cada fase**, quando os
espaços existem em código e eu posso medi-los.

As fichas da homepage (A6, A7, #14–#16) já estão completas no documento
anterior, §F, e servem de modelo de formato.

### Inventário

| ID | Página | Secção | Tipo | Proporção | Estado |
|---|---|---|---|---|---|
| **A6** | `/` | Hero | Vídeo (pref.) ou foto | 16:9 + 4:5 | **Ficha pronta** (doc. anterior §F.1) |
| #8–#11 | `/` | O sistema | 4 fotografias | 4:5 | Ficha pronta (2026-09-14) |
| **A7.1–4** | `/` | Para quem é isto | 4 fotografias | 3:4 | **Ficha pronta** (doc. anterior §F.2) |
| #14–#16 | `/` | Porquê (folha clara) | 3 fotografias | 1:1 | **Re-enquadrar** (doc. anterior §F.3) |
| #13 | `/` | BFApp | Foto ou vídeo curto | 3:4 | Ficha pronta (2026-09-14) |
| #12 | `/` | BFApp — ecrã | Captura de interface | 9:19.5 | **BLOQUEADO — não produzir** |
| #17 | `/` e `/planos` | Planos | 1 fotografia | 21:9 | Ficha pronta (2026-09-14) |
| **B1** | `/como-funciona` | Hero | Vídeo ou foto | 16:9 + 4:5 | Ficha na Fase 3 |
| **B2–B4** | `/como-funciona` | Blocos de média | 3 fotografias | 4:5 | Ficha na Fase 3 |
| **C1** | `/planos` | Hero | Vídeo ou foto | 16:9 + 4:5 | Ficha na Fase 4 |
| **D1–D6** | `/historias` | Perfis | 6 fotografias | mistas | Ficha na Fase 5 |
| **F1** | `/perguntas` | Timeline | 1 fotografia | 21:9 | **Opcional** — decidir na Fase 6 |
| **E1** | Autenticação | Painel de marca | 1 fotografia | 3:4 | Ficha na Fase 8 |

**Total: 1 bloqueado, 7 com ficha pronta, 15 por especificar.**
**Fotografias a produzir: até 22. Vídeos: até 3 (heros de `/`,
`/como-funciona`, `/planos`).**

Nota sobre os vídeos: os três heros podem sair da **mesma sessão de filmagem**,
com enquadramentos diferentes. Vale a pena planear assim.

---

## 9. Riscos e limites — o que quero que saibas antes de aprovares

1. **A Fase 1 toca todas as páginas.** Subir a escala tipográfica e remover 29
   réguas mexe em ficheiros que não vou redesenhar na mesma fase. Vou verificar
   as cinco páginas no browser antes de fechar a fase, mas há risco de
   desalinhamentos pontuais que só aparecem em uso.

2. **Não há suite de testes.** O CLAUDE.md é explícito. Qualquer afirmação de
   correção vai assentar em build + typecheck + lint + contraste + checklist
   manual no browser. Vou dizer sempre em que estado está cada coisa
   (`WRITTEN` / `APPLIED` / `VERIFIED`).

3. **Há outro programador no repositório.** Este plano move ficheiros entre
   páginas (a tabela comparativa, "Para quem é isto") e extrai componentes
   partilhados. Vai precisar de aviso explícito no relatório de cada fase.

4. **i18n triplica o trabalho de copy.** Nenhuma chave nova entra sem PT/EN/ES.
   O plano está desenhado para reutilizar copy aprovada em vez de escrever
   nova, precisamente por isto — mas as chaves que mudarem de sítio têm de
   mudar nos três ficheiros.

5. **Estado intermédio visível.** No fim da Fase 1 o site fica maior mas ainda
   com a arquitetura antiga nas interiores. É feio durante algumas fases. A
   alternativa — duas escalas a conviver — é pior.

6. **Não vou implementar transições entre páginas agora** (§5.5). Se as quiseres
   na Fase 1, diz — mas recomendo esperar.

---

## 10. O que preciso de ti para avançar

1. **Aprovas esta ordem de implementação** (§7), a começar pela Fase 1?
2. **Aprovas que a escala tipográfica suba globalmente já na Fase 1** (§3.1),
   aceitando o estado intermédio do ponto 9.5?
3. **Aprovas que a tabela comparativa mude de `/como-funciona` para `/planos`,
   e que "Para quem é isto" saia de `/como-funciona` para `/historias`?**
4. **Aprovas reduzir os 9 perfis de `/historias` para 6**, com 4 deles também
   na homepage?
5. **Fichas de asset por fase** (§8) — ou preferes que force as 22 fichas já,
   sabendo que várias vão mudar?

Assim que responderes, começo pela Fase 1.

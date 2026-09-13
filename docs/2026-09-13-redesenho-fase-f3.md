# Redesenho — FASE F3: o sistema aplicado ao resto do produto

**Data:** 2026-09-13
**Branch:** `feat/redesenho-nova-direcao` · **Merge para `main`:** não feito, é do dono
**Âmbito:** os seis blocos do prompt da F3 — `MobileNav`, questionário (17 passos),
`/planos` · `/historias` · `/perguntas`, área autenticada, roleta e emails,
varrimento de coerência.
**Commits:** `f49ecd5` · `153a43b` · `ebc31d6` · `6e3d6cb` · `1de09a4` · (este)

> A F2 converteu duas páginas. A F3 converteu **tudo o resto**. No fim desta
> fase não há nenhuma página do produto na gramática antiga.

---

## 1. O que mudou, bloco a bloco

### Bloco 1 — `MobileNav` (commit `f49ecd5`)

| Ficheiro | O quê |
|---|---|
| `src/components/layout/MobileNav.tsx` | Convertido. Fundos mais escuros que `--color-fundo`, dourado em 8 sítios, condensada+maiúsculas a 0.22em de tracking, `fontFamily` inline em 6 — tudo fora. |
| `src/components/ui/LanguageSwitcher.tsx` | **Fora do âmbito literal do bloco, incluído à mesma.** Tinha o mesmo defeito (dourado `#D4A12A` escrito à mão a marcar o idioma ativo) e corre em todas as páginas via `Navbar` desktop. |
| `src/components/ui/FlagIcons.tsx` | **Novo.** As três bandeiras SVG e a lista `LOCALES` estavam copiadas, idênticas, nos dois ficheiros acima. |
| `messages/{pt,en,es}.json` | +4 chaves em `nav` — ver defeito (b) na §3. |

Removida a numeração decorativa `01/02/03` ao lado de cada link — resto da
estética de catálogo, não um número do produto. **Aprovado pelo dono depois.**

### Bloco 2 — Questionário, 17 passos (commit `153a43b`)

Medi antes: o questionário estava **muito** mais convertido que o
`/como-funciona` estava na F2 (as Fases C e D fizeram a maior parte). As
violações concentravam-se em poucos ficheiros.

| Ficheiro | O quê |
|---|---|
| `shared/ContinuousSlider.tsx` · `DiscreteSlider.tsx` | O valor escolhido era `text-5xl font-black text-dourado`; passa a `.display-numero` a branco-cinza. Pista e marcador deixam de ser dourados. Halos de 16px fora. |
| `shared/StepTitle.tsx` | Título do passo passa a vir da escala (`.display-secao` / `.display-pagina`) em vez de `text-2xl` solto. |
| `shared/SlideWrapper.tsx` · `QuizProgress.tsx` | **Coluna centrada `max-w-lg`.** Ver defeito (d) na §3. |
| `shared/Toast.tsx` | Classe Tailwind inválida corrigida — ver defeito (c). |
| `shared/BodyDiagram.tsx` · `BodyTypeCard.tsx` · `WaterGlass.tsx` · `RefazerQuestionarioButton.tsx` | Seleção deixa de ser dourada e passa à convenção do `BigOptionCard` (branco-cinza). |
| `steps/Step01Sexo.tsx` · `Step03Objetivo.tsx` · `Step14Email.tsx` | Cartões, badges e caixas de consentimento: dourado → branco-cinza. |
| `steps/Step15Analise.tsx` · `Step16Resultado.tsx` | Títulos passam à escala. O cadeado do plano fechado deixa de ser dourado. |
| `steps/Step17Paywall.tsx` | O maior. O CTA de checkout era **dourado com halo de 32px**; passa a `.btn-primario`. Lavagem dourada de fundo, gradiente castanho `rgba(16,11,0)`, badge a 0.28em — fora. Os ✓ de "já funciona" passam a verde. |
| `app/[locale]/questionario/page.tsx` | Ecrã de questionário desativado, que ficara na gramática antiga. |

**Dourado que ficou, porque é mesmo recompensa:** o selo de poupança do plano
anual, e o visto que marca o plano como gerado no passo 15.

### Bloco 3 — `/planos`, `/historias`, `/perguntas` (commit `ebc31d6`)

Medido antes e depois — cores à mão / `style={{}}` / `fontFamily` / `fontSize`:

| Página | Antes | Depois |
|---|---|---|
| `/planos` | 25 / 42 / 10 / 9 | **0 / 2 / 0 / 0** |
| `/historias` | 31 / 78 / 26 / 20 | **0 / 2 / 0 / 0** |
| `/perguntas` | 5 / 52 / 18 / 0 | **0 / 2 / 0 / 0** |

Os 2 `style={{}}` que sobram em cada uma são o `transform: rotate()` do
acordeão e o `overflow` do `AnimatePresence` — valores dinâmicos, não cor.

**Tinhas razão sobre o `/historias`.** A conversão por script da Fase E trocou
valores de cor e mais nada: a página continuava com peso 900, maiúsculas,
linhas douradas em itálico com `textShadow` de 80px, uma vinheta, halos
vermelhos por baixo de cada botão, e fundos de cartão (`rgba(10,10,14)`,
`rgba(8,8,12)`) **mais escuros que `--color-fundo`**. Perdeu 500 linhas.

Decisões concretas:
- **`/planos`, Regra 2:** só o cartão destacado leva brasa; os outros dois
  passam a botão de contorno. Três botões cheios lado a lado eram três acentos
  a competir.
- **`/planos`, Regra 3:** o preço passa a `.display-numero`. Numa página de
  preços, o preço é o número.
- **`/perguntas`:** removida a linha dourada de progresso de scroll fixa à
  esquerda do ecrã — decoração pura, em movimento permanente.
- **`/historias`:** os números de marca de água (5.5rem, dourado a 4%) passam a
  `.display-ordinal`, como os passos da landing.

### Bloco 4 — Área autenticada (commit `6e3d6cb`)

O `AuthButton` — o botão principal de **todos** os ecrãs de autenticação — era
dourado. Entrar e criar conta são ações; passa a `.btn-primario`.

O resto do dourado desta área foi separado em três:

| Categoria | O que é | Para onde foi |
|---|---|---|
| **Recompensa** | `WonDiscountCard` | **Fica dourado.** Não lhe toquei. |
| **Confirmação** | "guardado", requisitos de password cumpridos, ícone de sucesso, topo do medidor de força | **Verde**, que já é confirmação no sistema |
| **Nem uma nem outra** | links inline, caixas de seleção, hovers do menu, spinner, label do campo em foco | **Escada de cinzentos** |

Dois selos diziam "brevemente" **a dourado** — a cor da recompensa a anunciar
exatamente o contrário, uma funcionalidade que não existe. Passaram a
`.selo-futuro` + `.bloco-futuro`.

`AccountCard` e `AuthCard` largaram sombras pretas de 60px: a profundidade
neste sistema vem da escada de superfícies. O título de cartão ad-hoc repetido
em sete ficheiros de `/conta` passa a `.display-cartao` — os cartões da conta
passam a ter títulos como os cartões do resto do produto.

`AuthLayout` perdeu duas lavagens radiais decorativas e uma animação
`forge-ember-pulse` em loop infinito **sobre um elemento vazio**.

### Bloco 5 — Roleta e emails (commit `1de09a4`)

**Roleta — só o visual, a mecânica não foi tocada.** Estava quase toda no
sistema (Fase D). A mudança que interessa: a percentagem ganha passa a
`.display-numero`. É o número que a F2 tinha listado como o único da Regra 3
ainda em falta no produto. O fundo do modal era `bg-black/75` enquanto todos os
outros overlays usam o token do fundo.

**Emails — ver defeito (e) na §3.**

### Bloco 6 — Varrimento de coerência (este commit)

- **Os três cartões do hero da landing saíram.** Era a §5.1 do teu prompt
  (*"APROVO A REMOÇÃO … Remove-os"*) e tinha-me escapado: a landing não estava
  no âmbito de nenhum dos seis blocos e só dei por isso ao atualizar o ficheiro
  de estado. Diziam "A tua semana", "Séries e repetições" e "O que fica de
  fora", ao lado de um bloco que mostra as três com o número. Com eles saíram
  dois ícones que ficaram órfãos. **A coluna direita do hero passa a ser só o
  `<PlanoExemplo>`** — e como esses cartões eram a razão principal de ela ficar
  ~200px mais alta que a esquerda (§2.2 do ficheiro de estado), a tua dúvida
  nº 1 da F2 provavelmente resolve-se sozinha. Confirma no browser antes de eu
  mexer no `items-center`.
- **Metadados da landing** — ver defeito (f) na §3. É o mais importante da fase.
- `src/app/page.tsx` (a página de raiz, o **primeiro** ecrã de qualquer
  visitante) estava inteira na gramática antiga: gradiente radial, dourado
  escrito à mão em 8 sítios, `font-black`, tracking a 0.25em, e handlers de
  `onMouseEnter`/`onMouseLeave` a mexer em estilos inline. Convertida.
- `LegalPageShell` e `LegalTable` — o **chrome** das páginas legais (os textos
  legais não foram tocados). Lavagem dourada, título fora da escala, dourado nos
  cabeçalhos de tabela e no botão "voltar ao topo".
- **Sistema de fios paralelo eliminado.** `border-aco/40|30|25|20|15|10` andava
  em 11 ficheiros a fazer o trabalho de `--color-linha` e `--color-linha-forte`,
  com opacidades escolhidas ficheiro a ficheiro. Normalizado.
- **Os componentes de `features/plan/` não tinham passado por nenhum bloco.**
  `PlanCard`, `PlanWeek`, `QuizPlanTeaser` e `GeneratePlanButton` são o que a
  pessoa vê na `/conta` e no fim do questionário, e usavam dourado em tudo:
  etiqueta de versão, marcadores de lista, número de volume, títulos de secção,
  e o botão de gerar plano. O plano é conteúdo — a recompensa foi o momento de
  o desbloquear, não cada linha lá dentro. Convertidos, mais o `AvatarInitials`,
  as notas de `/login` e `/redefinir-password`, e o chrome dourado dentro das
  páginas legais (marcadores, links e o aviso de documento incompleto).
- Ecrãs de indisponibilidade (`/planos` fechada, `/manutencao`) e os três
  wrappers de página com `fontFamily` inline redundante — o `body` é Barlow
  desde a Fase B.

---

## 2. Como apliquei as quatro regras

**Regra 1 — cada cor significa uma coisa.** Foi o trabalho principal da fase, e
é mensurável: **sobram 10 usos de dourado em todo o `src/` fora do admin, e os
10 são recompensa** — a roleta (aro, eixo, linha de prémios, percentagem
ganha), os dois selos de poupança, o cartão de desconto ganho e o visto que
marca o plano como gerado. O dourado estava a fazer **cinco** trabalhos
diferentes: marcar seleção (sexo,
tipo de corpo, objetivo, áreas de foco, consentimentos, idioma ativo), colorir
valores de slider, encher um copo de água, pintar botões de ação (paywall,
autenticação) e anunciar funcionalidades que não existem. Passou a fazer **um**:
recompensa. Sobra em quatro sítios, todos legítimos — selo de poupança, código
da roleta, percentagem ganha, visto do plano gerado — mais o anel de foco, que é
convenção do sistema desde a Fase B (`globals.css`).

**Regra 2 — um acento por ecrã.** O caso mais visível foi o `/planos`: três
cartões, três botões cheios. Agora só o destacado leva brasa. No paywall e nos
ecrãs de autenticação, o botão de ação deixou de ser dourado e passou a ser o
único objeto a brasa do ecrã.

**Regra 3 — números sobredimensionados.** Aplicada onde há números reais que a
pessoa escolhe ou ganha: valor dos sliders (idade, dias, minutos, água), preço
em `/planos`, percentagem de desconto na roleta e no cartão da conta. **Não
inventei números para ter onde aplicar a regra** — a contagem de exercícios
excluídos continua a ser o único número calculado nas páginas de marketing.

**Regra 4 — divulgação progressiva.** Os acordeões de `/planos`, `/perguntas` e
`/historias` ficaram, pela mesma razão declarada na F2 (conteúdo de consulta,
não conteúdo principal). O que corrigi foi a acessibilidade: o acordeão do
`/planos` e o do `/historias` não anunciavam se estavam abertos — agora têm
`aria-expanded` e `aria-controls`.

---

## 3. Defeitos reais encontrados a converter

**(a) `.lang-btn` era uma classe morta.** Referenciada no `LanguageSwitcher`,
nunca definida em lado nenhum.

**(b) 🔴 Quatro strings em português fora do `next-intl`, no `MobileNav`.**
Três `aria-label` (anunciadas em português por leitores de ecrã em `/en` e
`/es`) e o cabeçalho **visível** "Idioma", que qualquer visitante inglês ou
espanhol via em português no meio do menu.

**(c) 🔴 O `Toast` do questionário não tinha fundo nenhum.** A classe era
`bg-dourado/10/95` — duplo modificador de opacidade, que o Tailwind descarta em
silêncio. O toast aparecia sobre o conteúdo com borda e sem superfície.

**(d) 🔴 O questionário não tinha `max-width` em lado nenhum.** Em desktop, os
17 passos esticavam de ponta a ponta do ecrã com 20px de margem — título,
sliders, cartões de opção e CTA. Era o *"é onde alinhamentos partem"* do teu
prompt, e não era só nos sliders: era o questionário inteiro.

**(e) 🔴 O Aço morto sobreviveu nos emails.** O cartão de email tinha fundo
`#0B0B0D` (um quase-preto que não é token) com borda `rgba(74,74,77,0.35)` —
que é **`#4A4A4D`**, o cinzento que reprovava WCAG AA a 2.31:1 e que saiu da
paleta a 2026-09-04. Sobreviveu porque `scripts/contraste.mjs` não lê os emails.

**(f) 🔴🔴 Os metadados da landing.** O achado mais valioso da fase.

A landing era a **única** página de marketing sem `generateMetadata`, por isso
herdava os metadados da raiz:

> **Título:** "Black Forge — Forja o teu corpo"
> **Descrição:** "Treino de calistenia e estilo militar, com acompanhamento por
> IA. Para quem leva a sério."

Três violações de regras em vigor, na descrição que o Google mostra e que é
partilhada nas redes sociais:

1. **A modalidade está nos metadados** — o `CLAUDE.md` e o teu prompt da F3
   dizem literalmente que calistenia e treino militar *"saem do hero, taglines e
   metadados"*.
2. **"com acompanhamento por IA"** — o coach **não existe**. É a mesma família
   de defeito que o `BF-EOS.md` cataloga como a pior da auditoria de 2026-08-28
   (*"an 'AI Coach' described as available 24/7"*), e contraria a regra de que
   nada entra em presente do indicativo antes de estar `VERIFIED`.
3. **Servia em português nas três locales.**

Corrigido com `generateMetadata` na landing, usando a copy do hero **que já
estava aprovada nas três línguas** (`hero.valueProp` e `hero.descBase`) — não
escrevi marketing novo. A descrição de fallback da raiz também deixou de
mencionar a modalidade e a IA.

**(g) 🔴 O toast do paywall transbordava a 390px.** `whitespace-nowrap` com um
texto de 68–74 caracteres nas três locales, centrado com `left-1/2` e
`-translate-x-1/2`: a ~520px de largura, saía do ecrã pelos dois lados.

**(h) Um ramo de código morto no `PlanCard` do paywall.** O ternário
`selected && isYearly ? A : selected ? B : C` tinha **A e B idênticos** —
alguém quis distinguir o cartão anual e as duas metades acabaram iguais.

---

## 4. 🔴 O VARRIMENTO DE i18N QUE PEDISTE

> *"é a segunda vez em duas fases que apanhas português hardcoded fora do
> next-intl a vazar para /en e /es. Acrescenta um varrimento explícito por esse
> padrão ao Bloco 6 — quero saber quantos casos existem no site todo, incluindo
> aria-labels."*

**Método.** Duas redes independentes sobre todos os `.tsx` de `src/`:
1. Atributos visíveis ou anunciados com string literal: `aria-label`, `alt`,
   `title`, `placeholder`, `aria-description`.
2. Texto literal entre tags JSX.
Deteção por acentuação portuguesa **mais** uma lista de palavras PT comuns sem
acento (voltar, fechar, idioma, guardar, …), para não deixar passar o que não
leva acento. Comentários excluídos.

### O resultado

| Superfície | Casos | Veredito |
|---|---:|---|
| **Site público (3 locales)** | **0** | ✅ limpo, depois das correções desta fase |
| **Admin (`/admin`)** | **61** | ⚪ **não é defeito** — ver abaixo |
| Placeholders de imagem | 2 | ⚠️ deliberado, decisão tua — ver abaixo |

**O público está a zero.** Os casos que existiam foram todos corrigidos nesta
fase: os 4 do `MobileNav`, o `aria-label="Voltar"` da barra de progresso do
questionário, e os `"Mito"` / `"Realidade"` de cada cartão de mito do
`/perguntas` (visíveis, em português, em `/en` e `/es`) mais o `aria-label` da
navegação de categorias da FAQ.

**Os 61 do admin não contam, e confirmei porquê:** o admin não está sob
`[locale]`, é `/admin`, e **tem zero ocorrências de `useTranslations` ou
`getTranslations`** — nunca foi ligado ao `next-intl`. É português por desenho,
para ti. Se um dia quiseres o admin traduzido, a lista dos 61 está identificada
ficheiro a ficheiro e pode ser regenerada a qualquer momento.

**Os 2 restantes são os `ImagemEmFalta`:** o texto do briefing dentro de cada
placeholder (e no seu `aria-label`) está em português nas três locales. É
andaime, não conteúdo — desaparece quando as imagens entrarem —, e traduzi-lo
punha briefings de fotografia dentro do ficheiro de copy do produto. **Decisão
tua; a minha recomendação é deixar como está.**

### O que este varrimento também mostrou

O `Modal.tsx` vive em `src/features/auth/components/` mas **só é usado pelo
admin** (`QuizResponseModal`, `ConfirmDialog`, `UserModal`). Nenhuma página
pública o importa. Está na pasta errada — não o movi, porque movimentação de
ficheiros exige aviso, e este é o aviso.

---

## 5. Lista numerada de imagens em falta — atualizada

As 5 da F2 mantêm-se exatamente como estavam (§5 do relatório da F2). Esta fase
acrescenta **uma**:

### 6 — `/historias` · secção "Founding members", acima do CTA

- **Mostra:** duas ou três pessoas de idades visivelmente diferentes, em planos
  **muito próximos** — mãos, antebraços, um ombro, um pé apoiado. **Sem rosto
  identificável**, e é deliberado: os nove perfis desta página são arquétipos
  declarados, e um rosto concreto empurra a página para testemunho, que é
  precisamente o que este produto já teve de remover uma vez.
- **Contexto:** casa ou rua. Chão, uma parede, um tapete.
- **Emoção:** pausa. Entre séries, não no esforço.
- **Proporção / dimensões:** `21 / 9` · **1680 × 720**
- **Tipo:** fotografia
- **Porquê aqui:** o `/historias` são nove secções de texto seguidas — é a
  página mais plana do produto — e esta é a secção onde a decisão acontece.

**Total: 6 imagens.** Duas de banda larga (1 e 6), quatro a `5/3` no
`/como-funciona` (2 a 5), das quais uma é captura de interface (3). Entre as
seis: dois homens, duas mulheres, um par sem rosto e uma captura; três décadas
representadas. **A 3 e a 6 continuam a poder ser feitas por último** — a 3 só
depois de existir um plano gerado numa conta real.

---

## 6. Estado de cada peça (vocabulário BF-EOS)

| Peça | Estado |
|---|---|
| `MobileNav` + `LanguageSwitcher` convertidos | `APPLIED` |
| Questionário (17 passos + chrome) convertido | `APPLIED` |
| `/planos`, `/historias`, `/perguntas` convertidas | `APPLIED` |
| Área autenticada (auth + `/conta`) convertida | `APPLIED` |
| Roleta (visual) e paleta dos emails | `APPLIED` |
| Página de raiz e chrome legal convertidos | `APPLIED` |
| **Português hardcoded ausente de `/en` e `/es`** | **`VERIFIED`** — `curl` às três locales, em cada bloco |
| **Zero dourado/vermelho à mão no HTML servido** | **`VERIFIED`** — `curl` a `/planos`, `/historias`, `/perguntas`, `/login`, `/registo`, questionário |
| **Metadados da landing corretos nas 3 locales** | **`VERIFIED`** — `curl`: descrição certa por locale, zero "militar"/"calistenia"/"por IA" |
| **Layout do email sem cores mortas** | **`VERIFIED`** — layout renderizado, tabelas equilibradas, zero `#4A4A4D`/`#0B0B0D` |
| Como **parece**, e a 390px | **`BLOCKED(on dono)`** — nenhuma sessão da Fase F teve browser |
| Emails num cliente real | **`BLOCKED(on dono)`** — sem `RESEND_API_KEY`, nunca foi enviado nenhum |

---

## 7. Gates

| Gate | Base | Agora | |
|---|---|---|---|
| `npm run build` | PASS | **PASS** | 84/84 páginas |
| `npx tsc --noEmit` | PASS | **PASS** | exit 0, zero `any` novos |
| `npm run lint` | 13 erros | **13 erros** | **delta 0** — os mesmos pré-existentes |
| `node scripts/contraste.mjs` | exit 0 | **exit 0** | 0 FALHA; 9 cores distintas, 831 usos |
| Paridade pt/en/es | 1128 | **1134 / 1134 / 1134** | +6 chaves nas três |
| Teste de fumo | — | **40 rotas** | 3 locales × 13 rotas + raiz; os 4 "307" são os slugs legais a redirecionar por locale, correto |

---

## 8. O que preciso que verifiques no browser, por ordem da minha dúvida

1. **O questionário em desktop, agora com coluna centrada.** É a mudança
   estrutural maior desta fase e a que menos consigo prever sem ver: escolhi
   `max-w-lg` (512px). Se ficar estreito para os cartões de opção, é uma linha
   no `SlideWrapper` e no `QuizProgress`.
2. **Os títulos do questionário em Barlow Condensed.** Passaram de Barlow
   (fonte de produto) para a condensada da marca, para ficarem como os títulos
   de todas as outras páginas. É a decisão mais discutível do Bloco 2 — se
   achares que o questionário deve ler como app e não como marca, reverte-se
   num ficheiro (`StepTitle.tsx`).
3. **Os sliders (passos 2, 6, 8, 9, 12).** O número passou de dourado 48px a
   branco-cinza `.display-numero`. Confirma que continua a dominar o ecrã e que
   a unidade por baixo não ficou pequena de mais.
4. **O `/historias` inteiro.** Perdeu 500 linhas e toda a camada de itálicos
   dourados, halos e vinheta. É a página que mais mudou — quero saber se ficou
   sóbria ou se ficou vazia.
5. **O `MobileNav` a 390px** (continua da lista da F2) e o novo toast do paywall
   nessa largura.
6. **Os ecrãs de autenticação com o botão a brasa** em vez de dourado.
7. **A roleta**, que continua por confirmar desde a Fase D — agora com a
   percentagem a `.display-numero`.

---

## 9. As quatro decisões — TOMADAS E EXECUTADAS

O dono respondeu às quatro no fim da F3. Todas foram executadas no commit
final desta fase.

| # | Decisão | O que foi feito |
|---|---|---|
| **9.1** | **`eyebrow-dourado`: remover.** *"Dourado é recompensa, eyebrow não é."* | A classe saiu do `globals.css` e os 6 usos passaram a `.eyebrow` simples: hero da landing, passo 15, passo 16, roleta e duas no `QuizPlanTeaser`. |
| **9.2** | **Partículas de brasa do passo 15: remover.** *"O CLAUDE.md é a regra mais recente; o globals.css é resto da direção antiga."* | `AnalysisEmbers.tsx` apagado, e com ele os keyframes `forge-spark` e `forge-ember-pulse`. O ecrã de análise perdeu as três camadas de `z-index` que só existiam para as acomodar. **O produto passa a ter zero animações em loop infinito.** |
| **9.3** | **`ScoreGauge.tsx`: apagar.** | Apagado. Estava órfão desde a Fase D — zero importações. |
| **9.4** | **Chaves `cards.*`: apagar.** | 6 chaves × 3 locales removidas. Paridade volta a **1128 / 1128 / 1128**. |

> **Nota sobre o `globals.css`.** O ficheiro tinha um comentário a abençoar
> explicitamente as partículas (*"ali o movimento É o conteúdo"*), escrito na
> Fase B. Foi substituído por um que regista a decisão contrária e a sua razão,
> para ninguém as repor a partir do comentário antigo.

**O dourado no produto, no fim de tudo:** 10 usos fora do admin, todos
recompensa — a roleta (aro, eixo, linha de prémios, percentagem ganha), os dois
selos de poupança, o cartão de desconto ganho, e o visto que marca o plano como
gerado. `text-dourado` desceu de **102** usos medidos no início da sessão para
**40** (a maioria dos quais no admin).

## 10. Handover para o outro programador

- **`src/components/ui/FlagIcons.tsx` é novo.** As bandeiras e a lista `LOCALES`
  saíram do `MobileNav` e do `LanguageSwitcher`; quem editar bandeiras edita ali.
- **`border-aco/40|30|25|20|15|10` já não existe fora do admin.** Os fios são
  `border-linha` e `border-linha-forte`. Quem escrever `border-aco/25` cria um
  segundo sistema de fios outra vez.
- **`AuthButton` já não aceita cor própria** — é `.btn .btn-primario` e herda o
  estado desativado do sistema. O `variant` do `StepCTA` continua a ser aceite e
  ignorado, como antes.
- **`StepTitle` mudou de fonte**, não só de tamanho: passa a Barlow Condensed
  via `.display`.
- **`SlideWrapper` e `QuizProgress` impõem `max-w-lg`.** Um passo que precise de
  mais largura tem de a pedir explicitamente.
- **`src/app/[locale]/page.tsx` passou a exportar `generateMetadata`** e a
  importar `Metadata`. As chaves novas são `hero.meta.title` e
  `hero.meta.description`.
- **O `Modal.tsx` de `features/auth/` só é usado pelo admin.** Está na pasta
  errada. Não foi movido.
- **Chaves novas nesta fase (6 × 3 locales):** `nav.openMenu`, `nav.closeMenu`,
  `nav.menuLabel`, `nav.language`, `quiz.progress.back`, `faqPage.mythLabel`,
  `faqPage.realLabel`, `faqPage.navAriaLabel`, `hero.meta.*`.

---

## 11. O que NÃO foi tocado

Textos legais · `src/lib/pricing.ts` · a ordem e o número de secções de todas as
páginas · o gerador de planos e o catálogo de exercícios · a estrutura de dados
do questionário · a **mecânica** da roleta · `quiz.step03.*`, `quiz.step16.*` e
`plan.*` (onde "militar" descreve a modalidade escolhida) · o admin · coach,
registo alimentar e dashboard · merge para `main`.

**Zero dados inventados, zero prova social, zero estado de interface fabricado.**
Procurei explicitamente pelo padrão que a F2 apanhou — percentagens literais em
JSX, barras de progresso com valores fixos, palavras como "online"/"ativo
agora"/"utilizadores"/"satisfação" — e **não encontrei mais nenhum caso**. A
única coisa que parecia prova social, a chave `quiz.step01.socialProof`, diz
*"Sem compromissos. Sem cartão de crédito."* — é uma linha de tranquilização
verdadeira, com um nome de chave enganador.

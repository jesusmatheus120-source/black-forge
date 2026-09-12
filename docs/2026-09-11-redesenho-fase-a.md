# Redesenho — FASE A: análise e proposta

**Data:** 2026-09-11
**Modo:** `AUDIT` + `BFPD` — zero alterações a código. O único ficheiro criado é este.
**Branch:** `feat/redesenho-nova-direcao`, criada a partir de `main` em `1e1a43a`.
**Objeto:** o briefing de redesenho completo (nova direção de produto, novo tom, novo visual).
**Método:** leitura do briefing e dos dois documentos de visão, leitura integral de
`globals.css`, `layout.tsx`, landing, `QuizShell` e passos 15–18, roleta completa,
`pricing.ts`, `Navbar`/`Footer`; grep exaustivo de hex, tipografia e vocabulário de tom
sobre as 1196 chaves de `messages/pt.json`; cálculo WCAG das cores propostas antes de as
propor. O grafo do Graphify não foi usado como prova — só grep, conforme o BF-EOS.

---

## 0. Três coisas que precisam de decisão tua antes da Fase B

### 0.1 Havia trabalho por commitar no `main` — e toca precisamente na roleta

Quando abri a sessão, o `main` tinha **6 ficheiros modificados e não commitados**:

```
 M src/app/[locale]/conta/page.tsx
 M src/app/[locale]/layout.tsx
 M src/features/wheel/components/AutoOpenWheelModal.tsx
 M src/features/wheel/components/DiscountWheel.tsx
 M src/features/wheel/components/WheelAutoOpen.tsx
 M src/features/wheel/components/WheelModal.tsx
```

Não fui eu. É trabalho teu de uma sessão anterior, ou do outro programador. E **já resolve
parcialmente dois dos três problemas da roleta que me pedes na secção 6 do briefing**:

| Problema do briefing | O que o trabalho por commitar já faz |
|---|---|
| 1. Aparece demasiadas vezes | Tira o `WheelAutoOpen` do layout de locale (onde aparecia em **todas** as páginas) e monta-o só em `/conta`. Acrescenta `sessionStorage` para não reabrir depois de fechado. Acrescenta a verificação de quem já rodou. |
| 2. Não diz o que se pode ganhar | Os segmentos passam a mostrar `5%` / `10%` / `15%` e as cores deixam de ser três cinzentos indistinguíveis. |
| 3. A revelação não comunica | Não mexido. |

Levei estas alterações comigo para a branch (`git switch -c` mantém a árvore de trabalho),
por isso **nada se perdeu**. Mas preciso de saber:

- São para manter? Se sim, faço delas o primeiro commit da branch, isoladas e identificadas
  como não-minhas, para o histórico ficar honesto.
- Ou foi uma experiência para deitar fora?

Enquanto não disseres, não lhes toco nem as commito.

> **Nota de handover (BF-EOS, git discipline):** se o outro programador tem isto em curso,
> esta branch vai colidir com o trabalho dele na roleta. Vale um aviso antes da Fase D.

### 0.2 O briefing diz que "os segmentos da roda estão vazios" — já não estão

Estavam, no último commit de `main`. Deixaram de estar no trabalho por commitar acima.
Digo-o para não te entregar na Fase D uma coisa já feita como se fosse minha.

### 0.3 Autonomia vs. as paragens de fase

Escreveste duas coisas que puxam em sentidos diferentes: o documento manda parar cinco
vezes e explica porquê ("vais produzir mais do que eu consigo rever"); a tua última linha
dá-me autonomia total.

Resolvo assim, e diz-me se preferes de outra maneira: **paro aqui**, porque a Fase A é a
única cujo produto é uma *decisão de identidade* — aplicar uma direção visual ao site
inteiro sem tu a teres visto é exatamente o erro que o documento tenta evitar. Nas fases
B a E uso a autonomia dentro de cada fase sem te perguntar por cada detalhe.

Se responderes só **"avança"**, corro B→E de seguida sem mais paragens, e entrego tudo com
o relatório final. Se preferires manter as paragens, também corro assim.

---

## 1. Estado base medido (para haver com que comparar)

Gates corridos hoje, nesta árvore de trabalho, antes de qualquer alteração:

| Gate | Resultado |
|---|---|
| `npm run build` | **PASS** (exit 0) |
| `npx tsc --noEmit` | **PASS** (exit 0) |
| `npm run lint` | **13 erros** — os mesmos 13 pré-existentes. É esta a linha de base do delta 0. |
| `node scripts/contraste.mjs` | **PASS** (exit 0) — 21 cores de texto, 865 usos, 0 em FALHA |
| Paridade pt/en/es | **PASS** — 1133 chaves em cada ficheiro (1196 folhas contando entradas de array) |

Medições de código:

| Medida | Valor |
|---|---|
| Ficheiros `.tsx` em `src/` | 161 |
| Ficheiros que referem uma fonte Barlow | **26** (16%) |
| Cores hex de 6 dígitos distintas em `src/` | **77** |
| Dourados distintos | **8** (`#D4A017`×126, `#D4A12A`×48, `#C9A84C`×34, `#E0B33A`×8, `#B88A12`×4, `#F1BF00`×2, `#F0D060`×2, `#8D6115`×1) |
| Fundos quase-pretos distintos | 18 |
| Animações `@keyframes` em `globals.css` | 9 — **7 em loop infinito** |
| Ficheiros com `framer-motion` | 34 |
| Ficheiros com `uppercase` | 67 |
| `border-radius` em uso | `rounded-full`×87, `2xl`×64, `xl`×49, `lg`×27, `sm`×6, `3xl`×6, `md`×2, `[2rem]`×1 — e **zero na landing** |
| Chaves de copy afetadas por vocabulário de tom | **52** (fiz o meu levantamento; o documento de 29/08 dizia 33) |

---

## 2. O diagnóstico visual — a leitura que me pediste

### 2.1 O problema não é "escuro demais". É que está construído como um cartaz.

Isto é o que encontrei, e é a coisa mais útil que tenho para te dizer nesta fase.

O site não está mal desenhado. Está desenhado segundo a **gramática de um cartaz**, quando
o que precisa é da gramática de um **produto**. São linguagens diferentes, com regras
diferentes, e quase tudo o que te faz sentir "underground" vem de aplicar a primeira onde
devia estar a segunda.

Um cartaz tem uma mensagem, vê-se a três metros, e tudo nele existe para impressionar num
segundo: tipografia monumental, alto contraste, textura, atmosfera. Um produto tem muitas
mensagens em sequência, vê-se a quarenta centímetros durante minutos, e tudo nele existe
para **orientar**: superfícies, hierarquia, espaço, estados.

Seis sintomas concretos, todos medidos no código:

**a) A tipografia é um monumento que não diz nada.**
No hero, `DISCIPLINA / SUPERAÇÃO / EVOLUÇÃO` ocupa `clamp(2rem, min(9vw,14vh), 7.6rem)` em
Barlow Condensed 900 maiúsculas — é o maior objeto do primeiro ecrã. E está marcado
`aria-hidden="true"`, ou seja, **o próprio código admite que é decoração**. O `<h1>` real, a
única frase que explica o que isto é, está por baixo a `clamp(1.5rem, 2.6vw, 2.1rem)` — um
terço do tamanho. O olho apanha primeiro a coisa que menos informa.

**b) A profundidade é feita com luz colorida, não com superfícies.**
Só o hero tem seis camadas de gradiente radial (`forge floor`, neblina lateral, emblema,
eco do emblema, partículas, vinheta), mais três halos na coluna direita. Nenhum cartão do
site é um *plano* — é sempre preto com um brilho por trás. Software moderno faz profundidade
com **níveis de luminosidade**, não com glow. Esta é, sozinha, a mudança que mais altera a
perceção.

**c) Sete animações em loop infinito.**
`forge-spark`, `forge-dust`, `forge-ember-pulse`, `forge-title-glow`, `forge-stat-pulse`,
`forge-icon-glow`, `forge-scroll-bounce` — todas `infinite`. Movimento permanente é o sinal
mais forte de "site", não de "produto". Software anima **transições**; nunca anima em
repouso. Além disso, nenhuma delas respeita `prefers-reduced-motion` — só a roleta o faz.

**d) Há dois produtos visuais dentro do mesmo repositório.**

| | Landing / páginas de marketing | Questionário |
|---|---|---|
| Fonte | Barlow Condensed, maiúsculas | **Arial** (sistema) |
| Cantos | zero raio | `rounded-2xl` |
| Fundo | `#050507` | `#050505` |
| Dourado | `#D4A12A` | `#D4A017` |
| Texto | `#F4F2EC` | `#F5F5F5` |
| Caixa | MAIÚSCULAS com `letter-spacing` 0.1–0.34em | frase normal |

E a `/conta` é um terceiro: `bg-onix` (`#0E0E10`). São três pretos diferentes nas três
superfícies principais do produto. Um utilizador não sabe nomear isto, mas sente-o — é o
sinal de fricção nº 10 do BFPD, "the page feels generic / built by different teams".

**Nota importante:** o questionário — o ecrã mais importante do funil, 18 passos, o sítio
onde alguém decide pagar — corre inteiro em **Arial**. Não é uma escolha; é o resto do
template inicial do Next.js (`body { font-family: Arial }` em `globals.css:32`), que o
BFPD já tinha assinalado como `NOT VERIFIED` quanto a ser intencional. Não é.

**e) O ar está a ser gasto em atmosfera em vez de em respiração.**
A coluna de informação do hero tem seis blocos (tag, monumento, h1, slogan, descrição, CTAs)
separados por `gap-3` / `gap-4` — 12 a 16 px. Ao mesmo tempo, o ecrã inteiro é `min-h-screen`
com nove camadas de fundo. Ou seja: há muitíssimo espaço na página e quase nenhum **entre
as coisas que é preciso ler**. Densidade comunica "ainda tens muito para aqui passar";
ar comunica "já decidimos por ti o que importa".

**f) A fotografia comunica ginásio, não produto.**
`atleta.png` (1,9 MB) é o objeto com mais peso visual do primeiro ecrã. O que ele diz é
"este sítio é sobre corpos". Mas o que vendes é **alguém que trata do resto** — e disso não
há uma única imagem no site inteiro.

### 2.2 Como é que um produto parece tecnológico e acessível sem perder intensidade

Sete alavancas, por ordem de impacto. Nenhuma delas é "clarear e arredondar".

**1. Elevação em vez de brilho.** Três níveis de superfície com luminosidade real, separados
por fios de 1px a `rgba(255,255,255,0.07)`. Um cartão passa a ser uma coisa que está *à
frente* da página, não uma coisa com luz atrás. É a mudança com maior retorno e a mais
barata de aplicar, porque é tokens.

**2. Ar com ritmo.** Escala de 4px, e uma regra de secção: 96–128 px de separação vertical
em desktop, 64–80 px em mobile, sempre a mesma. Dentro de um bloco, 8/12/16/24. Hoje os
espaçamentos são ad hoc — nenhum vem de uma escala.

**3. Uma coisa por ecrã.** No hero: um eyebrow, uma frase que diz o que é, um CTA primário,
uma prova. O monumento sai. O segundo CTA passa a link de texto. Três cartões flutuantes,
o carrossel do método e os highlights não podem estar todos no mesmo ecrã do CTA principal.

**4. Mostrar o produto, não o ginásio.** Esta é a alavanca "tecnológico" mais forte e não
custa uma sessão fotográfica: em vez de uma foto de atleta, mostrar **a semana de treino
real a ser renderizada** — os nomes verdadeiros do catálogo de 44 exercícios, séries e
repetições verdadeiras, e o chip da exclusão por lesão ("joelho → agachamento substituído por
box squat"). Comunica software *e* prova, no mesmo objeto, a afirmação mais forte e mais
verificável que o produto tem. O componente para isto já existe (`PlanWeek`, `QuizPlanTeaser`).

**5. Movimento que se justifica.** Zero loops infinitos. Movimento só em três sítios:
entrada de secção (um fade-up de 200–300 ms, uma vez), mudança de estado (seleção, hover,
foco) e as duas cerimónias (análise e roleta). `prefers-reduced-motion` respeitado em todo
o lado, não só na roleta.

**6. Duas funções tipográficas, não uma.** Barlow Condensed é uma fonte de cartaz: excelente
para o wordmark, para eyebrows e para números grandes; má para um parágrafo a 15px e péssima
para um label a 10px com 0.3em de tracking (que é como está em dezenas de sítios). A
condensada fica como **fonte de marca**; o **Barlow normal** — já carregado, custo zero —
passa a ser a fonte de produto: corpo, botões, labels, formulários, questionário inteiro.

**7. O dourado desce de posto.** Dourado sobre preto quase absoluto, com glow, é o elemento
mais "metal underground" que o site tem. Mas não o quero deitar fora: quero-o **reservado**.
Ver §3.3.

### 2.3 Referências conceptuais

Descrevo-as porque é o raciocínio que interessa, não a lista:

- **Aplicações de dados fisiológicos (Whoop, Oura).** Fundos quase pretos mas *estratificados*:
  a informação está em cartões que se distinguem do fundo por luminosidade, nunca por brilho.
  Um acento por estado, e o dado — não a fotografia — é o herói do ecrã. É o modelo mais
  próximo do que o Black Forge quer ser.
- **Ferramentas de trabalho escuras (Linear, Vercel).** Interface inteira construída com
  elevação e fios de 1px, zero glow, corpo de texto a 14–15px em peso normal. A intensidade
  vem da contenção: quando tudo é calmo, uma única cor forte manda no ecrã.
- **Páginas de produto da Apple (Fitness+, Watch).** Escuras, quentes, mas com uma quantidade
  de ar vertical que parece exagerada em desktop e é exatamente o que faz parecer caro. Uma
  mensagem por ecrã, sempre.
- **Produtos de treino que mostram software (Form, Tonal, Zwift).** O primeiro ecrã mostra a
  *interface a funcionar*, e a fotografia aparece depois, como prova de contexto.
- **O contra-exemplo, para nomear o que estamos a deixar:** marcas de suplementos e de
  ginásios de cave — preto absoluto, condensada em maiúsculas, vermelho saturado, textura de
  metal, palavras como "beast" e "no excuses". É reconhecível, é forte, e fecha o público
  exatamente como disseste.

**A intensidade não se perde, muda de fonte.** Passa a vir de: contraste de escala (um número
enorme contra muito texto pequeno e calmo), do vermelho usado uma vez por ecrã e a sério, de
copy curta e direta, e de uma fotografia em low-key com grão, usada uma ou duas vezes.
Nunca de preto sobre preto, glow ou maiúsculas a gritar.

---

## 3. Proposta concreta — paleta

### 3.1 O que mudo e porquê

Não proponho cores de marca novas. Proponho **acabar a paleta**: o que falta não são cores,
são **níveis de superfície**. É isso que separa "cartaz" de "produto".

```css
/* Superfícies — a escada de elevação que hoje não existe */
--color-base            #0A0A0C   /* fundo de página */
--color-superficie      #121216   /* cartões, painéis */
--color-superficie-alta #1B1B21   /* modais, estado selecionado, barras fixas */
--color-linha           rgba(255,255,255,0.07)
--color-linha-forte     rgba(255,255,255,0.14)

/* Texto — inalterado, já é AA e já está verificado */
--color-branco-cinza  #F4F2EC
--color-aco-claro     #9A9AA2
--color-aco           #8A8A8F

/* Ação e estado */
--color-brasa         #D62828   /* ação: botões, bordas, ícones. Inalterado */
--color-brasa-texto   #EF4444   /* texto de erro pequeno. Inalterado */
--color-dourado       #D4A12A   /* ver 3.3 — muda de função, não de valor */
--color-verde         #22C55E   /* NOVO: já está em 7 sítios como hex órfão */
```

Sobre o `#0A0A0C` em vez do `#050505`/`#050507` atual: é uma diferença de cinco pontos de
luminosidade que ninguém consegue nomear, mas que muda a leitura. Preto absoluto não tem
onde assentar uma sombra nem onde distinguir um plano — obriga a compensar com glow, que é
exatamente o que queremos tirar. Um preto ligeiramente levantado dá base a três níveis de
superfície e deixa de precisar de luz colorida para criar profundidade. (Bónus prático: em
ecrãs OLED, preto absoluto ao lado de superfícies escuras produz *smearing* no scroll.)

### 3.2 O teto da escada de elevação é `#1B1B21`, e isso é medido

Levantar os fundos baixa os rácios de contraste. Calculei antes de propor:

| Cor de texto | sobre `#0A0A0C` | sobre `#121216` | sobre `#1B1B21` | sobre `#22222A` |
|---|---:|---:|---:|---:|
| `#F4F2EC` branco-cinza | 17.67 | 16.69 | 15.31 | 14.10 |
| `#D4A12A` dourado | 8.41 | 7.95 | 7.29 | 6.71 |
| `#9A9AA2` aço-claro | 7.08 | 6.69 | 6.14 | 5.65 |
| `#8A8A8F` aço | 5.76 | 5.44 | **4.99** | 4.60 |
| `#EF4444` brasa-texto | 5.26 | 4.97 | **4.55** | **4.20 ✗** |
| `#22C55E` verde | 8.68 | 8.20 | 7.52 | 6.93 |

**Conclusão dura:** a escada pode ir até `#1B1B21` com tudo a passar AA, e **nem um degrau
acima**. A `#22222A` o texto de erro cai para 4.20:1 e reprova. Se algum dia precisarmos de
uma superfície mais clara, o `brasa-texto` tem de ser reformulado primeiro. Fica registado
para não ser redescoberto.

### 3.3 O dourado: desce de posto, não sai

O dourado **mantém o valor** `#D4A12A` e passa a ter uma regra de uso:

> O dourado marca o que foi **conquistado ou desbloqueado**: a roleta, o código de desconto,
> o plano quando deixa de estar bloqueado, os selos de periodicidade. Não é a cor da
> interface.

Hoje é o contrário — o dourado é o acento por defeito de tudo (eyebrows, bordas de cartão,
ícones, barras de progresso, divisórias, números de passo). Quando tudo é dourado, nada é
precioso, e o efeito acumulado é metálico e pesado. Com esta regra, o dourado volta a
significar alguma coisa e o "underground" desaparece sem perder a cor da marca.

A hierarquia de acento passa a ser: **brasa** para ação (um por ecrã), **branco-cinza** para
ênfase, **dourado** para recompensa, **verde** para confirmação.

### 3.4 Uma falha de contraste que o gate atual não vê

O script mede texto contra os fundos de página. Não mede texto sobre **botões coloridos**.
O CTA primário da landing é `bg-brasa` + `text-branco-cinza` a `text-sm` (14px) `font-black`
— 14px a bold **não** conta como texto grande (o limiar é 18.66px). O rácio real:

| Texto sobre `#D62828` | Rácio |
|---|---:|
| `#F4F2EC` (atual) | **4.47 ✗** |
| `#FFFFFF` | **5.01 ✓** |

Falha por 0,03. É o botão principal do produto. **Proponho `#FFFFFF` no texto sobre brasa**
e estender o `scripts/contraste.mjs` para também medir os pares texto-sobre-botão. Sem isso,
o gate continua a dizer PASS sobre um CTA que reprova.

### 3.5 O que isto obriga a fazer ao gate

`scripts/contraste.mjs` tem os fundos **fixos no código** (`#050505`, `#141416`, `#1A1A1A`).
Se a paleta mudar e o script não, **o gate passa a mentir**. Na Fase B, a atualização do
`FUNDOS` entra no mesmo commit que a mudança de tokens — nunca depois.

---

## 4. Proposta concreta — tipografia

### 4.1 A decisão

**Mantenho Barlow Condensed, mas só como fonte de marca.** Não proponho fonte nova: nenhuma
das candidatas óbvias (Inter, Geist, IBM Plex) acrescenta o suficiente para justificar uma
mudança de identidade *e* uma mudança de posicionamento na mesma sessão — seria arriscar as
duas ao mesmo tempo. E o Barlow normal, que já está carregado e é da mesma família, resolve
99% do problema com zero custo e coerência garantida.

| Papel | Fonte | Onde |
|---|---|---|
| **Marca** | Barlow Condensed 800/900 | wordmark, títulos de secção, números grandes, eyebrows |
| **Produto** | Barlow 400/500/600/700 | corpo, botões, labels, formulários, questionário inteiro, `/conta`, admin |

Duas regras que vêm com isto:

1. **Maiúsculas só em eyebrows** (labels de 10–11px) e no wordmark. Botões, títulos de cartão
   e itens de lista passam a caixa de frase. Hoje há `uppercase` em 67 ficheiros.
2. **`letter-spacing` acima de 0.15em só em eyebrows.** Os 0.34em do `hero.tag` e os 0.3em
   espalhados por labels tornam o texto mais difícil de ler, que é o oposto de "acessível".

### 4.2 Como se aplica sem partir 161 componentes

O risco é real: mudar a fonte base muda métricas (altura-x, largura média, altura de linha)
em todo o lado ao mesmo tempo. Barlow é mais estreita que Arial — texto que hoje ocupa duas
linhas pode passar a uma, e vice-versa; alinhamentos verticais e alturas fixas partem-se.

Por camadas, e mostro-te entre cada uma:

1. **Camada 1 (Fase B):** `body { font-family: var(--font-barlow) }` em `globals.css` — uma
   linha, e é a correção do resto do template do Next. Aplica-se a **duas ou três páginas
   apenas**, como pedes: proponho **landing + questionário** (os dois extremos do problema,
   e o par que prova que os dois sistemas visuais passam a ser um).
2. **Camada 2 (Fase B, depois de aprovares):** varrer as declarações inline de
   `fontFamily: 'var(--font-barlow-condensed)'` que deixarem de fazer sentido.
3. **Camada 3 (Fase E):** o resto do site, página a página, com verificação visual tua.

---

## 5. Proposta concreta — as 15 cores órfãs (H-4) e as outras 62

O H-4 na `AUDITORIA.md` fala de 15 cores. O número real de hex distintos em `src/` é **77**.
A diferença é que o H-4 só contou cores de *texto*; as outras são fundos e bordas.

E o diagnóstico do H-4 estava a fazer a pergunta errada. Dizia: *"convertê-las a classes
obrigaria a inventar tokens para cores que a paleta não define"*. Não obriga — porque **a
maioria destas cores não são cores novas, são quase-duplicados dos tokens que já existem**.

| Grupo | Hex encontrados | Destino |
|---|---|---|
| Dourados | `#D4A017`(126) `#C9A84C`(34) `#E0B33A`(8) `#B88A12`(4) `#F1BF00` `#F0D060` `#8D6115` | **colapsam em `--color-dourado`** + dois estados (`hover`, `active`) |
| Brancos | `#F5F5F5`(38) `#D4D0C8`(23) `#D6D4CD` `#E8E6E0` `#E2E0DA` `#C8C6C0` `#D0CEC8` | **colapsam em `--color-branco-cinza`** |
| Cinzentos de texto | `#B8B8B8`(22) `#B3B3B3`(8) `#A8A8B0`(7) `#A0A0A8` `#C8C8D0` `#9A9898` `#8E8E96` `#7A7A7D` | **colapsam em `--color-aco-claro`** |
| Vermelhos | `#C8102E`(8) `#C0392B` `#E53935` `#C62828` `#B82020` | **colapsam em `--color-brasa`** + estados |
| Fundos | 18 quase-pretos (`#050505` … `#0E0E10`) | **colapsam nos 3 níveis de elevação** |
| Bordas/superfícies | `#1E1E1E` `#1C1C1C` `#333333` `#2A2A2E` `#181818` `#151515` `#2E2E2E` | **colapsam em `--color-linha` / `linha-forte`** |
| Verde | `#22C55E`(16) `#0D1F0D` `#006600` `#0B1A0D` | **`--color-verde` novo** + fundo derivado |
| Marcas externas | `#4285F4` `#EA4335` `#FBBC05` `#34A853` (Google), `#012169` `#AA151B` (bandeiras) | **ficam como estão** — são cores de terceiros, não da paleta |
| Âmbar de análise | `#E5691A` `#110E00` `#0C0900` `#1A1200` `#1A140B` | derivados do dourado → `color-mix()` sobre o token |

**Resultado esperado:** de 77 hex distintos para **~12 tokens + 6 cores de terceiros**. É o
que torna possível qualquer mudança futura de marca sem editar 77 valores à mão — e é
exatamente o que a análise de 28/08 identificou como pré-condição.

**Sinal de perigo para handover (BF-EOS):** `--color-aco` já mudou de valor uma vez
(`#4A4A4D` → `#8A8A8F`) sem erro de compilação a avisar. Vai voltar a acontecer aqui, em
307 usos de `text-aco`. Qualquer branch em curso vê as cores mudarem em silêncio.

---

## 6. Imagens

### 6.1 O que já não serve

| Ficheiro | Peso | Veredito |
|---|---:|---|
| `public/images/atleta.png` | **1,9 MB** | **Muda de lugar, não sai.** É o elemento LCP do hero e diz "este site é sobre corpos" quando a promessa é "alguém trata do resto". Além disso, 1,9 MB de PNG no primeiro ecrã é um problema de performance por si só — deve ser WebP/AVIF, ~200 KB. |
| `public/images/disciplina.jpg` | 46 KB | **Sai.** É o pilar cuja palavra deixa de ser o tom da marca, e uma foto chamada "disciplina" é, por construção, genérica. |
| `public/images/calistenia.jpg` `forca.jpg` `resistencia.jpg` | 119/107/72 KB | **Saem da landing como grelha de pilares.** Como conjunto, são "fotografia de ambiente para uma modalidade" — definem o produto pelo que ele *é*, quando o novo posicionamento o define pelo que ele *faz por ti*. Podem voltar, mais pequenas, em `/como-funciona`, onde descrevem conteúdo real. |
| `public/logo.png` | **548 KB** | **Fica, mas não como papel de parede.** Hoje é usado três vezes no hero como cenário (opacidade 0.085/0.055/0.028, com `sepia` + `hue-rotate` + `blur`). Isso é gramática de cartaz. Mantém-se como marca na navbar e no footer, e devia ser SVG ou um PNG de 20 KB. |

### 6.2 O que passa a ocupar o espaço — e não é fotografia

**A grelha dos quatro pilares passa a ser interface, não fotografia.** Quatro painéis que
mostram o produto a funcionar, renderizados em HTML (zero ficheiros novos, zero risco de
parecerem conteúdo real inventado):

1. **A semana** — a grelha de 7 dias com os nomes reais do catálogo de exercícios.
2. **A exclusão por lesão** — o antes/depois: `Agachamento` riscado, `Box squat` a substituir,
   com a etiqueta "porque indicaste: joelho". É a afirmação mais forte que tens.
3. **A prescrição** — séries × repetições × descanso, e como muda com o objetivo.
4. **O que vem a seguir** — o coach, marcado como futuro (ver §7.3).

### 6.3 Onde é preciso fotografia nova — briefing exato

Crio o espaço no layout e deixo-o vazio com uma nota `[IMAGEM EM FALTA]` visível em
desenvolvimento — **nunca um placeholder que possa passar por conteúdo real**.

**Imagem 1 — hero secundário (substitui o peso emocional do `atleta.png`)**
- *Enquadramento:* plano médio, horizontal, o sujeito descentrado à direita, dois terços de
  espaço negativo à esquerda para o texto assentar.
- *Quem:* homem, 35–45 anos, constituição normal — **não** um atleta definido. Barba por
  fazer, t-shirt simples, sem marca visível. Alguém que se reconhece ao espelho.
- *Luz:* uma só fonte, lateral, dura, vinda de uma janela. Sombras profundas, sem fill.
  Low-key, temperatura fria a puxar para neutro — **não** o laranja de ginásio.
- *Contexto:* casa ou pátio. Chão, uma parede, nada de equipamento. Uma barra de porta no
  máximo.
- *Emoção:* entre séries. A recuperar, não a esforçar-se. Olhar para baixo ou fora de câmara.
  **Não** determinação, **não** grito, **não** olhar para a lente.
- *Porquê:* a promessa é alívio. A foto tem de mostrar alguém a quem já tiraram peso de cima,
  não alguém a provar que aguenta.

**Imagem 2 — `/historias`, uma só, no topo**
- *Enquadramento:* vertical ou quadrada, muito próximo, parcial — mãos, antebraços, nuca.
  Sem rosto identificável.
- *Porquê sem rosto:* os nove perfis são arquétipos declarados ("talvez te revejas"). Um
  rosto concreto empurra para testemunho, e testemunhos fabricados já saíram daqui uma vez.
- *Luz:* idem, dura e lateral. Grão visível.

**Imagem 3 — `/como-funciona`, sequência de três**
- Três fotos do mesmo sujeito e do mesmo sítio, em momentos diferentes do dia (manhã cedo,
  fim de tarde, noite). Mesma luz, mesmo enquadramento, mesma roupa.
- *Porquê:* ilustra "o plano encaixa na tua vida" sem uma palavra — e é a única coisa que a
  fotografia faz melhor do que a interface.

**Regra transversal:** nenhuma das imagens pode conter texto, números, marcas, ou qualquer
coisa que se leia como dado. E nenhuma legenda pode sugerir que é um cliente real.

---

## 7. Levantamento de copy

### 7.1 Âmbito em números

| Secção | Chaves | No âmbito? |
|---|---:|---|
| `hero` `cards` `how` `method` `footer` `nav` | 53 | **sim** — reescrita quase total |
| `howItWorks` | 118 | **sim** |
| `pricingPage` | 83 | **sim** (exceto valores, que vêm de `pricing.ts`) |
| `stories` | 119 | **sim** — os nove arquétipos, reescritos |
| `faqPage` | 116 | **sim** |
| `quiz` (passos 1–18) | 235 | **sim, com exceções** — ver 7.4 |
| `auth` | 155 | **parcial** — ~12 chaves de tom (taglines, quotes, subtítulos) |
| `email` | 49 | **sim** |
| `wheel` | 13 | **sim** |
| `legal` | 92 | **NÃO TOCAR** — limite 8.1 do briefing |
| `plan` | 157 | **NÃO TOCAR** — catálogo de exercícios, limite 8.6 |
| `unsubscribe` `maintenance` | 6 | menor |

**Total no âmbito: ~947 chaves × 3 idiomas.** Estimo que ~380 a 450 mudem texto de facto.
É a maior fase de longe, e é por isso que a Fase C merece a sua própria paragem.

### 7.2 As 43 chaves de tom explícito (o meu levantamento)

O documento de 29/08 identificou 33. Encontrei **52 chaves** com vocabulário de tom, das
quais **9 não se tocam** (modalidade escolhida pelo utilizador + legal) e **43 mudam**:

**Landing (9):** `hero.tag` · `hero.title1` · `hero.title2` · `hero.valueProp` ·
`hero.slogan2` · `hero.descDiscipline` · `method.p0` · `method.p3` · `footer.tagline`

**`/como-funciona` (3):** `howItWorks.meta.description` · `howItWorks.whatIs.p3` ·
`howItWorks.forWho.c5`

**`/planos` (5):** `pricingPage.meta.description` · `pricingPage.faq.a2` ·
`pricingPage.methodPillars.title` · `pricingPage.finalCta.title` · `pricingPage.finalCta.l1`

**`/historias` (9):** `stories.founding.p1` · `stories.profiles.noDisciplineTitle` ·
`noDisciplineBody` · `noDisciplineClosing` · `stories.values.disciplineTitle` ·
`disciplineBody` · `stories.principles.disciplineTitle` · `disciplineBody` ·
`stories.finalCta.sub1`

**`/perguntas` (9):** `faqPage.m1a` · `m2q` · `m2a` · `m3q` · `m3a` · `myth2myth` ·
`myth2real` · `myth5myth` · `myth5real`

**Autenticação e conta (7):** `auth.login.tagline` · `auth.login.quote` ·
`auth.registo.tagline` · `auth.recuperarPassword.tagline` · `auth.redefinirPassword.tagline` ·
`auth.verificarEmail.tagline` · `auth.conta.headerSubtitulo` ("O teu quartel-general")

**Email (1):** `email.weekly.preheader` ("Sem desculpas. É treinar.")

**As 9 que NÃO se tocam:** `quiz.step03.military_aesthetics` · `quiz.step03.discipline` ·
`quiz.step17.goalLabel.{military_aesthetics,discipline}` ·
`quiz.step17.goalStrategy.{military_aesthetics,discipline}` · `legal.terms.sections[6]` ·
`legal.privacy.sections[9]` · `legal.privacy.sections[12]`

> **Correção a 2026-09-12:** depois da renumeração do questionário (o passo do
> compromisso saiu, 15–18 passaram a 14–17), os rótulos de objetivo estão em
> **`quiz.step16.*`**. `quiz.step17` é agora o **paywall**. As chaves a não
> tocar são `quiz.step03.*`, `quiz.step16.*` e `plan.*`.

### 7.3 A estrutura que resolve a tensão central

Há uma tensão real no briefing, e vale a pena nomeá-la antes de escrever uma linha:
**o coach passa a ser o produto, e o coach não existe.** Se toda a copy do coach vai em
futuro, o que é que a landing *afirma* no presente?

A resposta já está escrita no teu próprio site. A `/planos` tem exatamente a estrutura certa:

- `pricingPage.included` — "O QUE JÁ FUNCIONA / Incluído desde o primeiro dia"
- `pricingPage.soon` — "EM DESENVOLVIMENTO / A caminho antes do lançamento", com a nota:
  *"Estas três funcionalidades ainda não existem. São condição de lançamento."*

**Proponho que esta estrutura passe a ser a espinha do site inteiro**, em vez de se inventar
uma nova. Cada superfície diz, por esta ordem:

1. **O que já é verdade** (e é forte): um plano construído a partir das tuas respostas, que
   exclui o que te pode magoar. Isto é verificável e é melhor argumento do que "IA".
2. **Para onde isto vai** (e é honesto): o coach com quem falas, marcado como futuro, com a
   condição de lançamento dita em voz alta.

Isto dá-te uma landing que vende a direção sem mentir sobre o presente, e evita a quarta
ocorrência do padrão que já corrigiste três vezes.

**Marcação visual do que é futuro** (a tua pergunta 9.4): três sinais em simultâneo, sempre
os três, nunca um só:
- um **selo** com a palavra "Em desenvolvimento" (não "Em breve" — "em breve" é uma promessa
  de data que não podemos cumprir);
- **superfície rebaixada** — `--color-base` em vez de `--color-superficie`, sem borda
  iluminada, texto em `aco` em vez de `branco-cinza`;
- **zero interatividade** — sem link, sem hover, sem cursor de ponteiro. É a lição do E-7.

### 7.4 Princípios de escrita, traduzidos em regras verificáveis

- **Tempo verbal:** presente só para o que está `VERIFIED`. Coach, registo alimentar,
  dashboard e pagamentos sempre em futuro ou condicional.
- **Nenhum CTA aponta para o que não existe.** Verificável por grep no fim da fase.
- **Sem emojis.** Há pelo menos 8 hoje: `quiz.step18.toastPaymentsSoon` ("🔒") e os ícones
  dos cartões de perfil do passo 17 (🎯 ⚡ 📅 📍 💪 🎖️). Passam a SVG do mesmo conjunto.
- **Linguagem de utilizador.** "O joelho está a chatear", não "gestão de limitações físicas".
- **Uma frase por ideia.** Há parágrafos de seis linhas em `/como-funciona` e `/historias`
  que são seis frases de uma linha disfarçadas.
- **Sem números que não existam.** Sinalizo `pricingPage.finalCta.p1` — *"Milhares de pessoas
  procuram uma forma mais estruturada de treinar"* — como a única afirmação de escala que
  resta no site. Não é prova social sobre o Black Forge, mas é um número sem fonte. Sai.

---

## 8. Questionário

**18 passos, mantêm-se.** Não reabro isso, e não mexo na estrutura de dados nem no gerador.

### 8.1 Tom — o que soa a interrogatório

| Passo | Hoje | Problema |
|---|---|---|
| 01 | "Qual é o teu sexo?" | Primeira frase do funil, e é um formulário. |
| 04 | "Sê honesto — só assim conseguimos ajudar-te." | Pressupõe que vais mentir. |
| 08 | "Sê realista — a consistência é mais importante que a intensidade." | Corrige antes de responderes. |
| 14 | "Estás disposto a comprometer-te com o teu plano?" | É um juramento de lealdade a um plano que ainda não viste. |
| 12 | "A hidratação é parte essencial do teu progresso." | Voz de brochura. |
| progress | "A construir o teu perfil" / "A criar a tua estratégia" | Fala do sistema, não de ti. |

A direção: cada subtítulo passa a explicar **porque é que a pergunta existe** e o que muda
na resposta — que é, ao mesmo tempo, o antídoto para o sinal de fricção nº 11 do BFPD
("long forms without motivation").

### 8.2 Passo 16 — a animação de análise

**Não é tão falsa como o briefing assume, e isso é uma boa notícia.** Durante a animação
corre `generatePlanAction()` a sério (`Step16Analise.tsx:38`) — o plano é mesmo gerado ali.
O que é falso é a **checklist**: 6 itens genéricos em tempos fixos (400/1050/1700/2400/3100/
4000 ms) e um total fixo de 5200 ms, independentemente do que aconteceu.

**Proposta:** manter a cerimónia (ela tem valor — é o momento em que o utilizador sente que
alguém trabalhou), mas **ligar a checklist ao trabalho real**:

- os itens nomeiam o que está mesmo a acontecer, com os dados dele: *"A excluir exercícios
  incompatíveis com: joelho"*, *"A montar 4 dias × 40 minutos"*;
- o último item só aparece quando a `generatePlanAction` volta — a barra espera pelo trabalho
  em vez de fingir que ele demora 5,2 s;
- se o plano vier depressa, a animação encurta. Uma cerimónia honesta pode ser rápida.

### 8.3 Passo 17 — o "resultado personalizado" e o `readinessScore`

Duas coisas separadas, e a segunda é a mais grave.

**a) O texto.** `p1Template` interpola objetivo + dias + duração + estratégia, e a estratégia
vem de uma frase fixa por objetivo. Tens razão: duas pessoas com o mesmo objetivo leem quase
o mesmo. **Mas o ecrã já tem a solução montada e não a usa como devia** — o `QuizPlanTeaser`
está lá em baixo, com as contagens reais do plano gerado. Proposta: **inverter o ecrã**.
O plano real (dias, exercícios, minutos, exclusões por lesão) sobe para o topo e passa a ser
o resultado; a prosa desce e encolhe. Concreto vence abstrato, e aqui o concreto já existe.

**b) O `readinessScore`.** É `compromisso × 0.5 + frequência × 0.5`, com
`Math.min(97, Math.max(55, …))`. O clamp é a parte desonesta: **não há resposta possível que
produza um número mau**. Está apresentado como "Nível de preparação" num mostrador, o que
lhe dá ar de medição. Não é uma medição — é um reflexo de duas respostas que a pessoa acabou
de dar.

**Três opções, por ordem da minha preferência:**

1. **Substituir por factos** (recomendada). Fora o mostrador, entra o que é verdade e
   verificável: `4 dias × 40 min = 2h40 por semana` · `23 exercícios selecionados de 44` ·
   `7 exercícios excluídos pela limitação no joelho`. Mais interessante, impossível de
   contestar, e diz alguma coisa diferente a cada pessoa.
2. **Manter o mostrador, dizer o que ele é.** Deixa de ser "Nível de preparação" e passa a
   "O teu ponto de partida", com uma linha por baixo: *"Combina o que disseste sobre o teu
   compromisso com os dias que tens disponíveis. Não é uma avaliação física."* Tirar o clamp.
3. **Remover e não substituir.** Mais rápido, mas perde um momento de recompensa no sítio
   onde o BFPD diz que eles fazem falta.

### 8.4 Perguntas que ganham ou perdem peso com o coach

Tu levantaste isto e a resposta é sim, mas com cuidado:

- **Passo 12 (água)** e **passo 13 (obstáculos)** hoje não alimentam o gerador de regras —
  são material de conversa. Com o coach, passam a ter destino. **Não os mexo agora**, mas o
  subtítulo pode deixar de prometer que influenciam o plano de treino, porque não influenciam.
- **Alimentação:** o briefing sugere que perguntas alimentares ganhem peso. **Recomendo
  esperar.** Acrescentar campos alimentares hoje é alargar recolha de dados de saúde sem que
  exista o tratamento que os justifica — e a Decisão 6 de 29/08 diz que o perfil de saúde
  contínuo precisa de DPIA e de base legal nova antes de existir. Uma pergunta nova sobre
  alimentação exige aprovação tua e, provavelmente, texto legal — que é limite 8.1.

---

## 9. Roleta

### 9.1 Problema 1 — aparece demasiadas vezes

**Causa-raiz, verificada:** no último commit de `main`, o `WheelAutoOpen` está montado em
`src/app/[locale]/layout.tsx` — ou seja, **em todas as páginas de todos os locales**. E o
`AutoOpenWheelModal` não persistia o estado de "fechado" de forma nenhuma. Fechar não
significava nada.

O trabalho por commitar (§0.1) já corrige as duas partes piores: passa para `/conta` e grava
em `sessionStorage`. **O que falta:** `sessionStorage` morre quando se fecha o separador — na
visita seguinte a roleta volta a interromper. Para alguém que ainda não decidiu rodar, isso
continua a ser insistência.

**Proposta:** `localStorage` em vez de `sessionStorage` (fechar = fechado para sempre neste
browser), mantendo as verificações de servidor que já existem (já rodou / já tem código do
funil). A versão durável — uma coluna `wheel_dismissed_at` em `profiles` — exige migração, e
migrações são ação tua; fica proposta, não feita.

### 9.2 Problema 2 — não diz o que se pode ganhar

Parcialmente resolvido no trabalho por commitar. **O que falta:** os escalões só se veem na
roda depois de se olhar com atenção. Falta dizê-lo em texto, **antes** do botão: "Três
prémios possíveis: 5%, 10% ou 15%." E os cinco segmentos de 5% são `#25252A` — quase o fundo
— o que faz a roda parecer, à primeira vista, maioritariamente vazia. Numa cerimónia de
recompensa, a roda tem de parecer valiosa antes de rodar.

### 9.3 Problema 3 — a revelação não comunica

É o que está por fazer, e concordo que é o mais importante. Hoje: a roda para, e aparece uma
caixa pequena por baixo com o texto. **Nada liga o sítio onde a roda parou ao resultado.**
O ponteiro está no topo, o segmento vencedor não é marcado, não há batida de silêncio, e
depois de ganhar o utilizador fica sem acção seguinte além do ✕.

**Proposta, pela régua do BFPD ("alguém quereria gravar este momento?"):**

1. **Desaceleração com sensação de peso** — a roda abranda e "encaixa" no segmento, com um
   pequeno recuo elástico. Hoje é uma curva única de 3,5 s.
2. **O segmento vencedor marca-se** — ilumina, o resto da roda escurece. Quem olha percebe
   onde parou sem ler nada.
3. **Uma batida de silêncio** (300 ms) antes do número aparecer. A pausa é metade do efeito.
4. **O número em grande**, em dourado — que é exatamente para isto que o dourado passa a
   servir (§3.3).
5. **Código com botão de copiar** e confirmação ("Copiado!"), que já existe em `/conta`.
6. **Uma ação seguinte clara**, e honesta: o desconto não é resgatável enquanto não houver
   Stripe, portanto o CTA não pode ser "Usar agora". Fica "Ver os planos" + a linha que já
   existe em `auth.conta.descontoNota`.
7. **`prefers-reduced-motion`** já é respeitado aqui — manter, e estender o mesmo cuidado às
   novas animações.

Tudo isto é CSS/estado; nenhuma alteração ao servidor, aos pesos (`WHEEL_WEIGHTS`) nem à
geração do código.

---

## 10. Riscos

| # | Risco | Gravidade | Mitigação |
|---|---|---|---|
| R1 | Trabalho por commitar de outra pessoa na árvore, na roleta | **Alta** | Decisão tua antes da Fase B (§0.1). Aviso ao outro programador antes da Fase D. |
| R2 | Mudar o **valor** de tokens (`aco`, fundos) não dá erro de compilação — muda 307+ usos em silêncio | **Alta** | Já aconteceu a 04/09. Diff ficheiro a ficheiro, e `contraste.mjs` corrido a cada bloco. |
| R3 | `contraste.mjs` tem os fundos fixos no código — muda-se a paleta e **o gate passa a mentir** | **Alta** | Fundos do script atualizados no **mesmo commit** que os tokens. |
| R4 | O gate não mede texto sobre botões coloridos — o CTA primário está a 4.47:1 hoje | **Média** | Estender o script (§3.4). |
| R5 | `body { font-family }` muda métricas em 161 componentes de uma vez | **Alta** | Três camadas, com paragem tua entre elas (§4.2). |
| R6 | ~400 chaves × 3 idiomas — deriva de paridade e tradução por máquina no pt | **Alta** | Script de paridade a correr em cada bloco; PT escrito primeiro e aprovado por ti antes de en/es. |
| R7 | Tocar sem querer em `legal.*`, `plan.*` ou nas chaves de modalidade do quiz | **Alta** | Lista explícita de chaves proibidas, verificada por diff no fim de cada fase. |
| R8 | Remover animações pode partir layouts que dependem de estados `animate` | Média | Remoção por ficheiro, build entre cada. |
| R9 | Sem suite de testes, tudo assenta em build + tsc + lint + contraste + olhos teus | **Alta** | Checklist manual por fase, e estados honestos: nada fica `VERIFIED` sem tu veres. |
| R10 | Âmbito. Isto são cinco sessões de trabalho, não uma | **Alta** | Paragens de fase. Se os créditos acabarem, o estado fica escrito e retoma-se. |
| R11 | A copy nova descrever o coach em presente por descuido | **Alta** | Grep final por vocabulário de presente nas chaves do coach; é a regra que já falhou três vezes. |

### Uma objeção que te devo, e que acaba a favor da tua decisão

O BFPD tem uma cláusula de honestidade estratégica: *"polish on the funnel is worth little
while the product behind the paywall does not exist"*. Pela letra, esta sessão é trabalho de
funil enquanto o P0 (o coach) continua por construir, e o site nunca foi sequer publicado.

Mas acho que a cláusula não se aplica aqui, por uma razão concreta: **o coach vai ser
construído em cima deste sistema visual**. Uma interface de chat é o ecrã mais exigente do
produto inteiro — bolhas, estados, streaming, histórico — e não se desenha bem em cima de
uma paleta com 77 hex e duas gramáticas visuais. Fazer o sistema primeiro é o que torna o
coach barato de construir. A ordem que escolheste está certa; queria só que ficasse escrito
*porquê*, para não voltar a ser discutido.

---

## 11. Plano das fases B a E

**FASE B — sistema visual.** Tokens de elevação e a colapsagem dos 77 hex; `--color-verde`;
Barlow no `body`; escala de espaçamento; componentes base (superfície, botão, eyebrow,
selo "em desenvolvimento"); `contraste.mjs` atualizado e estendido. Aplicado **apenas à
landing e ao questionário**. Gates + paragem.

**FASE C — copy.** PT primeiro, na ordem: landing → `/como-funciona` → `/planos` →
`/historias` → `/perguntas` → passos 16–18 → `/conta` e autenticação → emails → SEO/footer.
Entrego antes/depois em PT para leres. Só depois en/es. Gates + paragem.

**FASE D — questionário e roleta.** Tom dos 18 passos, visual coerente com a Fase B,
passos 16 e 17 refeitos, `readinessScore` decidido, roleta com as três correções.
Gates + paragem.

**FASE E — coerência final.** Resto do site na nova linguagem, varrimento do que é futuro
em todas as superfícies, `AUDITORIA.md` atualizada (H-4 fechado), relatório final.

---

## 12. Decisões que preciso de ti

| # | Decisão | A minha recomendação |
|---|---|---|
| D1 | O trabalho por commitar na roleta — manter ou deitar fora? | **Manter**, commitado à parte e identificado como não-meu |
| D2 | Corro B→E de seguida, ou paro em cada fase? | **Diz "avança" e corro tudo**; a paragem que importava era esta |
| D3 | Paleta: aceitas a escada de elevação `#0A0A0C` / `#121216` / `#1B1B21`? | Sim — é a mudança com maior retorno |
| D4 | Dourado desce a "recompensa", brasa fica como ação | Sim |
| D5 | Tipografia: Barlow Condensed = marca, Barlow = produto | Sim — sem fonte nova nesta sessão |
| D6 | `readinessScore` do passo 17: substituir por factos, relabelar, ou remover? | **Substituir por factos** (opção 1 do §8.3) |
| D7 | Fotografia nova: mando fazer, ou avanço só com interface e deixo os espaços marcados? | **Avanço com interface**; os espaços ficam marcados e a fotografia entra quando existir |
| D8 | `#FFFFFF` no texto sobre o botão brasa (corrige 4.47 → 5.01) | Sim |
| D9 | Aviso ao outro programador antes da Fase D? | Sim, e digo-te exatamente o que escrever |

---

## 13. Estados (vocabulário BF-EOS)

| Peça | Estado |
|---|---|
| Levantamento de copy, hex, tipografia e tom | `VERIFIED` — grep e contagem sobre a árvore em `1e1a43a` |
| Rácios de contraste das cores propostas | `VERIFIED` — calculados pela fórmula WCAG 2.1, não estimados |
| Gates de base (build, tsc, lint, contraste, paridade) | `VERIFIED` — corridos hoje nesta árvore |
| Direção visual, paleta, tipografia, imagens | `WRITTEN` — proposta neste documento, nada aplicado |
| Correções da roleta | `WRITTEN` (parcial, por outra pessoa) — §0.1 |
| Branch `feat/redesenho-nova-direcao` | `APPLIED` — criada, com a árvore de trabalho intacta |
| Verificação visual de qualquer ecrã | `NOT VERIFIED` — não tenho browser neste ambiente |
| Enquadramento legal de dados alimentares | `BLOCKED(on dono)` — ver §8.4 |

## 14. O que não consegui verificar neste ambiente

- **Nada visual.** Não corri o site nem tenho browser. Toda a leitura de hierarquia,
  espaçamento e peso visual vem do código e do CSS, não de pixels observados.
- **Comportamento real da roleta** ponta a ponta (precisa de sessão autenticada e de Supabase).
- **Se as imagens atuais são boas fotografias** — só sei o que os ficheiros pesam e onde são
  usados.
- **Se o Barlow Condensed carrega em todos os pesos declarados** em produção.
- **Métricas de conversão de qualquer espécie.** Não existem: zero deploys, zero utilizadores.
  Tudo o que digo sobre conversão neste documento é opinião estruturada, não medição — como
  o BFPD exige que se diga.

**Nenhum ficheiro de código foi alterado nesta fase.**

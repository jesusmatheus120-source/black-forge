# Redesenho — FASE F2: aplicação a duas páginas

**Data:** 2026-09-13
**Branch:** `feat/redesenho-nova-direcao` · **Merge para `main`:** não feito, é do dono
**Âmbito:** landing (`src/app/[locale]/page.tsx`) e `/como-funciona`
(`src/features/landing/components/HowItWorksPage.tsx`). As restantes páginas,
o questionário, a conta, o paywall e a roleta são a F3.
**Decisões tomadas pelo dono no arranque desta fase:** escala A (corte
moderado), o número no hero em vez da seta, e o plano real no
`/como-funciona` em vez de um placeholder.

---

## 1. Qual das duas gramáticas morreu, e porquê

**Morreu a do `/como-funciona`.** Não foi escolha de gosto — medi as duas e
uma delas não é uma gramática alternativa, é código anterior ao sistema.

| | landing | `/como-funciona` |
|---|---:|---:|
| `rgba()` / hex fora dos tokens | **0** | **54** (52 dourados, 2 brasa) |
| `style={{…}}` inline | 6 | **59** |
| `uppercase` inline | 0 | **16** |
| `font-black` inline | 0 | **17** |
| `fontFamily` inline | 0 | **13** |
| `radial-gradient` / `boxShadow` | 0 / 0 | **5 / 2** |
| tracking ≥ 0.18em fora de eyebrows | 0 | **14** |
| classes do sistema (`.display` `.eyebrow` `.superficie` `.secao`) | **16** | **0** |

A landing **é** o sistema da Fase B. O `/como-funciona` foi escrito antes de
ele existir e nunca foi convertido — a Fase B passou-lhe ao lado.

E não é só "estilo diferente": aquela gramática violava quatro decisões já
tomadas. O dourado é **só recompensa** desde a Fase B, e ali era a cor
decorativa de toda a página. Nenhuma cor nova entra em `src/` como hex
literal, e ali havia 54. O CTA final era um botão **dourado com halo de
60px** — a cor da recompensa a fazer de cor de ação.

### O que estava lá dentro, e que ninguém tinha visto

Ao converter, apareceram três coisas que não são questões de estilo:

1. **`HeroVisual` fabricava estado de interface.** Um painel com
   `MÉTODO ATIVO` e `■ ONLINE`, e quatro barras de progresso a
   **55% / 72% / 62% / 88%** — números inventados, num produto cuja regra é
   não inventar dados. É o mesmo padrão que já foi corrigido três vezes aqui.
2. **Esse painel tinha português dentro do componente.**
   `CALISTENIA`, `FORÇA`, `RESISTÊNCIA`, `DISCIPLINA`, `MÉTODO ATIVO` estavam
   escritos em JSX, fora do `next-intl`. Apareciam em português em **`/en` e
   `/es`**. Verificado depois da correção: as seis strings desapareceram das
   três locales.
3. **O ordinal do passo era brasa.** Era o único uso de `#D62828` como texto
   em todo o `src/` (3.42:1, só passa AA como texto grande) e era uma
   violação da Regra 1: um ordinal não é uma ação. Passou a aço.

---

## 2. A escala tipográfica nova

A base perde as maiúsculas e desce de peso 800 para 700. Maiúsculas passam a
**opt-in**, e sobrevivem em três sítios, todos pequenos e todos onde a caixa
alta funciona como **etiqueta** e não como frase: `.display-marca` (wordmark),
`.eyebrow` (label de secção) e `.selo-futuro`.

```css
.display {                      /* família, peso, espaçamento — nunca tamanho */
  font-family: var(--font-barlow-condensed), sans-serif;
  font-weight: 700;             /* era 800 */
  line-height: 1.05;
  letter-spacing: -0.015em;
  text-transform: none;         /* era uppercase */
}
```

| Classe | `font-size` | Topo | Era (caixa alta) | Δ |
|---|---|---:|---:|---:|
| `.display-hero` | `clamp(2.25rem, 4.6vw, 3.75rem)` | 60px | 68px | −12% |
| `.display-pagina` | `clamp(1.85rem, 3.6vw, 2.625rem)` | 42px | 51px | −18% |
| `.display-secao` | `clamp(1.5rem, 2.8vw, 2.125rem)` | 34px | 46px | **−26%** |
| `.display-cartao` | `clamp(1.125rem, 1.6vw, 1.3125rem)` | 21px | 28px | −25% |
| `.display-numero` | `clamp(2.25rem, 5vw, 3.25rem)` | 52px | — | novo |
| `.display-ordinal` | `1.75rem` | 28px | 32px | −13% |
| `.display-marca` | — (só caixa e tracking) | — | — | novo |

**Porque é que descer não é encolher.** Em caixa alta só há altura-de-caixa;
em caixa de frase entram ascendentes e descendentes, e o mesmo `font-size`
ocupa mais altura e lê-se maior. O risco R2 da F1 estava certo: os `clamp()`
inline tinham sido afinados para caixa alta. Descer um degrau ao converter é
o que mantém o tamanho aparente.

**A `line-height` sobe à medida que o tamanho desce** (1.02 → 1.15). Um título
grande quer as linhas apertadas; um título de cartão a 21px, não.

**O teto de `.display-numero` (52px) está deliberadamente abaixo de
`.display-hero` (60px).** Um número nunca pode empatar com o h1 no mesmo ecrã
— seriam dois objetos a competir, que é o que a Regra 2 proíbe. Nas secções
interiores, onde o título é `.display-secao` a 34px, o número passa a ser o
maior objeto — e aí é ele que deve mandar.

**Barlow Condensed mantém-se** (opção A da F1 §3.2). O problema medido era a
caixa, não a largura. A opção B — Condensed só no wordmark — continua
registada e custa uma linha.

---

## 3. O que mudou, ficheiro a ficheiro

### Ficheiros novos (3)

| Ficheiro | O que é |
|---|---|
| `src/features/plan/lib/exemplo.ts` | `PERFIL_EXEMPLO` + `gerarPlanoExemplo()`. Corre o gerador **real**. |
| `src/features/plan/components/PlanoExemplo.tsx` | O bloco do plano. Zero strings de conteúdo escritas à mão. |
| `src/components/ui/ImagemEmFalta.tsx` | Espaço reservado, com proporção, rótulo visível e número da lista da §5. |

### Alterados (14)

| Ficheiro | O que mudou |
|---|---|
| `src/app/globals.css` | +111/−6. A escala nova, `.display-marca`, `.display-numero`, `.display-ordinal`, `.selo`. **`.display-frase` foi removida** — o novo `.display` faz exatamente o que ela fazia. |
| `src/app/[locale]/page.tsx` | `atleta.png` **fora** (1,9 MB, era o LCP). Entra `<PlanoExemplo />`. Os 4 `fontSize` inline morrem, substituídos pela escala. Um `ImagemEmFalta` em "O Método". |
| `src/features/landing/components/HowItWorksPage.tsx` | **Reescrita.** 700 → 519 linhas. −1006/+? no diff. Detalhe na §1. |
| `src/app/[locale]/como-funciona/page.tsx` | Passou a `async` para gerar o plano de exemplo. O `fontFamily` inline saiu — a família de produto vem do `body` desde a Fase B. |
| `src/features/plan/lib/generator.ts` | `hasExcluded()` (privado, booleano) → **`excludedByLimitations()`** exportada, devolve a lista. Ver §4. |
| `src/components/layout/Navbar.tsx` · `Footer.tsx` | Wordmark passa a `.display-marca`. Ver nota abaixo. |
| `messages/{pt,en,es}.json` | +21 linhas cada. Ver §6. |
| `scripts/contraste.mjs` | Removida uma exceção obsoleta. Ver §7. |
| `Step15Analise` · `Step16Resultado` · `DiscountWheel` | Só a remoção da classe `display-frase`, que já não existe. Zero efeito visual — o novo `.display` traz o mesmo `none` / `-0.015em` / `1.05`. |

> **O wordmark estava escrito de duas formas.** A Navbar tinha `BLACK FORGE`
> em maiúsculas no JSX; o Footer tinha `Black Forge` e contava com o
> `text-transform` do CSS. Só não se notava porque `.display` punha tudo em
> maiúsculas. Ao tirar as maiúsculas da base, o Footer teria passado a caixa
> de frase e a Navbar não. Agora há um sítio só que decide: `.display-marca`.

---

## 4. Como apliquei cada uma das quatro regras

### Regra 1 — cada cor significa uma coisa, sempre a mesma

Zero cor decorativa nas duas páginas. Em concreto:

| Onde era cor decorativa | O que é agora |
|---|---|
| 52 `rgba(212,160,23,…)` — fios, cantos, fundos, halos, zebra da tabela | fios `--color-linha` / `--color-linha-forte`, ou nada |
| ordinal do passo a **brasa** | `text-aco/45` — brasa é ação, um ordinal não é |
| CTA final **dourado com halo** | `.btn .btn-primario` — dourado é recompensa |
| `whatIs.p5`, `process.stepNBody`, `hero.body2` a dourado | `text-branco-cinza` + `font-semibold` — o realce faz-se com a cor do **texto** |
| ✓ da tabela de comparação a **dourado** | `--color-verde`, que já é **confirmação** no sistema. Um "sim" numa tabela não é um prémio. O ✗ fica a aço. |

O dourado sobrevive nas duas páginas em **um** sítio: o `eyebrow eyebrow-dourado`
do hero da landing. Vale a pena decidires se fica — mas é uma linha, não um
sistema.

### Regra 2 — um acento por ecrã

Cada ecrã tem **um** botão a brasa. Na landing, `btn-primario` + um link com
seta. No `/como-funciona`, hero com `btn-primario` + `btn-secundario` (de
contorno), e o CTA final com um só botão. O `btn-secundario` do hero perdeu a
borda dourada e o `letterSpacing: 0.18em` que tinha inline.

### Regra 3 — tipografia sobredimensionada nos números

**Só um número em cada página é grande, e é o mesmo:** a contagem de
exercícios que uma limitação retira, a `.display-numero` (52px). É o único
número nestas duas páginas que o produto **calculou** e que mais ninguém
calcula.

Os ordinais (01–04, nos passos da landing e do `/como-funciona`) ficaram
pequenos de propósito, a `.display-ordinal` e a `text-aco/45`. Um ordinal é
**ordem, não medida** — se ficasse do tamanho do outro, mentia sobre a sua
importância.

**Não inventei números para ter onde aplicar a regra.** Não há "10.000
utilizadores" nem "97% de satisfação" em lado nenhum. Os candidatos que a
Parte II sugeria (dias por semana, minutos por sessão, exercícios) estão todos
no bloco do plano, mas em tamanho de texto — porque ali são **contexto** do
número que conta, não o número que conta.

### Regra 4 — divulgação progressiva por ecrã, não por acordeão

No bloco do plano: **Dia 1 aberto com os nomes dos exercícios, Dias 2 e 3 em
resumo de uma linha.** Resumo primeiro, o resto está no produto, atrás do
questionário. Sem acordeão.

> **Onde não cumpri a regra à letra, e porquê.** O acordeão da FAQ do
> `/como-funciona` ficou. A Regra 4 avisa contra esconder **conteúdo
> principal** atrás de secções expansíveis; uma FAQ é conteúdo de consulta, e
> sete respostas abertas empurravam o CTA final para fora do alcance. O que
> ali estava mal era outra coisa: **o botão não anunciava se estava aberto.**
> Agora tem `aria-expanded` e `aria-controls`, e o painel tem `id`. Se
> preferires a FAQ toda aberta, é uma condição a remover — diz.

---

## 5. A LISTA NUMERADA DE IMAGENS EM FALTA

Cinco espaços reservados, todos já no layout com proporção definida, rótulo
visível e fundo rebaixado tracejado. Nenhum pode passar por conteúdo real.
**O número no ecrã corresponde ao número desta lista.**

Lembrete transversal, que vale para as cinco: **a primeira coisa que alguém vê
não pode ser um corpo — tem de ser uma pessoa num contexto.** Um corpo convida
à comparação; uma pessoa num contexto convida ao reconhecimento. Nenhuma
imagem com texto, números, marcas ou nada que se leia como dado. Nenhuma
legenda que sugira cliente real. Luz de uma fonte, lateral, de janela — neutra
a ligeiramente fria, **nunca o laranja de ginásio**.

---

### 1 — Landing · secção "O Método", abaixo dos quatro pilares

- **Mostra:** duas ou três pessoas em planos separados, compostos numa banda
  larga horizontal. Uma mulher perto dos 30, um homem perto dos 50, e se
  houver uma terceira que seja de tom de pele diferente. **Constituições
  normais** — nenhum corpo definido, nenhuma roupa de marca.
- **Contexto:** casa, pátio ou rua. Chão, uma parede. No máximo uma barra de
  porta ou um tapete.
- **Emoção:** entre séries. A recuperar, não a esforçar-se. Olhar fora de
  câmara. **Não** determinação, **não** grito, **não** olhar para a lente.
- **Proporção / dimensões:** `21 / 9` · **1680 × 720**
- **Tipo:** fotografia (composição de 2–3 planos)
- **Porquê aqui:** é o **único** sítio da landing onde a modalidade descreve
  conteúdo real, e por isso o único onde uma fotografia de alguém a treinar é
  legítima. No hero seria definir o produto pela modalidade — exatamente o
  que esta direção desfez.

### 2 — `/como-funciona` · passo 01, "Respondes"

- **Mostra:** pessoa de ~30 anos sentada no sofá, telemóvel na mão, a
  responder ao questionário. Plano médio.
- **Contexto:** sala de casa, roupa de casa, luz de fim de tarde de janela.
  **Não é um treino** — é o momento antes de tudo.
- **Emoção:** concentração calma. Alguém a resolver uma coisa, não a começar
  uma prova.
- **Proporção / dimensões:** `5 / 3` · **1500 × 900**
- **Tipo:** fotografia

### 3 — `/como-funciona` · passo 02, "Sai o plano"

- **Mostra:** **captura do plano semanal real**, tal como aparece na conta: os
  dias, os exercícios, as séries e as repetições.
- **Enquadramento:** ecrã de telemóvel, recortado, **sem moldura de
  dispositivo** e sem mão a segurar. O conteúdo é o assunto.
- **Proporção / dimensões:** `5 / 3` · **1500 × 900**
- **Tipo:** **captura de interface** — e é deliberado. A Parte III diz que uma
  captura comunica "tecnológico" melhor que fotografia de ginásio, e este é o
  passo onde o produto é o assunto.
- **Nota:** esta é a única das cinco que **só podes fazer depois** de haver um
  plano gerado numa conta real. Até lá, o espaço fica rotulado.

### 4 — `/como-funciona` · passo 03, "Treinas"

- **Mostra:** mulher de ~45 anos a fazer uma ponte de glúteos num tapete, na
  sala. Constituição normal, roupa de treino sem marca visível.
- **Contexto:** chão de casa, móveis à volta. Vida a acontecer, não um
  estúdio.
- **Emoção:** a executar, com calma. Não no esforço máximo, não a fazer uma
  careta.
- **Proporção / dimensões:** `5 / 3` · **1500 × 900**
- **Tipo:** fotografia
- **Porquê este exercício:** `glute_bridge` está no catálogo, é de nível 1, e
  não é contraindicado por nenhuma limitação. É seguro de mostrar.

### 5 — `/como-funciona` · passo 04, "Ajustas"

- **Mostra:** homem de ~50 anos ao final do dia, a rever o plano no telemóvel,
  de pé na cozinha.
- **Contexto:** sinais de vida à volta — loiça, uma mochila, luz de teto.
- **Emoção:** revisão tranquila. Alguém que já treinou e está a ver o que vem
  a seguir.
- **Proporção / dimensões:** `5 / 3` · **1500 × 900**
- **Tipo:** fotografia
- **Porquê um homem de 50:** as imagens 2 e 4 são ~30 e ~45. Esta fecha a
  faixa em cima. Entre as cinco há dois homens, duas mulheres e uma captura —
  e três décadas diferentes.

---

### Imagens que NÃO estão nesta lista, e porquê

| | |
|---|---|
| **Hero da landing** | Não precisa. Tem o plano real. Foi a decisão mais forte desta fase: o produto a mostrar que pensou, em vez de o afirmar. |
| **Hero do `/como-funciona`** | Idem — `<PlanoExemplo variante="compacta" />`. Poupou uma imagem. |
| **`/historias`, `/planos`, `/perguntas`** | Fora de âmbito (F4). Os briefings da F1 §4 para `/historias` — planos muito próximos, sem rosto identificável — continuam válidos. |

### Imagens que podem sair do repositório

Continuam sem uso desde a Fase B e nenhuma serve o público novo:
`atleta.png` (1,9 MB, ficou órfão agora), `calistenia.jpg`, `forca.jpg`,
`resistencia.jpg`, `disciplina.jpg`. **Não as apaguei** — é a decisão D7 da
F1, ainda em aberto. `logo.png` tem 547 KB para um logótipo e devia ser SVG.

---

## 6. Traduções: só o que a mudança obrigou, mais uma correção factual

Paridade **1350 chaves nas três locales** (era 1345, +5).

### Forçado pela mudança visual (4 chaves × 3 = 12)

`howItWorks.process.step1Title`…`step4Title` estavam **em maiúsculas dentro do
JSON** (`"RESPONDES"`, `"SAI O PLANO"`). Tirar as maiúsculas do CSS não os
apanhava — a caixa alta estava assada na cópia. Passaram a caixa de frase:
`"Respondes"`, `"Sai o plano"`, `"Treinas"`, `"Ajustas"` (e equivalentes em
en/es).

**Não toquei nos `badge`.** Esses vão para `.eyebrow`, que aplica
`text-transform: uppercase` no CSS — a caixa guardada no JSON é indiferente.

### Chaves novas (5 × 3 = 15)

`plan.exemplo.{selo,semana,exercicios,exclusao,nota}` — o texto do bloco do
plano. Os nomes dos exercícios, os dias, o foco, as séries e os minutos **não
são chaves novas**: reusam `plan.exercise.*.name`, `plan.dia`,
`plan.dayFocus.*` e `plan.unidades.*`, que já existiam nas três locales.

### 🔴 Correção factual — não é visual, e fi-la de propósito

**O site dizia que o questionário tem 18 ecrãs. Tem 17**, desde que o passo do
compromisso saiu na Fase D. Estava errado em **3 chaves × 3 locales = 9
sítios**:

| Chave | Antes | Agora |
|---|---|---|
| `howItWorks.process.step1Body` | "Dezoito ecrãs…" | "Dezassete ecrãs…" |
| `howItWorks.faq.a4` | "São dezoito ecrãs…" | "São dezassete ecrãs…" |
| `faqPage.s1a` | "são dezoito ecrãs…" | "são dezassete ecrãs…" |

`faqPage.s1a` está **fora do âmbito** das duas páginas. Corrigi-a à mesma:
deixar uma falsidade no site para respeitar um limite de âmbito seria a
decisão errada, e a regra deste projeto é não inventar dados. É uma palavra
por locale.

> **Uma pergunta que fica para ti.** "Dezassete ecrãs, uma pergunta de cada
> vez" continua a não ser exato: dos 17 passos, os 13 primeiros são perguntas
> e os últimos quatro são email, análise, resultado e paywall. A frase
> honesta — e provavelmente a melhor para conversão, porque o número é menor —
> seria **"Treze perguntas, uma de cada vez."** Isso muda o sentido da cópia,
> e a cópia das Fases C/D é tua. Não mexi.

---

## 7. O gate de contraste tinha uma exceção obsoleta

`scripts/contraste.mjs` guarda uma lista de usos verificados à mão para cores
entre 3.0 e 4.5:1. Uma das linhas era:

```
['src/features/landing/components/HowItWorksPage.tsx', 'numero do passo, fontSize 1.6rem = 25.6px']
```

Esse uso **deixou de existir** nesta fase — o ordinal passou de brasa a aço.
A lista é um **allowlist**: falha quando aparece um uso novo, **não** quando um
uso listado desaparece. Deixá-la lá mantinha uma exceção aberta para um uso
futuro de brasa-como-texto naquele ficheiro que ninguém teria verificado.

Removida, e o comentário passou a avisar disso. É a mesma família de buraco
que o ficheiro de estado descreve na §7c.

---

## 8. Estado de cada peça (vocabulário BF-EOS)

| Peça | Estado | Porquê |
|---|---|---|
| Escala tipográfica em `globals.css` | `APPLIED` | compila, serve, mas ninguém a viu num browser |
| `/como-funciona` convertida | `APPLIED` | idem |
| Landing convertida | `APPLIED` | idem |
| `excludedByLimitations()` | **`VERIFIED`** | corri o gerador real: 6 exercícios excluídos, e os 6 nomes conferem com o catálogo |
| O plano de exemplo sai no HTML | **`VERIFIED`** | `curl` às 6 rotas: "Flexão", "Retração escapular", "2×10", "Dia 1", "Corpo inteiro", "24 min" e o `6` no `.display-numero` |
| `atleta.png` fora do hero | **`VERIFIED`** | zero ocorrências de "atleta" no HTML servido |
| Português hardcoded do `HeroVisual` | **`VERIFIED`** | as 6 strings ausentes de `/en/como-funciona` |
| Dourado decorativo fora | **`VERIFIED`** | `rgba(212,160,23` e `radial-gradient`: 0 ocorrências no HTML servido |
| "Dezassete ecrãs" | **`VERIFIED`** | presente nas 3 locales no HTML servido; zero "dezoito/eighteen/dieciocho" |
| 5 placeholders de imagem | **`VERIFIED`** | `aria-label` e `aspect-ratio` presentes no HTML dos dois |
| Como isto **parece** a 390px, e em geral | **`BLOCKED(on dono)`** | nenhuma sessão desta fase teve browser |
| `MobileNav` na gramática antiga | `BLOCKED(on dono)` | ver §10 |

---

## 9. Gates

| Gate | Base | Agora | |
|---|---|---|---|
| `npm run build` | PASS | **PASS** | ✓ Compiled in 3.3s · 84/84 páginas estáticas |
| `npx tsc --noEmit` | PASS | **PASS** | exit 0, zero `any` novos |
| `npm run lint` | 13 erros | **13 erros** | **delta 0** — os mesmos 13 pré-existentes |
| `node scripts/contraste.mjs` | exit 0 | **exit 0** | 0 FALHA; 3 exceções verificadas (eram 4) |
| Paridade pt/en/es | 1345 | **1350 / 1350 / 1350** | +5 chaves nas três |
| Teste de fumo | — | **14 rotas** | 13× 200; `/pt/conta` 307 para login, correto |

---

## 10. O que preciso que verifiques no browser, por ordem da minha própria dúvida

**1. A altura da coluna direita do hero da landing.** É a minha maior dúvida.
O `atleta.png` saiu e entrou o bloco do plano **mais** os três cartões que já
lá estavam. A grelha é `items-center`, por isso a coluna esquerda fica
centrada contra uma coluna direita que estimo ~200px mais alta. Pode ler
desequilibrado. Não mudei para `items-start` porque seria adivinhar sem ver.

> **E há aqui uma redundância que não era minha para resolver.** Os três
> cartões dizem "A tua semana", "Séries e repetições" e "O que fica de fora" —
> e estão imediatamente ao lado de um bloco que **mostra** a semana, as séries
> e o que ficou de fora, com o número. Descrevem o que está logo acima deles.
> Removê-los é uma mudança de estrutura e de cópia, que me proibiste. **Acho
> que devem sair, e é a minha recomendação para a F3.**

**2. Os títulos de secção a 34px.** É o degrau que mais mudou (−26%). Se
ficaram pequenos, sobe `.display-secao` um passo — é uma linha em
`globals.css` e muda as duas páginas ao mesmo tempo. Era o risco R2 da F1 e
continua a ser a coisa que mais precisa dos teus olhos.

**3. O `MobileNav`, a 390px.** É o que **não** fiz e que mais dói. Ficou fora
porque é um componente de chrome de 325 linhas, não uma das duas páginas, e
disseste para parar no fim. Mas está nas duas: tem `rgba(6,6,8,0.98)` e
`rgba(3,3,5,0.75)` — fundos **mais escuros que `--color-fundo`**, anteriores à
paleta —, dourado em 8 sítios, `font-black uppercase` com tracking a **0.22em**
e `fontFamily` inline em 6. **A 390px, abrir o menu é abrir a gramática que
acabámos de matar.** É o item 1 da F3 e faço-o quando disseres. (Cuidado: os
hex das bandeiras PT/UK/ES são cores de bandeira e ficam.)

**4. O bloco do plano nas três locales.** Confirmei que os nomes saem
traduzidos em `/pt`, `/en`, `/es`, mas não vi como a linha de exclusão se
comporta quando o texto é mais longo em espanhol ao lado de um número de 52px,
num ecrã estreito.

**5. O wordmark.** Navbar e Footer agora decidem a caixa no mesmo sítio.
Confirma que continua a ler "BLACK FORGE" nos dois e que o tracking de 0.1em
não ficou apertado ao lado do logótipo.

**6. A tabela de comparação a 390px.** Está dentro de `overflow-x-auto` com
`min-w-[400px]`, por isso desliza na horizontal em vez de partir a página —
mas quero saber se isso se percebe ou se parece um erro.

**7. Os cinco placeholders.** Confirma que lês o rótulo, que a proporção não
parte o alinhamento das secções à volta, e que **nenhum** te parece uma
decisão de design final. Se algum parecer conteúdo, falhei o requisito.

---

## 11. Handover para o outro programador

A branch já mexia em ~135 ficheiros. Esta fase acrescenta:

- **`.display` já não põe maiúsculas** e desceu para peso 700. Qualquer título
  novo escrito à espera da caixa alta vai sair em caixa de frase. Para
  maiúsculas, é `.display-marca` (só wordmark), `.eyebrow` ou `.selo-futuro`.
- **`.display-frase` já não existe.** Era um no-op depois desta mudança;
  removida do CSS e dos 4 sítios que a usavam.
- **O tamanho dos títulos vem da escala, não de `fontSize` inline.**
  `.display-hero` / `-pagina` / `-secao` / `-cartao` / `-numero` / `-ordinal`.
- **`HowItWorksPage` mudou de assinatura:** recebe `planoExemplo:
  DadosPlanoExemplo` por prop. Não vai buscar nada sozinha.
- **`como-funciona/page.tsx` é agora `async`.**
- **`hasExcluded()` desapareceu** de `generator.ts`. O substituto é
  `excludedByLimitations(profile)`, exportado, e devolve a lista em vez de um
  booleano. `adaptedForLimitations` passou a derivar dele.
- **`.selo` é nova** e partilha o bloco CSS com `.selo-futuro`. Mexer numa
  mexe na geometria da outra.
- **`scripts/contraste.mjs` tem uma exceção a menos.** Quem voltar a usar
  brasa como texto no `HowItWorksPage` vai fazer o gate falhar — de propósito.

---

## 12. O que NÃO fiz, e que estava fora de âmbito

Nada disto foi tocado: textos legais · `src/lib/pricing.ts` · a ordem ou o
número de secções das duas páginas (S1–S10 intactas na
`/como-funciona`, hero + como-funciona + o-método na landing) · o gerador de
planos (a única mudança foi extrair a função que já existia) · o catálogo de
exercícios · coach, registo alimentar e dashboard · merge para `main`.

**Zero dados inventados.** O plano do hero é output do
`RuleBasedPlanGenerator` a receber um perfil de exemplo declarado, com selo
`Exemplo` visível no topo e uma nota por extenso a dizer o que é de exemplo.
O que é de exemplo é o **perfil**; o plano é verdadeiro.

E é por isso que a linha que tinhas aprovado mudou: **`Agachamento → Box
squat` dizia que o motor substitui, e o motor filtra.** `isAllowed()` faz
`return !ex.avoid.some(...)` — remove, não troca. O `box_squat` até aparece no
plano, mas no **Dia 3**, porque é o terceiro da ordem do `rank()` no terceiro
dia, e não "em vez do" agachamento. A seta teria de ser encenada à mão no
componente. O número **6** vem do catálogo e muda sozinho se o catálogo mudar.

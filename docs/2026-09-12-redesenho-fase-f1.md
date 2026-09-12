# Redesenho — FASE F1: análise e proposta (novo público)

**Data:** 2026-09-12
**Decisões D4 e D5 aprovadas pelo dono a 2026-09-12.** As outras cinco continuam em aberto.
**Modo:** `AUDIT` + `BFPD` — zero alterações a código. O único ficheiro criado é este.
**Origem:** §3.6 do documento de visão — o público-alvo passou de *homens 30+*
para *público geral, 25–50, homens e mulheres* (corrigido de 18–50 a 2026-09-12).
**Base:** `feat/redesenho-nova-direcao` em `HEAD`, com as Fases A–E entregues.

---

## 0. O achado principal, e não é o que eu esperava

A §3.6 nomeia quatro coisas a corrigir: a imagem do soldado, a cor, a
tipografia e a fotografia. Fui medir todas antes de propor.

**O problema é tipográfico, não cromático. E a diferença de escala é grande.**

| O que lê como "cartaz de boxe" | Ocorrências |
|---|---:|
| Títulos em condensada + maiúsculas + peso 800 | **~100** |
| ↳ via `.display` (34 dos 38 usos são maiúsculas) | 34 |
| ↳ inline nas quatro páginas de marketing | 66 |
| Botões a vermelho (`.btn-primario`) | **12** |
| `bg-brasa` sólido fora de botões | **0** |

O vermelho **já está contido**: é a cor de um botão primário por ecrã e mais
nada. O que grita são cem cabeçalhos em caixa alta.

Isto muda a ordem de prioridades que a própria §3.6 sugere. Se mexermos na
paleta primeiro, gastamos a mudança mais cara e mais arriscada da marca, e o
site continua a ler como cartaz — porque a razão pela qual lê como cartaz
continua lá.

**Recomendação de sequência: tipografia primeiro, cor só se ainda fizer falta.**

---

## 1. As quatro decisões que a §3.6 invalida

### 1.1 `atleta.png` — sai, e o que entra no lugar é o problema interessante

| | |
|---|---|
| Onde | `src/app/[locale]/page.tsx`, coluna direita do hero |
| O que é | Segundo a tua própria descrição na §3.6: torso masculino, estética de recruta |
| Peso | **1,9 MB**, e é o elemento LCP da página |
| Estado | É **a única fotografia do produto inteiro**. As outras quatro (`calistenia`, `forca`, `resistencia`, `disciplina.jpg`) ficaram sem uso na Fase B |

Concordo que sai. O difícil é o que entra, porque o hero está encurralado
entre três proibições:

- **não pode mostrar o coach** — não existe, e fingir seria a quarta ocorrência
  do padrão que já corrigiste três vezes;
- **não pode ser um dashboard** — a §3 é explícita: nada de tabelas, gráficos,
  contadores;
- **não pode ser um corpo masculino** — §3.6.

O que sobra, e que é verdade hoje:

> **A semana, escrita como uma pessoa a lê.**
>
> Não uma tabela. Três ou quatro linhas em linguagem normal —
> *"Segunda · empurrar · 4 exercícios · 35 min"* — e por baixo **uma linha
> que prova inteligência**: `Agachamento → Box squat · porque indicaste: joelho`.

É o produto a mostrar que pensou, em vez de o afirmar. Não é dashboard porque
não tem números para interpretar, eixos nem percentagens. É competência calma.

> **Tensão que tenho de nomear:** isto usa dados de exemplo num sítio de
> marketing. A regra deste projeto é não inventar dados. A saída é enquadrá-lo
> como **exemplo declarado** — um rótulo `Exemplo` visível, não uma legenda em
> letra pequena — e usar nomes de exercícios reais do catálogo. Se achares que
> nem assim, a alternativa é o hero ficar sem coluna direita até haver
> fotografia. Decide tu; não avanço sem isso.

### 1.2 Os três briefings de fotografia — reescritos

Os da Fase A §6.3 dizem os três *"homem, 35–45 anos"*. Foram escritos para o
público antigo e não servem. Os novos estão na §4.

### 1.3 `.display { text-transform: uppercase }` — a mudança com maior retorno

É a causa medida do problema. Proposta detalhada na §3.

### 1.4 Brasa como cor de ação — **recomendo não mexer**, e explico

Esta é a única das quatro em que discordo da leitura implícita da §3.6.

A frase é *"preto absoluto com dourado e vermelho lê como masculino e
agressivo"*. Concordo com a frase — mas ela descreve um estado que **já não
existe**:

| Ingrediente | Estado |
|---|---|
| Preto absoluto | **já saiu** — o fundo é `#0A0A0C`, levantado na Fase B |
| Dourado como acento geral | **já saiu** — é só recompensa desde a Fase B |
| Glow à volta do vermelho | **já saiu** — sete animações e todas as sombras coloridas |
| Linguagem militar | **já saiu** — Fase C |
| Vermelho como acento geral | **nunca mais foi** — 12 botões, zero fundos sólidos |

Dos cinco ingredientes do problema, quatro já foram removidos. O quinto nunca
foi o que se descreve.

Medi as alternativas antes de recomendar:

| Candidata | `#FFF` por cima | Como texto s/ fundo |
|---|---:|---:|
| **brasa `#D62828` (atual)** | **5.01** | 3.95 |
| vermelho fundo `#B91C1C` | 6.47 | 3.06 |
| terracota `#C2410C` | 5.18 | 3.82 |
| azul aço `#2563EB` | 5.17 | 3.83 |
| teal `#0F766E` | 5.47 | 3.61 |

Todas passam. Nenhuma resolve um problema que exista. E trocar a cor de ação é
a terceira mudança de identidade em duas semanas — perde-se o pouco
reconhecimento que há, em troca de nada medível.

**Recomendo:** manter o valor, e fazer só **uma** correção pontual — na roleta,
o segmento de 15% é brasa. O prémio maior devia ser dourado, que é a cor da
recompensa; o vermelho ali é a única vez em que diz "prémio" em vez de "ação".

---

## 2. Sobre o acento frio — proponho NÃO adicionar, por agora

A §3.5 pede a interseção *fitness + tecnologia + personalização +
acompanhamento*. O reflexo é acrescentar um azul ou um teal para dizer
"sistema inteligente". Medi os candidatos e todos passam com folga como texto
(`#7DD3FC` dá 10.28:1 no fundo mais claro).

**Mesmo assim, recomendo esperar.** Três razões:

1. Acabámos de reduzir a paleta de 77 hex para 15 tokens. Acrescentar um sexto
   papel de cor antes de testar a mudança tipográfica é gastar orçamento de
   complexidade às escuras.
2. O que diz "sistema inteligente" não é uma cor — é o produto a mostrar que
   sabe alguma coisa sobre ti. Já há dois sítios onde isso acontece (o bloco de
   exclusão por lesão, as contagens reais do plano) e nenhum deles fica melhor
   por ser azul.
3. Se depois da tipografia o site ainda ler masculino, o acento frio é a
   alavanca seguinte e está medida. Fica documentada, não aplicada.

---

## 3. Proposta tipográfica — a intervenção principal

### 3.1 O que muda

```css
/* ANTES */
.display { font-weight: 800; text-transform: uppercase; letter-spacing: -0.01em; }

/* DEPOIS */
.display { font-weight: 700; text-transform: none; letter-spacing: -0.015em;
           line-height: 1.05; }

/* Maiúsculas passam a OPT-IN, e só para o wordmark. */
.display-marca { text-transform: uppercase; letter-spacing: 0.08em; }
```

E `.display-frase` deixa de ser preciso — passa a ser o comportamento normal.

### 3.2 Porque é que mantenho a Barlow Condensed

Podia propor trocar a fonte. **Não proponho**, por três razões:

1. **O problema medido é a caixa alta, não a largura.** Condensada em caixa de
   frase, peso 700, lê como imprensa — é o registo de uma revista séria, não
   de um cartaz.
2. É a fonte do wordmark. Trocá-la é trocar a marca, não o tom.
3. Seria a terceira mudança tipográfica em duas semanas. Uma marca aguenta um
   posicionamento que evolui; não aguenta mudar de cara todas as semanas.

**Mas registo a alternativa, para não parecer que a evitei:** se depois de
tirar as maiúsculas ainda achares que a condensada puxa para o lado do cartaz,
a troca certa é a Barlow normal a fazer também de título, e a Condensed ficar
**só** no wordmark. Custa uma linha de CSS e é reversível. É a opção B.

### 3.3 O que fica em maiúsculas

Só três coisas: o **wordmark**, os **eyebrows** (11px, 0.14em — é o único sítio
onde a caixa alta ajuda a ler como etiqueta) e os **selos** (`.selo-futuro`).

Tudo o resto — títulos de secção, títulos de cartão, botões, itens de lista —
passa a caixa de frase. São ~100 sítios; **os 66 inline nas quatro páginas de
marketing têm de passar por `.display`** no mesmo movimento, senão fica meio
site em cada registo.

### 3.4 Tracking

18 usos de `letter-spacing ≥ 0.2em` fora de eyebrows. Acima de 0.15em o texto
lê-se pior — e "difícil de ler" é o oposto de "acessível", que é metade do que
a §3.6 pede. Descem todos para os eyebrows ou para zero.

---

## 4. Fotografia — briefings reescritos para 25–50, mistos

A regra que muda tudo: **a primeira fotografia que alguém vê não pode ser um
corpo. Tem de ser uma pessoa num contexto.** Um corpo convida à comparação;
uma pessoa num contexto convida ao reconhecimento.

### Imagem 1 — hero secundário (só se decidires fotografia em vez de interface)

- *Enquadramento:* plano médio, horizontal, dois terços de espaço negativo.
- *Quem:* **duas imagens alternadas ou uma dupla** — uma mulher e um homem,
  faixas etárias visivelmente diferentes (uma perto dos 25, outro perto dos
  50). Constituições normais. Nenhum corpo definido, nenhuma roupa de marca.
- *Luz:* uma fonte, lateral, de janela. Sombras profundas, sem fill. Neutra a
  ligeiramente fria — **nunca o laranja de ginásio**.
- *Contexto:* casa ou pátio. Chão, uma parede. No máximo uma barra de porta.
- *Emoção:* entre séries. A recuperar, não a esforçar-se. Olhar fora de câmara.
  **Não** determinação, **não** grito, **não** olhar para a lente.
- *Porquê:* a promessa é alívio. Tem de mostrar alguém a quem tiraram peso de
  cima, não alguém a provar que aguenta.

### Imagem 2 — `/historias`

- *Enquadramento:* muito próximo, parcial — mãos, antebraços, nuca, um pé a
  calçar. **Sem rosto identificável.**
- *Porquê sem rosto:* os nove perfis são arquétipos declarados. Um rosto
  concreto empurra para testemunho, e testemunhos fabricados já saíram daqui
  uma vez.
- *Quem:* ao longo das nove, mãos e corpos **de idades e tons de pele
  diferentes**. É o sítio mais barato para o site deixar de parecer dirigido a
  uma pessoa só.

### Imagem 3 — `/como-funciona`, sequência de três

- Três fotografias do **mesmo sujeito, mesmo sítio, momentos diferentes do
  dia** (manhã cedo, fim de tarde, noite). Mesma luz, mesmo enquadramento.
- *Quem:* uma mulher, 35–45, com sinais de vida a acontecer à volta —
  não um estúdio.
- *Porquê:* ilustra "o plano encaixa na tua vida" sem uma palavra, e é a única
  coisa que a fotografia faz melhor do que a interface.

**Regra transversal:** nenhuma imagem com texto, números, marcas ou nada que se
leia como dado. Nenhuma legenda que sugira cliente real.

---

## 5. Duas perguntas que não consigo responder daqui

1. **O logótipo.** É usado em seis sítios e não o consigo ver. Se o emblema em
   si for militar — uma bigorna, um escudo, algo heráldico — então nenhuma
   destas mudanças chega, porque a marca continua a dizer a coisa antiga em
   cada página. **Preciso que me digas o que é.**
2. **`atleta.png` é mesmo um soldado?** Descreveste-o assim na §3.6 e aceito a
   tua descrição — mas não o vi. Se for só um atleta sem fardo, a decisão muda
   de "sai já" para "sai quando houver substituto".

---

## 6. Arrumação que fica por decidir

| Item | Estado |
|---|---|
| `calistenia.jpg`, `forca.jpg`, `resistencia.jpg` | **sem uso** desde a Fase B. Apagar? |
| `disciplina.jpg` | **sem uso**. E é o pilar cuja palavra saiu do produto |
| `atleta.png` | 1,9 MB. Se ficar até haver substituto, devia ser WebP (~200 KB) |
| `logo.png` | 547 KB para um logótipo. Devia ser SVG |
| `ScoreGauge.tsx` | órfão desde a Fase D, continua à espera da tua palavra |

---

## 7. Riscos

| # | Risco | Grav. | Mitigação |
|---|---|---|---|
| R1 | Tirar maiúsculas a ~100 títulos muda a altura de quase todos os blocos das quatro páginas de marketing | **Alta** | Página a página, com build entre cada, e paragem tua depois da primeira |
| R2 | Os 66 títulos inline têm `fontSize` em `clamp()` afinado para caixa alta. Em caixa de frase ficam grandes de mais | **Alta** | Reduzir um degrau ao converter, e é a coisa que mais precisa dos teus olhos |
| R3 | Substituir o hero por um "exemplo" de plano pode ler como dado real | **Alta** | Rótulo `Exemplo` visível, nomes reais do catálogo — ou não fazer |
| R4 | Mudar a fonte base **outra vez** se escolheres a opção B | Média | Por isso recomendo a opção A primeiro |
| R5 | Nada disto está verificado num browser, e agora acumulam-se duas camadas por ver | **Alta** | A roleta verificas tu. O resto precisa de uma sessão com browser |
| R6 | A §3.6 fala em "não excluir", mas não existe forma de medir isso sem pessoas | Média | Assumir que é juízo, não métrica. Nunca apresentar como medido |

---

## 8. Fases seguintes

- **F2 — Tipografia.** `.display` sem maiúsculas, os 66 títulos inline
  convertidos, tracking arrumado. **Uma página primeiro**, e paras.
- **F3 — Hero.** `atleta.png` sai; entra o que decidires na §1.1.
- **F4 — Varrimento.** As outras três páginas de marketing, o questionário, a
  `/conta`.
- **F5 — Cor, só se ainda fizer falta.** Acento frio ou ajuste de brasa, com os
  números da §1.4 e da §2 já feitos.
- **Fora de fase:** fotografia, quando existir.

---

## 9. Decisões que preciso de ti

| # | Decisão | Recomendação |
|---|---|---|
| D1 | Tipografia antes de cor? | **Sim** — é onde está o problema medido |
| D2 | `.display` perde as maiúsculas, opção A (mantém Condensed) | **Sim**; opção B fica registada |
| D3 | O que entra no hero no lugar do atleta | **A semana como lista, com rótulo `Exemplo`** — mas é decisão tua por causa da regra dos dados inventados |
| D4 | Acento frio agora? | **Não** — só depois da tipografia. ✅ **APROVADO pelo dono a 2026-09-12** |
| D5 | Brasa muda de valor? | **Não.** Só o segmento de 15% da roleta passa a dourado. ✅ **APROVADO pelo dono a 2026-09-12** |
| D6 | O que é o logótipo? | Preciso de saber |
| D7 | Apagar as 4 imagens sem uso e o `ScoreGauge.tsx`? | Sim |

---

## 10. Estados

| Peça | Estado |
|---|---|
| Contagens de tipografia, cor e imagens | `VERIFIED` — grep e contagem sobre `HEAD` |
| Rácios das cores candidatas | `VERIFIED` — fórmula WCAG 2.1 |
| Proposta tipográfica, de hero e de fotografia | `WRITTEN` — nada aplicado |
| Leitura de "masculino" / "excludente" | **juízo, não medição** — não há dados de utilizadores e não os invento |
| Logótipo | `BLOCKED(on dono)` |

**Nenhum ficheiro de código foi alterado nesta fase.**

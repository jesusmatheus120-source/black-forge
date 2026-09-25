# PROMPT DA FASE F2 — na íntegra, como foi dado

**Data em que foi dado:** 2026-09-13
**Sessão:** a que produziu `docs/2026-09-13-redesenho-fase-f2.md` e o commit
`4338ce7`.
**Porque é que está aqui:** o documento de visão de produto que desencadeou a
Fase F **não está versionado neste repositório**. Este prompt é a única cópia
no repo das Partes I a V — o novo posicionamento, a direção visual do WHOOP,
as quatro regras, o briefing de imagens e o âmbito da F2. Sem ele, as fases F3
a F5 perdem a origem das decisões.

A transcrição abaixo é literal. A secção **"O QUE FALTA DESTE PROMPT"**, no
fim, foi acrescentada depois da execução e não faz parte do original.

---
---

# BLACK FORGE — Redesenho visual: contexto completo + Fase F2

---

# PARTE I — A NOVA IDEIA DO PRODUTO

Antes de tomares qualquer decisão visual, tens de entender uma mudança
fundamental no produto.

O Black Forge deixou de ser "um site que dá planos de treino de calistenia e
estilo militar".

O produto que estamos a construir passa a ser **um coach que anda contigo**.

O utilizador responde ao questionário — que se mantém e continua a ser o
principal funil de conversão — e, a partir daí, terá um coach conversacional
permanente.

A ideia é que a pessoa possa falar com o Black Forge como falaria com um
personal trainer no WhatsApp:

- "comi um prato de arroz com frango e salada"
- "dá-me um treino de peito para hoje"
- "faz-me um plano para setembro"
- "hoje pesei 90,8"
- "o joelho está a chatear, troco o agachamento por quê?"

O coach compreende a mensagem, regista a informação relevante e responde tendo
em conta o contexto que já conhece daquela pessoa. O utilizador não tem de
repetir o objetivo, o nível, as limitações, a frequência nem o que já registou
antes.

Ao longo das semanas, o produto olha para o histórico e identifica padrões que
a pessoa não vê sozinha:

> "Estás a comer bem, mas só fazes duas refeições por dia — é por isso que a
> proteína não sobe."

**Consequência para o design: não estamos a construir mais um dashboard de
fitness.** Nada de interfaces cheias de tabelas, gráficos, formulários,
contadores e campos para preencher. A ideia central é **conversa + contexto +
ação**.

## Os três pilares

**TREINO** — planos personalizados, treino diário e adaptação.
**ACOMPANHAMENTO** — histórico, evolução, contexto e decisões baseadas no que a
pessoa vai registando.
**ALIMENTAÇÃO** — registo através de conversa, sem obrigar a preencher tabelas
nem usar uma app tradicional de contagem de calorias.

Um único produto, uma única subscrição: 9,99€/mês · 26,99€/trimestre ·
89,99€/ano. Não alteres estes preços.

## O novo posicionamento

O posicionamento anterior assentava em exigência, disciplina, estética militar
e esforço.

O novo assenta no benefício que o produto entrega:

> **Deixa de decidir o que treinar.**

O produto reduz a carga mental de manter uma rotina de treino. A disciplina
deixa de ser o tom agressivo da marca e passa a ser o resultado que o sistema
ajuda a criar. A frase que resume tudo já existe no produto:

> "Disciplina não é um traço de personalidade. É uma consequência de ter um
> sistema."

**O site deve transmitir:** confiança, inteligência, estrutura, acompanhamento,
personalização, progresso, competência, simplicidade.

**Não deve transmitir:** militarismo, agressividade masculina, cultura de
ginásio extrema, "no pain no gain", competição constante, ou aparência de app
de contagem de calorias.

## O papel do questionário

São 17 ecrãs e é onde o utilizador passa mais tempo antes de decidir pagar.
Não é uma parte secundária — é o momento em que o Black Forge começa a conhecer
a pessoa.

Pessoa chega → responde ao questionário → o Black Forge percebe quem ela é →
constrói o primeiro plano → a pessoa vê o valor → cria conta → subscreve →
passa a conversar com o coach → o coach acompanha ao longo do tempo.

Visualmente, deve parecer o início de uma relação com o produto, não um
formulário longo. Trata-o com o mesmo cuidado que tratas a landing.

## O que existe hoje vs. o que é condição de lançamento

**EXISTE:** questionário, gerador de planos (motor determinístico de regras),
adaptação por objetivo/experiência/local/frequência/duração, filtro de
exercícios incompatíveis com lesões, conta, roleta, funil de email.

**NÃO EXISTE, e é condição de lançamento:** coach conversacional, registo
alimentar por conversa, acompanhamento alimentar, dashboard.

**Não cries UI que finja que estas funcionalidades já existem.** Enquanto não
estiverem VERIFIED: referências em futuro/condicional, distinção visual clara
entre o que funciona e o que está planeado, e nenhum CTA a apontar para elas.

## O público-alvo mudou

Era **homens 30+**, com estética masculina e linguagem de quartel.

Passa a ser **público geral — homens e mulheres, 25 a 50 anos** — que querem
treinar de forma estruturada sem ter de decidir tudo sozinhos.

O perfil típico não é alguém que treina há dez anos. É alguém que já tentou
várias vezes, sozinho, e desistiu. Pode ter família, horários irregulares,
pouco tempo, ou uma lesão antiga. Não quer que lhe gritem. Quer acreditar que
desta vez alguém trata do resto.

**O que não muda:** a seriedade, a garra, a ideia de que isto exige trabalho.
Não queremos wellness fofo com ilustrações redondas e frases motivacionais.
Queremos um produto sério, competente e moderno — que não exclui ninguém.

## Calistenia e treino militar: onde ficam

Não desaparecem — continuam a ser o que os treinos são. O que muda é o lugar:
**saem** do hero, das taglines e dos metadados; **ficam** onde descrevem
conteúdo real (o que o catálogo cobre, que exercícios existem).

Em `quiz.step03.*`, `quiz.step16.*` e `plan.*`, "militar" descreve a modalidade
que o utilizador escolheu. Não toques.

A regra: a modalidade descreve o produto, mas não o define.

---

# PARTE II — A DIREÇÃO VISUAL: O MODELO É A APP DO WHOOP

Fiz a pesquisa de referências e a decisão está tomada.

## Nota importante sobre o WHOOP

O **site de marketing** do WHOOP é claro — fundo branco, texto preto, acento
azul nas CTAs. O vermelho é assinatura de marca, não comanda a interface.

É a **app** que é escura, quase toda preta.

**O nosso modelo é a app, não o site.** O Black Forge vende acompanhamento
contínuo, não hardware — está mais próximo da app deles do que da página de
produto.

Dark mode com **função, não estética**: o fundo escuro existe para os dados e a
ação serem o conteúdo, não para parecer intenso.

## As quatro regras que adotamos

**REGRA 1 — Cada cor significa uma coisa, sempre a mesma.**
- Vermelho `#D62828` = **ação**. Nada mais.
- Dourado = **recompensa** (roleta, código de desconto, plano desbloqueado).
  Já está assim desde a Fase B.
- Tudo o resto é a escada de cinzentos.
- **Zero cor decorativa.** Se um elemento tem cor sem significado, tira a cor.

No WHOOP, verde é recuperação, vermelho é esforço, amarelo é intermédio — e não
existem acentos arbitrários. O vocabulário repete-se em todos os ecrãs, para o
utilizador o aprender uma vez e aplicar em todo o lado.

**REGRA 2 — Um acento por ecrã.**
Uma CTA primária visível de cada vez. Ações secundárias são links ou botões de
contorno. Dois vermelhos a competir no mesmo viewport significa que um está
errado.

**REGRA 3 — Tipografia sobredimensionada nos números.**
No WHOOP o score de recuperação é enorme, legível à distância de um braço, e o
texto de apoio fica pequeno e secundário. A hierarquia de tamanho faz o
trabalho que os acordeões e as caixas tentam fazer.

Aplica onde temos números reais: dias por semana, número de exercícios, minutos
por sessão, exercícios excluídos por lesão, percentagem do desconto.

**REGRA 4 — Divulgação progressiva por ecrã, não por acordeão.**
Resumo primeiro, detalhe atrás de uma ação deliberada. A análise do WHOOP avisa
explicitamente contra fazer isto dentro da mesma página com secções
expansíveis — cria mais carga cognitiva do que poupa.

## A cor de ação mantém-se

**Concordo com as tuas duas recomendações da F1: não mexemos no vermelho e não
acrescentamos acento frio.** O teu argumento era melhor que a minha premissa —
eu descrevi um estado da paleta que já não existe (o preto já foi levantado, o
dourado já foi demovido a recompensa, e o vermelho já está contido em 12
botões).

O que resolve o problema não é mudar a cor. É dar-lhe uma regra: vermelho
espalhado lê agressivo; vermelho como único ponto de ação num ecrã sóbrio lê
intencional.

## A tipografia em maiúsculas sai

Mediste ~100 títulos em condensada + maiúsculas + peso 800. É isso que faz o
site ler como cartaz de boxe em vez de produto.

- `.display` perde o `text-transform: uppercase`
- Barlow Condensed **mantém-se** como fonte de marca, Barlow como fonte de
  produto — a decisão da Fase B está certa
- O que muda é a caixa, o peso e a escala, não as fontes
- Propõe a escala nova e mostra-me antes de aplicar

As maiúsculas podem sobreviver em elementos pequenos onde funcionam como
etiqueta (`eyebrow`, badges) — usa o teu critério e justifica.

## As duas gramáticas visuais

Hoje a landing e o `/como-funciona` parecem dois produtos: uma usa tipografia
leve e muito espaço, a outra usa títulos condensados em maiúsculas, caixas
angulares e fios dourados.

Uma delas tem de morrer. Diz-me qual escolheste e porquê, antes de aplicar.

---

# PARTE III — IMAGENS (lê com atenção)

Esta parte é a que mais importa para mim depois do sistema de cor.

## Não precisas de ver nem de usar as imagens atuais

**A única imagem que se mantém é o logótipo**, onde está escrito "Black Forge"
(bigorna com martelos e chama).

Todas as outras — incluindo o `atleta.png` — podem sair. Não percas tempo a
avaliar se servem: parte do princípio de que não servem.

## O que quero que faças

Em cada sítio onde achares que **deve existir** uma imagem:

1. **Deixa o espaço reservado no layout**, com dimensões e proporção definidas.
   Não pode ficar um buraco, nem partir o alinhamento das secções à volta.
2. **Põe um rótulo visível** dentro do espaço a dizer o que lá deve estar.
   Exemplos: "foto de pessoa a treinar em casa", "captura do plano semanal",
   "foto de equipamento simples".
3. O espaço tem de ser **visualmente evidente como placeholder** — nunca pode
   passar por conteúdo real nem por decisão de design final.

## A lista final, que é o que eu vou usar

No relatório final, dá-me uma **lista numerada de todas as imagens em falta**.
Para cada uma:

- Número e onde fica (página, secção)
- O que deve mostrar, em detalhe: enquadramento, quem aparece, idade
  aproximada, contexto, luz, emoção
- Proporção e dimensões recomendadas
- Se é fotografia, captura de interface, ou outra coisa

Lembra-te do público: homens e mulheres, 25-50, que já tentaram treinar
sozinhos e desistiram. As pessoas nas imagens devem representar corpos, idades
e géneros diferentes — não modelos de fitness. Contextos reais: casa, rua,
ginásio comum.

**Eu trato das imagens manualmente depois, com base nessa lista.** Por isso ela
tem de estar completa e específica o suficiente para eu saber exatamente o que
arranjar e onde encaixa.

## Onde faz sentido haver imagem

Usa o teu critério, mas considera:
- O hero precisa de alguma coisa na coluna direita
- As páginas de marketing estão muito planas sem nada visual
- **Capturas de interface comunicam "tecnológico" melhor que fotografia de
  ginásio** — se o plano real renderizado resolver um espaço, prefere isso a
  uma foto

---

# PARTE IV — O HERO

Aprovo mostrar o plano real na coluna direita, com três condições:

- **Rótulo "Exemplo" visível**, não escondido
- **Nomes reais do catálogo**, nada inventado
- **Perfil de exemplo plausível e neutro** — nada que estreite o público (nem
  "homem, 35 anos, avançado")

Inclui a linha da exclusão por lesão — `agachamento → box squat, porque
indicaste: joelho`. É a nossa afirmação mais verificável e a que melhor
comunica que isto é software a pensar.

Isto não viola a regra de não inventar dados: o plano **é** gerado assim, e
mostrar o output real do motor é prova, não ficção.

---

# PARTE V — FASE F2: EXECUÇÃO

## Governança

Continua na branch `feat/redesenho-nova-direcao`. AUTORIZO commit no fim.
Sem merge para `main`.

Gates: `npm run build`, `npx tsc --noEmit`, `npm run lint` (delta 0 face aos 13
pré-existentes), `node scripts/contraste.mjs` (exit 0), paridade pt/en/es.

Vocabulário BF-EOS: WRITTEN / APPLIED / VERIFIED / BLOCKED(on X).

## Âmbito

Aplica o sistema a **duas páginas apenas**: a **landing** e o
**`/como-funciona`**. São as duas gramáticas em conflito — quero vê-las a falar
a mesma língua antes de isto se espalhar por 161 componentes.

**PARA no fim e espera aprovação.** As restantes páginas, o questionário, a
conta, o paywall e a roleta são a F3.

## O que se mantém

Isto é evolução, não redesenho do zero:

- **A organização e a estrutura de todas as páginas.** A sequência de secções
  não muda — é o que eu gosto do design atual.
- O sistema de tokens e a escada de elevação da Fase B
- O gate de contraste, e nunca regride
- Barlow Condensed / Barlow
- Toda a copy das Fases C e D — não toques em `messages/*.json` exceto se
  alguma mudança visual o obrigar, e nesse caso diz-me

## Limites

❌ Textos legais
❌ Preços (`src/lib/pricing.ts`)
❌ Estrutura ou ordem das secções
❌ Gerador de planos e catálogo de exercícios
❌ Implementar coach, registo alimentar ou dashboard
❌ Regredir o contraste
❌ Merge para `main`
❌ Inventar dados, métricas ou prova social

## Entrega

1. Qual das duas gramáticas escolheste, e porquê
2. A escala tipográfica nova, antes de a aplicares
3. O que mudou, ficheiro a ficheiro
4. Como aplicaste cada uma das quatro regras, com exemplos concretos
5. **A lista numerada de imagens em falta** (Parte III) — é o que eu vou usar
6. Estado de cada peça no vocabulário BF-EOS
7. Gates
8. O que preciso de verificar no browser, por ordem da tua própria dúvida

---

# NOTA FINAL

A F1 foi boa porque mediste antes de propor, e porque discordaste de mim com
dados. Mantém isso.

O objetivo desta fase não é um site diferente — é um site que pareça **um
produto**, e o mesmo produto em todas as páginas. Se alguma decisão minha
parecer errada à luz do que vês no código, diz.

E lembra-te de quem o vai ver: alguém, homem ou mulher, entre os 25 e os 50,
que já tentou treinar sozinho e desistiu. A primeira impressão tem de ser
"isto parece sério e feito para mim", não "isto é para gente que já treina há
dez anos".

---
---

# O QUE FALTA DESTE PROMPT

> Secção acrescentada a 2026-09-13, **depois** da execução. Não faz parte do
> prompt original. Estado em `4338ce7`.
>
> O relatório detalhado da execução está em
> `docs/2026-09-13-redesenho-fase-f2.md`. Isto é o mapa de cobertura: ponto por
> ponto do prompt, o que foi feito e o que não.

## As três decisões aprovadas no arranque desta fase

Foram-me postas três perguntas antes de aplicar qualquer coisa. As respostas
são decisões tomadas e **não se reabrem sem dados novos**:

| # | Decisão | Aprovado |
|---|---|---|
| **D-F2-1** | **Escala A — corte moderado.** Títulos de secção a **34px** no desktop (era 46px em caixa alta, −26%). **Barlow Condensed**, peso **700**, **caixa de frase**. Registo de revista séria, não de app: mantém presença editorial nas páginas de marketing, que é onde ela serve. | 2026-09-13 |
| **D-F2-2** | **Bloco de prova no hero = "6 exercícios excluídos"**, não a seta `Agachamento → Box squat`. A seta dizia que o motor **substitui**; o motor **filtra** (`isAllowed()` faz `return !ex.avoid.some(…)`). Teria de ser encenada à mão no componente. O número vem do catálogo e muda sozinho se o catálogo mudar. | 2026-09-13 |
| **D-F2-3** | **`HeroVisual` do `/como-funciona` = bloco de plano partilhado.** O mesmo `<PlanoExemplo>` nas duas páginas (variante compacta na segunda), não um placeholder de imagem. Mata o painel fabricado, o português hardcoded, e é a forma mais forte de as duas páginas falarem a mesma língua. Poupou uma imagem à lista da Parte III. | 2026-09-13 |

---

## PARTE I — a nova ideia do produto

**Contexto, não tarefa.** Nada a executar aqui, e nada foi construído que
finja que o coach, o registo alimentar ou o dashboard existem.

| Instrução | Estado |
|---|---|
| Não construir UI que finja que o coach existe | ✅ cumprido — zero referências novas |
| Não alterar os preços | ✅ `src/lib/pricing.ts` intocado |
| Calistenia/militar fora do hero, taglines e metadados | ✅ mantido. `quiz.step03.*`, `quiz.step16.*` e `plan.*` intocados |
| Perfil de exemplo não usa `military_aesthetics` | ✅ usa `definition`, de propósito |
| Público 25–50, misto | ✅ os 5 briefings de imagem cobrem ~30, ~45 e ~50, dois homens e duas mulheres |

---

## PARTE II — a direção visual: as quatro regras

### ✅ REGRA 1 — cada cor significa uma coisa — **APLICADA nas duas páginas**

Zero cor decorativa. As 52 ocorrências de `rgba(212,160,23,…)` do
`/como-funciona` foram todas removidas. O ordinal do passo era **brasa** (cor
de ação, num número) e passou a aço. O ✓ da tabela de comparação era **dourado**
(cor de recompensa, num "sim") e passou a `--color-verde`, que já é confirmação
no sistema. O CTA final era um botão **dourado com halo de 60px** e passou a
`.btn-primario`.

> **O que NÃO fiz, e é uma decisão tua:** sobra **um** dourado nas duas
> páginas — o `eyebrow eyebrow-dourado` do hero da landing. É uma linha, não
> um sistema. Decide se fica.

### ✅ REGRA 2 — um acento por ecrã — **APLICADA**

Um botão a brasa por ecrã. Na landing, `btn-primario` + um link com seta. No
`/como-funciona`, hero com `btn-primario` + `btn-secundario` de contorno, e o
CTA final com um só botão. O `btn-secundario` perdeu a borda dourada e o
`letterSpacing: 0.18em` inline.

### ⚠️ REGRA 3 — números sobredimensionados — **APLICADA PARCIALMENTE, e de propósito**

`.display-numero` (52px, `tabular-nums`) existe e é usada em **um** sítio por
página: a contagem de exercícios que uma limitação retira. É o único número
nestas duas páginas que o produto **calculou**.

O prompt sugeria aplicar também a: dias por semana, número de exercícios,
minutos por sessão, percentagem do desconto.

| Candidato do prompt | Onde está | Porque não ficou grande |
|---|---|---|
| exercícios excluídos por lesão | ✅ **52px**, nas duas páginas | é o número que prova inteligência |
| dias por semana | no bloco do plano, tamanho de texto | é **contexto** do número que conta, não o número que conta |
| nº de exercícios | idem | idem |
| minutos por sessão | idem | idem |
| percentagem do desconto | **não está nestas páginas** — é a roleta | F3 |

O teto de `.display-numero` (52px) está deliberadamente **abaixo** de
`.display-hero` (60px): um número nunca pode empatar com o h1 no mesmo ecrã,
senão são dois objetos a competir — o que a Regra 2 proíbe. Nas secções
interiores, onde o título é 34px, o número passa a ser o maior objeto.

Os ordinais (01–04) ficaram **pequenos de propósito**, a `.display-ordinal`.
Ordinal é ordem, não medida.

**Não inventei números para ter onde aplicar a regra.** Zero métricas, zero
prova social.

### ⚠️ REGRA 4 — divulgação progressiva, não acordeão — **APLICADA, com uma exceção declarada**

Aplicada no bloco do plano: **Dia 1 aberto com os nomes dos exercícios, Dias 2
e 3 em resumo de uma linha.** Sem acordeão.

> **A exceção:** o acordeão da FAQ do `/como-funciona` **ficou**. A Regra 4
> avisa contra esconder *conteúdo principal* atrás de secções expansíveis;
> uma FAQ é conteúdo de consulta, e sete respostas abertas empurravam o CTA
> final para fora do alcance. O que ali estava mal era outra coisa — o botão
> não anunciava se estava aberto. Agora tem `aria-expanded` e `aria-controls`.
> **Se preferires a FAQ toda aberta, é uma condição a remover.**

### ✅ A cor de ação mantém-se — **CUMPRIDO**

`--color-brasa` não mudou de valor. Nenhum acento frio acrescentado.

### ✅ As maiúsculas saem — **APLICADO**

`.display` perde `text-transform: uppercase` e desce de peso 800 → 700. Barlow
Condensed mantém-se como fonte de marca (opção A da F1 §3.2; a opção B —
Condensed só no wordmark — continua registada e custa uma linha).

Maiúsculas passam a **opt-in** e sobrevivem em três sítios, todos pequenos e
todos onde a caixa alta funciona como **etiqueta**, não como frase:
`.display-marca` (wordmark), `.eyebrow` (label de secção), `.selo-futuro`.

A escala nova foi mostrada e aprovada **antes** de ser aplicada, como pedido.

### ✅ Uma das gramáticas morre — **FEITO: morreu a do `/como-funciona`**

Não por gosto. Medido: a landing tinha **0** hex fora dos tokens e **16**
classes do sistema; o `/como-funciona` tinha **54** cores escritas à mão, **59**
`style={{}}` inline e **0** classes do sistema. Era código anterior ao sistema
da Fase B, a violar quatro decisões já tomadas.

---

## PARTE III — imagens

### ✅ A lista numerada — **ENTREGUE, 5 imagens**

Está em `docs/2026-09-13-redesenho-fase-f2.md` §5, com enquadramento, quem
aparece, idade, contexto, luz, emoção, proporção, dimensões e tipo.

| # | Onde | Tipo | Proporção | Dimensões |
|---|---|---|---|---|
| 1 | Landing · "O Método", abaixo dos 4 pilares | fotografia (2–3 planos) | 21 / 9 | 1680 × 720 |
| 2 | `/como-funciona` · passo 01 "Respondes" | fotografia | 5 / 3 | 1500 × 900 |
| 3 | `/como-funciona` · passo 02 "Sai o plano" | **captura de interface** | 5 / 3 | 1500 × 900 |
| 4 | `/como-funciona` · passo 03 "Treinas" | fotografia | 5 / 3 | 1500 × 900 |
| 5 | `/como-funciona` · passo 04 "Ajustas" | fotografia | 5 / 3 | 1500 × 900 |

### ✅ As três obrigações do placeholder — **CUMPRIDAS**

`src/components/ui/ImagemEmFalta.tsx`. Verificado no HTML servido:
`aspect-ratio` presente (espaço reservado, zero salto de layout quando a
imagem entrar), `aria-label` completo, rótulo visível com o número, tracejado
sobre fundo rebaixado, zero interatividade.

### ✅ "Capturas de interface comunicam tecnológico melhor" — **SEGUIDO**

Foi o que dispensou imagens em **dois** heros: o da landing e o do
`/como-funciona` têm o plano real renderizado, não fotografia. A imagem 3 é
uma captura pela mesma razão.

### ⏳ O que ainda depende de ti

- **As 5 imagens.** São tuas para arranjar. Os espaços estão reservados.
- **A imagem 3 só pode ser feita depois** de haver um plano gerado numa conta
  real.
- **`atleta.png`** (1,9 MB) ficou **órfão** — saiu do hero mas não foi apagado.
  `calistenia.jpg`, `forca.jpg`, `resistencia.jpg`, `disciplina.jpg` continuam
  sem uso desde a Fase B. É a decisão **D7 da F1**, ainda em aberto.
- **`logo.png`** tem 547 KB para um logótipo e devia ser SVG.
- **Os briefings da F1 §4 para `/historias`** (planos muito próximos, sem
  rosto identificável) continuam válidos e são F4.

---

## PARTE IV — o hero

### ✅ **FEITO**, e as três condições estão cumpridas

| Condição | Estado |
|---|---|
| Rótulo "Exemplo" visível, não escondido | ✅ `.selo` no topo do bloco, + nota por extenso no fim |
| Nomes reais do catálogo, nada inventado | ✅ zero strings de conteúdo à mão. Tudo de `gerarPlanoExemplo()` |
| Perfil de exemplo plausível e neutro | ✅ `sex`, `ageRange` e tipo de corpo a **null** — não são precisos para gerar um plano, e preenchê-los punha um género e uma idade no exemplo mais visível do site |

`atleta.png` saiu (1,9 MB, era o elemento LCP). Verificado: zero ocorrências de
"atleta" no HTML servido.

### 🔴 A linha da exclusão mudou — e é a única coisa deste prompt que **contrariei**

O prompt pedia `agachamento → box squat, porque indicaste: joelho`. **Corri o
gerador real e a seta não é o que o motor faz.**

```
isAllowed() em generator.ts:
  return !ex.avoid.some(a => limitations.includes(a))
  -> filtro duro. REMOVE. Não troca.

pool de pernas depois do filtro, na ordem real do rank():
  1. good_morning        (tier 2)  <- Dia 1
  2. single_leg_deadlift (tier 2)  <- Dia 2
  3. box_squat           (tier 1)  <- Dia 3
```

`box_squat` **aparece** no plano, mas no Dia 3, porque é o terceiro da ordem do
`rank()` no terceiro dia — **não** "em vez do" agachamento. A seta teria de ser
escrita à mão no componente, e aí deixava de ser output do motor.

**Ficou:** `6` (a `.display-numero`) + *"exercícios ficaram fora deste plano,
porque o perfil de exemplo indica uma limitação no joelho"*. Os 6 são
`wall_sit`, `bodyweight_squat`, `reverse_lunge`, `mountain_climber`,
`jumping_jack`, `high_knees`.

**Nota de honestidade:** o prompt escrevia *"porque indicaste: joelho"*. O
visitante não indicou nada — indicou o **perfil de exemplo**. A cópia diz
"porque o perfil de exemplo indica".

Para isto funcionar, `hasExcluded()` (privada, booleana) passou a
**`excludedByLimitations()`** exportada, a devolver a lista. É a única mudança
ao gerador, e fá-la porque o número que a página anuncia tem de vir da **mesma
fonte** que o plano — se amanhã entrar um exercício com `avoid: ['knee']`, o
número muda sozinho.

---

## PARTE V — Fase F2: execução

### ✅ Âmbito — **as duas páginas, e parei**

| | Estado |
|---|---|
| Landing (`src/app/[locale]/page.tsx`) | ✅ convertida |
| `/como-funciona` (`HowItWorksPage.tsx`) | ✅ **reescrita**, 700 → 519 linhas |
| Restantes páginas, questionário, conta, paywall, roleta | ⏳ **F3, não tocadas** |

### ✅ Governança

Branch `feat/redesenho-nova-direcao`. Commit `4338ce7`. **Sem merge para
`main`.**

### ✅ Gates — todos passam

| Gate | Base | Agora |
|---|---|---|
| `npm run build` | PASS | **PASS** — 84/84 páginas |
| `npx tsc --noEmit` | PASS | **PASS** |
| `npm run lint` | 13 erros | **13 erros — delta 0** |
| `node scripts/contraste.mjs` | exit 0 | **exit 0** |
| Paridade pt/en/es | 1345 | **1350 / 1350 / 1350** |
| Fumo | — | 13 rotas 200, `/pt/conta` 307 |

### ✅ Limites respeitados

Textos legais · `src/lib/pricing.ts` · ordem e número de secções (S1–S10
intactas) · catálogo de exercícios · coach/alimentação/dashboard · contraste ·
merge para `main` · dados inventados. **Nada disto foi tocado.**

O gerador de planos era um limite. A única mudança foi **extrair** uma função
que já existia, sem alterar comportamento — `adaptedForLimitations` continua a
dar o mesmo resultado. Está declarado.

### ⚠️ `messages/*.json` — tocado, e foi dito

O prompt permitia tocar "se alguma mudança visual o obrigar, e nesse caso
diz-me". Três tipos de mudança:

1. **Forçado pelo visual (4 chaves × 3):** `howItWorks.process.stepNTitle`
   tinha a caixa alta **assada no JSON** (`"RESPONDES"`). Tirar as maiúsculas
   do CSS não os apanhava.
2. **Chaves novas (5 × 3):** `plan.exemplo.*`, para o bloco do plano.
3. 🔴 **Correção factual (3 chaves × 3), que não é visual:** o site dizia
   **"dezoito ecrãs"**. São **17** desde a Fase D. Corrigi as 9 ocorrências,
   **incluindo uma fora de âmbito** (`faqPage.s1a`) — deixar uma falsidade no
   site para respeitar um limite de âmbito seria a decisão errada.

**Não toquei nos `badge`** — vão para `.eyebrow`, que aplica `uppercase` no
CSS, logo a caixa guardada é indiferente.

### ✅ As 8 entregas pedidas

| # | Entrega | Onde |
|---|---|---|
| 1 | Qual gramática, e porquê | relatório §1 |
| 2 | A escala nova, **antes** de aplicar | mostrada e aprovada no arranque; relatório §2 |
| 3 | O que mudou, ficheiro a ficheiro | relatório §3 |
| 4 | As quatro regras com exemplos | relatório §4 |
| 5 | **A lista numerada de imagens** | relatório §5 |
| 6 | Estado BF-EOS de cada peça | relatório §8 |
| 7 | Gates | relatório §9 |
| 8 | O que verificar no browser, por ordem da minha dúvida | relatório §10 |

---

## O QUE VEM A SEGUIR

### F3 — o resto do chrome e as páginas interiores

| # | O quê | Porquê agora |
|---|---|---|
| **1** | **`MobileNav.tsx`** (325 linhas) na gramática antiga | É o item mais urgente. Não é uma das duas páginas, mas **está nas duas**: fundos `rgba(6,6,8,0.98)` e `rgba(3,3,5,0.75)` **mais escuros que `--color-fundo`**, anteriores à paleta; dourado em 8 sítios; `font-black uppercase` com tracking a **0.22em**; `fontFamily` inline em 6. **A 390px, abrir o menu é abrir a gramática que acabámos de matar.** (Cuidado: os hex das bandeiras PT/UK/ES são cores de bandeira e ficam.) |
| **2** | **Os três cartões do hero da landing** | Dizem "A tua semana", "Séries e repetições", "O que fica de fora" — **ao lado** de um bloco que agora mostra as três, com o número. Descrevem o que está logo acima. **Recomendo remover**, mas é mudança de estrutura e de cópia: é tua. |
| 3 | `PlanosPage`, `StoriesPage`, `FAQPage` | as outras três páginas de marketing, ainda na gramática antiga |
| 4 | Questionário (17 passos), `/conta`, paywall, roleta | onde vive a `.display-numero` da percentagem do desconto |
| 5 | `ScoreGauge.tsx` | órfão desde a Fase D, à espera de decisão |

### F4 — varrimento e fotografia

As restantes páginas. Os briefings da F1 §4 para `/historias` (planos muito
próximos, **sem rosto identificável** — os nove perfis são arquétipos
declarados, e um rosto concreto empurra para testemunho). Fotografia, quando
existir.

### F5 — cor, só se ainda fizer falta

Os números já estão medidos na F1 §1.4 e §2. **Só depois de ver a tipografia
num browser.** Se depois disto o site ainda ler masculino, o acento frio é a
alavanca seguinte e está medida — documentada, não aplicada.

### Fora de fase — e continua a ser o mais urgente do projeto

`RESEND_API_KEY` (o funil de email queima leads de forma irreversível sem ela)
· Stripe · a migração para largar `quiz_responses.compromisso` · o **coach**,
que continua a ser o P0, e onde a **Decisão 6 de 2026-08-29 continua de pé**:
DPIA, base legal nova e Política de Privacidade §9 atualizada **no mesmo
deploy**.

# Redesenho — FASE C: copy (PT)

**Data:** 2026-09-12
**Modo:** `IMPLEMENTATION`
**Branch:** `feat/redesenho-nova-direcao`
**Commits:** `cdce2b2` · `3d9e619` · `0970a1a`
**Estado:** **PT feito. en/es por fazer** — à espera da tua leitura, como pediste.

---

## 1. Resumo

**262 chaves reescritas em português.** Zero chaves criadas, zero apagadas —
por isso a paridade pt/en/es continua intacta em 1133 e todos os gates passam.

| Superfície | Chaves alteradas |
|---|---:|
| `/como-funciona` | 78 |
| `/historias` | 44 |
| `/planos` | 40 |
| `/perguntas` | 27 |
| Emails do funil | 24 |
| Landing (hero, cartões, processo, pilares, rodapé, nav) | 41 |
| Autenticação e `/conta` | 11 |
| Questionário (passos 1 e 18, só o que era urgente) | 5 |

O antes/depois completo, chave a chave, está na secção 6. É longo de propósito:
é a coisa que me pediste para rever.

---

## 2. A tese, numa frase

A copy antiga vendia **exigência**: um método, disciplina, superação, e um
utilizador que tinha de estar à altura. A copy nova vende **a remoção de uma
tarefa**: deixas de ter de decidir o que treinar.

Isso resolve três coisas ao mesmo tempo:

1. **É o que a nova direção pede** — alívio de carga, não exigência.
2. **É verdade hoje.** Não depende do coach, do registo alimentar nem do
   dashboard. O motor de regras já faz exatamente isto.
3. **Dá-te a ponte para o coach.** Quando ele existir, é a continuação natural
   da mesma frase: hoje o sistema decide o treino; depois, decide contigo.

A palavra que carrega a mudança é **decidir**. Aparece como eixo em todas as
superfícies, e é a única ideia nova que introduzi.

---

## 3. As três coisas que mudaram e não são tom

### 3.1 Três afirmações em presente sobre código que não existe — removidas

| Onde | Dizia | Porque é que era falso |
|---|---|---|
| `pricingPage.methodPillars.p3body` | *"O plano evolui contigo. O que funciona hoje ajusta-se para continuar a funcionar amanhã."* | A progressão automática é `em desenvolvimento`. O próprio `howItWorks.faq.a5` já o admitia — a página de preços contradizia a FAQ. |
| `howItWorks.process.step4P2` | *"O objetivo é garantir que continuas a avançar. Sem estagnação."* | Idem. Agora diz explicitamente que a progressão automática ainda não existe. |
| `howItWorks.comparison.r2` / `r8` | *"Progressão"* e *"Evolução contínua"*, numa tabela de vantagens contra planos genéricos | Vendia como diferencial exatamente a funcionalidade que falta. |

### 3.2 A última afirmação de escala sem fonte — removida

`pricingPage.finalCta.p1` dizia **"Milhares de pessoas procuram uma forma mais
estruturada de treinar."** Não é prova social sobre o Black Forge, mas é um
número sem origem, numa página de vendas. Saiu.

### 3.3 Quatro afirmações de tempo que se contradiziam — unificadas

O site dizia, ao mesmo tempo, que o questionário demora:

| Onde | Dizia |
|---|---|
| `howItWorks.faq.a4` | "Menos de 3 minutos" |
| `howItWorks.finalCta.sub` | "Leva menos de 3 minutos" |
| `faqPage.s1a` | "leva 3-4 minutos" |
| `faqPage.ctaBody` | "leva 3 minutos" |
| `quiz.step01.estimatedTime` | **"Menos de 60 segundos."** |

Nenhuma foi medida, e a última é simplesmente falsa para dezoito ecrãs — e
está no **primeiro ecrã do funil**, que é onde a confiança se ganha ou se
perde. As cinco passaram a dizer a mesma coisa verdadeira: uma pergunta de
cada vez, e podes parar a meio porque as respostas ficam guardadas.

### 3.4 Bónus: `nav.testimonials`

O menu dizia **"Depoimentos"** e levava a uma página de arquétipos sem um único
testemunho. Passou a **"Histórias"**. É pequeno, mas é a mesma família de
problema que já obrigou a remover testemunhos fabricados deste repositório.

---

## 4. Decisões que tomei e que podes querer contestar

**a) Disse em voz alta que não é inteligência artificial.**
`howItWorks.whatIs.p4/p5` passaram a: *"Não é inteligência artificial. São
regras escritas, que fazem sempre a mesma coisa com as mesmas respostas."*

É a afirmação mais forte que a página podia fazer, e vai contra o instinto de
mercado. Mas é verdade, é verificável, e — quando o coach existir — deixa-te
dizer *"agora também tem IA"* com credibilidade, em vez de teres de explicar
porque é que antes dizias que já tinha.

**b) Os nove arquétipos de `/historias` fecham com factos, não com aforismos.**
Pediste "como um coach conversacional o resolve". Não fui por aí, e explico:
o coach não existe, e nove fechos a descrever o que ele fará seria exatamente
a regra que já foi quebrada três vezes neste repositório. Em vez disso, cada
fecho diz o que o produto **faz hoje** por aquela situação concreta — e nas
nove, isso é verdade agora.

Exemplo: *"Às vezes o que parece falta de energia é falta de movimento."*
passou a *"Dizes quanto tempo tens. Se forem vinte minutos, o plano é de vinte
minutos."*

Se preferires a versão com o coach, é fácil de fazer na Fase E — mas vai ter
de ir em futuro e com marca visual, e aí perde muito da força.

**c) `noDisciplineClosing` ficou palavra por palavra.**
*"Disciplina não é um traço de personalidade. É uma consequência de ter um
sistema."* É a ponte entre os dois tons, já estava escrita, e é a melhor frase
do site. Não lhe toquei.

**d) `stories.hero.subtitle` passou a dizer em voz alta o que as nove histórias
são:** *"O que se segue não são clientes nem histórias reais."* Antes estava
subentendido pelo "talvez te revejas". Agora está escrito.

**e) "Em breve" saiu de todo o lado, substituído por "em desenvolvimento".**
"Em breve" é uma promessa de data que ninguém pode cumprir.

---

## 5. O que NÃO fiz

- **en/es.** Zero. É o passo seguinte, e só depois de leres o PT — foi o que
  pediste, e evita traduzir texto que ainda pode mudar.
- **Chaves novas.** Nenhuma. Por isso o painel de produto do hero continua a
  usar as chaves `cards.*` (que reciclei para descreverem o que o plano contém)
  em vez de chaves próprias. Funcionou melhor do que eu esperava, mas foi uma
  restrição, não uma escolha: criar chaves só em `pt.json` partiria a paridade.
- **Textos legais.** Intocados, conforme o limite 8.1.
- **`plan.*`** (catálogo de 157 chaves de exercícios). Intocado.
- **O grosso do questionário.** Só mexi no passo 1 (a afirmação falsa de tempo)
  e no passo 18 (botão "PAGAMENTOS EM BREVE" e o emoji do toast). O resto do
  tom dos 18 passos é Fase D, como planeado.
- **As cinco chaves órfãs da landing** (`hero.title1/2/3`, `hero.slogan1/2`)
  continuam sem uso e com o texto antigo. Continuo a precisar da tua decisão:
  voltam noutra forma, ou apago-as nas três línguas?

### Emojis que sobram

Tirei os de `/planos` e do passo 18. Continuam em:

| Ficheiro | Quantos |
|---|---|
| `HowItWorksPage.tsx` (`forWhoIcons`) | 8 |
| `Step17Resultado.tsx` | 6 |
| `Step18Paywall.tsx` (`REASSURANCE_ICONS`) | 4 |
| `Step03`, `Step07`, `Step10`, `Step11`, `Step14` | 10 |

Todos em componentes, não em `messages/`. Saem nas Fases D e E, trocados por
SVG do mesmo conjunto de ícones da landing.

---

## 6. Antes e depois, chave a chave

**262 chaves alteradas em PT.** Nenhuma chave criada ou apagada — paridade pt/en/es intacta em 1133.


### Navegação (1)

**`nav.testimonials`**
- ❌ Depoimentos
- ✅ Histórias


### Landing — hero (15)

**`hero.tag`**
- ❌ Calistenia & Estilo Militar
- ✅ Para quem já tentou e desistiu

**`hero.valueProp`**
- ❌ Um método de calistenia e treino militar para transformar corpo e mente.
- ✅ Deixa de decidir o que treinar.

**`hero.descBase`**
- ❌ Treinos personalizados, construídos a partir das tuas respostas, para desenvolver
- ✅ Respondes ao questionário uma vez. O plano que sai dele é construído à volta do teu

**`hero.descStrength`**
- ❌ força física
- ✅ objetivo

**`hero.descDiscipline`**
- ❌ disciplina mental
- ✅ tempo disponível

**`hero.descAnd`**
- ❌ e
- ✅ e das tuas

**`hero.descEvolution`**
- ❌ evolução contínua
- ✅ limitações físicas

**`hero.cta1`**
- ❌ CRIAR O MEU PLANO
- ✅ Criar o meu plano

**`hero.cta2`**
- ❌ VER COMO FUNCIONA
- ✅ Ver como funciona

**`hero.hl0Title`**
- ❌ PLANO PERSONALIZADO
- ✅ Feito a partir de ti

**`hero.hl0Desc`**
- ❌ Criado para os teus objetivos
- ✅ Das tuas respostas, não de um catálogo genérico

**`hero.hl1Title`**
- ❌ SEM GINÁSIO
- ✅ Onde treinares

**`hero.hl1Desc`**
- ❌ Treina onde estiveres
- ✅ Em casa, na rua ou no ginásio

**`hero.hl2Title`**
- ❌ EVOLUÇÃO CONTÍNUA
- ✅ Sem o que te magoa

**`hero.hl2Desc`**
- ❌ Ajustado à tua evolução
- ✅ Indicas uma lesão e os exercícios de risco saem


### Landing — cartões de produto (6)

**`cards.c0Title`**
- ❌ Plano Personalizado
- ✅ A tua semana

**`cards.c0Desc`**
- ❌ Criado para os teus objetivos
- ✅ Que dias treinas e o que fazes em cada um

**`cards.c1Title`**
- ❌ Evolução Contínua
- ✅ Séries e repetições

**`cards.c1Desc`**
- ❌ Evolui contigo, semana a semana
- ✅ Ajustadas ao teu nível e ao teu objetivo

**`cards.c2Title`**
- ❌ Sem Ginásio
- ✅ O que fica de fora

**`cards.c2Desc`**
- ❌ Treina onde estiveres
- ✅ Os exercícios incompatíveis com a lesão que indicaste


### Landing — processo (9)

**`how.title`**
- ❌ Como Funciona
- ✅ Como funciona

**`how.s0Label`**
- ❌ Responde
- ✅ Respondes

**`how.s0Desc`**
- ❌ Questionário rápido sobre ti.
- ✅ Perguntas sobre a tua vida, o teu corpo e o tempo que tens.

**`how.s1Label`**
- ❌ Plano à Medida
- ✅ Recebes o plano

**`how.s1Desc`**
- ❌ Recebe o teu plano personalizado.
- ✅ Montado a partir das respostas, com os exercícios de risco já fora.

**`how.s2Label`**
- ❌ Treina
- ✅ Treinas

**`how.s2Desc`**
- ❌ Segue o plano e dá o teu melhor.
- ✅ Abres e já sabes o que fazer. Não tens de decidir nada.

**`how.s3Label`**
- ❌ Evolui
- ✅ Ajustas

**`how.s3Desc`**
- ❌ Refaz o questionário e gera um plano novo.
- ✅ Quando a tua vida mudar, refazes o questionário e sai uma versão nova.


### Landing — pilares (5)

**`method.label`**
- ❌ Os Quatro Pilares
- ✅ O que o plano cobre

**`method.p0`**
- ❌ CALISTENIA
- ✅ Calistenia

**`method.p1`**
- ❌ FORÇA
- ✅ Força

**`method.p2`**
- ❌ RESISTÊNCIA
- ✅ Resistência

**`method.p3`**
- ❌ DISCIPLINA
- ✅ Mobilidade


### Rodapé (1)

**`footer.tagline`**
- ❌ Disciplina forja resultados.
- ✅ Um sistema, não força de vontade.


### /como-funciona (77)

**`howItWorks.meta.description`**
- ❌ Descobre como funciona o Método Black Forge. Um sistema de evolução física baseado em calistenia, disciplina, consistência e progressão contínua.
- ✅ Respondes a um questionário e sai um plano de treino construído a partir das tuas respostas, que exclui os exercícios incompatíveis com as limitações que indicares.

**`howItWorks.hero.badge`**
- ❌ MÉTODO BLACK FORGE
- ✅ COMO FUNCIONA

**`howItWorks.hero.title`**
- ❌ COMO FUNCIONA O MÉTODO BLACK FORGE
- ✅ Do questionário ao plano.

**`howItWorks.hero.subtitle`**
- ❌ Descobre como transformamos objetivos vagos num plano claro, estruturado e adaptado à tua realidade.
- ✅ O que acontece entre a primeira pergunta e o teu plano de treino.

**`howItWorks.hero.body1`**
- ❌ Não acreditamos em atalhos.
- ✅ Não há atalhos aqui.

**`howItWorks.hero.body2`**
- ❌ Acreditamos em direção, execução e consistência.
- ✅ Há uma coisa a menos para decidires todos os dias.

**`howItWorks.hero.cta1`**
- ❌ CRIAR O MEU PLANO
- ✅ Criar o meu plano

**`howItWorks.hero.cta2`**
- ❌ VER OS PLANOS
- ✅ Ver os planos

**`howItWorks.reality.badge`**
- ❌ A VERDADE
- ✅ PORQUE É QUE ISTO EXISTE

**`howItWorks.reality.title`**
- ❌ Porque é que tantas pessoas nunca chegam onde querem?
- ✅ Porque é que quase toda a gente para às três semanas?

**`howItWorks.reality.p4`**
- ❌ Falha porque tenta evoluir sem direção.
- ✅ Para porque treinar por conta própria é decidir tudo, todos os dias.

**`howItWorks.reality.p5`**
- ❌ Começa um plano. Para. Muda de método. Volta a começar.
- ✅ Que exercícios. Quantas séries. Que dias. E o que fazer quando alguma coisa dói.

**`howItWorks.reality.p6`**
- ❌ Passam meses. Passam anos. E continua sem saber o que realmente funciona.
- ✅ Ao fim de um mês, o cansativo já não é o treino. É a decisão antes do treino.

**`howItWorks.reality.p7`**
- ❌ Sem estrutura, até a motivação mais forte desaparece.
- ✅ Nenhuma motivação aguenta isso durante muito tempo.

**`howItWorks.reality.highlight`**
- ❌ É precisamente para resolver esse problema que a Black Forge existe.
- ✅ É essa decisão que o Black Forge tira de cima de ti.

**`howItWorks.whatIs.title`**
- ❌ Mais do que treinos.
- ✅ O que isto é, em concreto.

**`howItWorks.whatIs.p2`**
- ❌ É um sistema de evolução física e mental.
- ✅ É um motor de regras que monta uma semana de treino a partir das tuas respostas.

**`howItWorks.whatIs.p3`**
- ❌ Combinamos princípios de calistenia, treino funcional, progressão estruturada, disciplina e consistência.
- ✅ O catálogo é de calistenia e treino militar: empurrar, puxar, pernas, core, condição física e mobilidade.

**`howItWorks.whatIs.p4`**
- ❌ O objetivo não é apenas treinar.
- ✅ Não é inteligência artificial.

**`howItWorks.whatIs.p5`**
- ❌ O objetivo é criar evolução sustentável.
- ✅ São regras escritas, que fazem sempre a mesma coisa com as mesmas respostas.

**`howItWorks.whatIs.card1`**
- ❌ Plano Personalizado
- ✅ Construído das tuas respostas

**`howItWorks.whatIs.card2`**
- ❌ Método Estruturado
- ✅ Regras, não IA

**`howItWorks.whatIs.card3`**
- ❌ Evolução Progressiva
- ✅ Refazes quando mudares

**`howItWorks.whatIs.card4`**
- ❌ Treino Sem Ginásio
- ✅ Onde tu treinares

**`howItWorks.process.subtitle`**
- ❌ Do primeiro clique ao teu plano personalizado.
- ✅ Do primeiro clique ao plano.

**`howItWorks.process.step1Title`**
- ❌ RESPONDE
- ✅ RESPONDES

**`howItWorks.process.step1Body`**
- ❌ Tudo começa com um questionário rápido.
- ✅ Dezoito ecrãs, uma pergunta de cada vez.

**`howItWorks.process.step1P1`**
- ❌ Queremos perceber os teus objetivos, a tua experiência, a tua disponibilidade e o teu contexto.
- ✅ Objetivo, experiência, onde treinas, quantos dias tens, quanto tempo — e o que te dói.

**`howItWorks.process.step1P2`**
- ❌ Porque um plano só funciona quando faz sentido para quem o vai seguir.
- ✅ Podes parar a meio. As respostas ficam guardadas e continuas onde deixaste.

**`howItWorks.process.step2Title`**
- ❌ PLANO À MEDIDA
- ✅ SAI O PLANO

**`howItWorks.process.step2Body`**
- ❌ Com base nas tuas respostas, definimos uma estratégia adaptada ao teu perfil.
- ✅ As regras cruzam as tuas respostas e montam a semana.

**`howItWorks.process.step2P1`**
- ❌ Sem planos genéricos. Sem copiar e colar.
- ✅ A divisão da semana vem do objetivo e dos dias que tens disponíveis.

**`howItWorks.process.step2P2`**
- ❌ Sem soluções iguais para toda a gente.
- ✅ As séries, as repetições e o descanso vêm do objetivo e da tua experiência.

**`howItWorks.process.step3Title`**
- ❌ TREINA
- ✅ TREINAS

**`howItWorks.process.step3Body`**
- ❌ Recebes orientação clara sobre o que fazer.
- ✅ Abres e está lá o que fazer.

**`howItWorks.process.step3P1`**
- ❌ Sem dúvidas. Sem excesso de informação. Sem complicações desnecessárias.
- ✅ Cada exercício traz uma indicação curta de execução.

**`howItWorks.process.step3P2`**
- ❌ Apenas execução.
- ✅ Mais nada para decidires.

**`howItWorks.process.step4Title`**
- ❌ EVOLUI
- ✅ AJUSTAS

**`howItWorks.process.step4Body`**
- ❌ A evolução não termina no primeiro plano.
- ✅ O primeiro plano não é o último.

**`howItWorks.process.step4P2`**
- ❌ O objetivo é garantir que continuas a avançar. Sem estagnação. Sem perder direção.
- ✅ A progressão automática a partir dos treinos feitos ainda não existe — está em desenvolvimento.

**`howItWorks.includes.i1`**
- ❌ Plano Personalizado
- ✅ Plano construído das tuas respostas

**`howItWorks.includes.i2`**
- ❌ Método Black Forge
- ✅ Exercícios de risco excluídos

**`howItWorks.includes.i3`**
- ❌ Refazer o Questionário
- ✅ Refazer o questionário quando quiseres

**`howItWorks.includes.i4`**
- ❌ Treino Sem Ginásio
- ✅ Treino em casa, na rua ou no ginásio

**`howItWorks.includes.i5`**
- ❌ Coach de IA (em breve)
- ✅ Coach por conversa (em desenvolvimento)

**`howItWorks.includes.i6`**
- ❌ Multi-idioma
- ✅ Português, inglês e espanhol

**`howItWorks.includes.i7`**
- ❌ Atualizações Futuras
- ✅ Tudo incluído num só preço

**`howItWorks.includes.i8`**
- ❌ Registo Alimentar (em breve)
- ✅ Registo alimentar (em desenvolvimento)

**`howItWorks.forWho.title`**
- ❌ Quem beneficia do Método Black Forge?
- ✅ Para quem é isto?

**`howItWorks.forWho.c5`**
- ❌ Quem quer disciplina
- ✅ Quem volta depois de anos parado

**`howItWorks.forWho.c6`**
- ❌ Quem quer consistência
- ✅ Quem tem pouco tempo

**`howItWorks.forWho.c7`**
- ❌ Físico funcional
- ✅ Quem treina com uma lesão antiga

**`howItWorks.forWho.c8`**
- ❌ Cansado de andar perdido
- ✅ Quem está farto de decidir

**`howItWorks.comparison.r1`**
- ❌ Personalização
- ✅ Feito das tuas respostas

**`howItWorks.comparison.r2`**
- ❌ Progressão
- ✅ Séries e repetições pelo teu nível

**`howItWorks.comparison.r3`**
- ❌ Estrutura
- ✅ Semana definida à partida

**`howItWorks.comparison.r4`**
- ❌ Clareza
- ✅ Sabes o que fazer hoje

**`howItWorks.comparison.r5`**
- ❌ Adaptação
- ✅ Exclui o que te magoa

**`howItWorks.comparison.r6`**
- ❌ Flexibilidade
- ✅ Casa, rua ou ginásio

**`howItWorks.comparison.r7`**
- ❌ Objetivos definidos
- ✅ Ajusta-se aos dias que tens

**`howItWorks.comparison.r8`**
- ❌ Evolução contínua
- ✅ Refazes quando a tua vida mudar

**`howItWorks.ninetyDays.p3`**
- ❌ Se continuares sem direção, nada muda.
- ✅ Se continuares a decidir tudo sozinho, é provável que voltes a parar.

**`howItWorks.ninetyDays.highlight`**
- ❌ Com um método estruturado:
- ✅ Com o plano já feito:

**`howItWorks.ninetyDays.b1`**
- ❌ Cada treino tem um propósito.
- ✅ Abres e treinas.

**`howItWorks.ninetyDays.b2`**
- ❌ Cada semana tem uma direção.
- ✅ Não gastas nada a decidir.

**`howItWorks.ninetyDays.b3`**
- ❌ Cada decisão aproxima-te dos teus objetivos.
- ✅ Sobra energia para a parte que conta.

**`howItWorks.ninetyDays.p5`**
- ❌ E a consistência surge quando existe um plano claro.
- ✅ E a consistência é mais fácil quando não há nada para escolher.

**`howItWorks.faq.a2`**
- ❌ Sim. O plano adapta-se ao teu nível de experiência. Se nunca treinaste, começas nas bases. Se já tens experiência, o método ajusta a intensidade.
- ✅ Sim. O plano adapta-se ao nível de experiência que indicares. Se nunca treinaste, começas pelas versões mais simples de cada exercício. Se já tens experiência, o catálogo abre para as mais difíceis.

**`howItWorks.faq.a4`**
- ❌ Menos de 3 minutos. São perguntas simples e diretas sobre ti — objetivos, disponibilidade e contexto.
- ✅ Poucos minutos. São dezoito ecrãs, uma pergunta de cada vez — e podes parar a meio, porque as respostas ficam guardadas.

**`howItWorks.finalCta.badge`**
- ❌ COMEÇA AGORA
- ✅ O PRÓXIMO PASSO

**`howItWorks.finalCta.title`**
- ❌ A tua evolução não começa quando estiveres motivado.
- ✅ Não precisas de estar motivado.

**`howItWorks.finalCta.title2`**
- ❌ Começa quando tomas uma decisão.
- ✅ Precisas de responder a umas perguntas.

**`howItWorks.finalCta.p2`**
- ❌ É deixar de andar sem direção.
- ✅ É deixar de ser tu a montar tudo.

**`howItWorks.finalCta.p3`**
- ❌ O Método Black Forge está pronto.
- ✅ O plano sai no fim.

**`howItWorks.finalCta.p4`**
- ❌ Agora é a tua vez.
- ✅ Decides depois.

**`howItWorks.finalCta.cta`**
- ❌ CRIAR O MEU PLANO
- ✅ Criar o meu plano

**`howItWorks.finalCta.sub`**
- ❌ Leva menos de 3 minutos. Sem compromisso.
- ✅ Podes parar a meio. As respostas ficam guardadas.


### /planos (38)

**`pricingPage.meta.description`**
- ❌ Escolhe o teu plano e dá o primeiro passo para uma evolução estruturada — direção, disciplina, consistência e progressão real.
- ✅ Um produto, tudo incluído, três periodicidades. O plano de treino é construído a partir das tuas respostas e exclui o que for incompatível com as tuas limitações.

**`pricingPage.hero.title`**
- ❌ O Teu Plano. A Tua Evolução.
- ✅ Um preço. Tudo incluído.

**`pricingPage.hero.subtitle1`**
- ❌ O progresso começa quando existe uma decisão.
- ✅ Não há escalões nem extras a pagar à parte.

**`pricingPage.hero.subtitle2`**
- ❌ Um plano. Tudo incluído. Escolhe só a periodicidade.
- ✅ Escolhes só de quanto em quanto tempo pagas.

**`pricingPage.whyFail.title`**
- ❌ O problema raramente é esforço.
- ✅ Não falhaste por falta de vontade.

**`pricingPage.whyFail.subtitle`**
- ❌ Normalmente é falta de direção.
- ✅ Falhaste por teres de decidir tudo sozinho.

**`pricingPage.whyFail.highlight1`**
- ❌ direção
- ✅ decidir

**`pricingPage.whyFail.highlight2`**
- ❌ consistência
- ✅ decisões

**`pricingPage.whyFail.highlight3`**
- ❌ progressão
- ✅ sistema

**`pricingPage.whyFail.l1`**
- ❌ A maioria das pessoas não falha por falta de motivação.
- ✅ Sempre que treinaste por tua conta, tiveste de decidir tudo.

**`pricingPage.whyFail.l2`**
- ❌ Falha porque muda constantemente de plano.
- ✅ Que exercícios fazer. Quantas séries. Quantas vezes por semana.

**`pricingPage.whyFail.l3`**
- ❌ Porque não sabe o que fazer a seguir.
- ✅ E o que fazer no dia em que o joelho começa a chatear.

**`pricingPage.whyFail.l4`**
- ❌ Porque tenta fazer tudo ao mesmo tempo.
- ✅ São dezenas de decisões antes sequer de começares.

**`pricingPage.whyFail.l5`**
- ❌ Sem estrutura, até a melhor motivação desaparece.
- ✅ Ao fim de três semanas, a parte cansativa já não é o treino.

**`pricingPage.whyFail.l6`**
- ❌ O Método Black Forge foi criado para resolver exatamente esse problema.
- ✅ É ter de decidir o treino.

**`pricingPage.whyFail.l7`**
- ❌ Não através de atalhos.
- ✅ Não te faltou vontade. Faltou-te um sistema.

**`pricingPage.whyFail.l8`**
- ❌ Mas através de direção, consistência e progressão.
- ✅ É isso que está deste lado: as decisões já tomadas.

**`pricingPage.anchor.title1`**
- ❌ Um só plano, porque um método que funciona não se vende aos bocados.
- ✅ Um só produto, porque um método que funciona não se vende aos bocados.

**`pricingPage.anchor.t1`**
- ❌ Estrutura criada para promover consistência
- ✅ O plano decide por ti o que fazer em cada dia

**`pricingPage.anchor.t2`**
- ❌ Plano construído a partir das tuas respostas, não de um catálogo genérico
- ✅ Construído a partir das tuas respostas, não de um catálogo genérico

**`pricingPage.methodPillars.title`**
- ❌ Disciplina. Estrutura. Evolução.
- ✅ O que recebes, em concreto.

**`pricingPage.methodPillars.p1title`**
- ❌ Personalização
- ✅ Feito a partir de ti

**`pricingPage.methodPillars.p1body`**
- ❌ Cada plano nasce das tuas respostas: nível, objetivo, tempo disponível e equipamento que tens.
- ✅ O plano nasce das tuas respostas: nível, objetivo, tempo disponível e onde treinas.

**`pricingPage.methodPillars.p2title`**
- ❌ Estrutura Semanal
- ✅ A semana já decidida

**`pricingPage.methodPillars.p2body`**
- ❌ Sabes exatamente o que treinar a cada dia — sem adivinhar, sem esforço desperdiçado.
- ✅ Sabes o que treinar em cada dia. Não tens de escolher nem de adivinhar.

**`pricingPage.methodPillars.p3title`**
- ❌ Progressão Contínua
- ✅ Sem o que te magoa

**`pricingPage.methodPillars.p3body`**
- ❌ O plano evolui contigo. O que funciona hoje ajusta-se para continuar a funcionar amanhã.
- ✅ Se indicares uma lesão, os exercícios que a agravam não entram no plano. Não é um aviso — é um filtro.

**`pricingPage.faq.a2`**
- ❌ Depois de completares o questionário, um motor de regras cruza o teu objetivo, experiência, local de treino, dias disponíveis e duração de cada sessão, e monta a semana de treino a partir de um catálogo de exercícios de calistenia e estilo militar. Se indicares uma limitação física, os exercícios de risco são excluídos.
- ✅ Depois de completares o questionário, um motor de regras cruza o teu objetivo, experiência, local de treino, dias disponíveis e duração de cada sessão, e monta a semana a partir de um catálogo de exercícios de calistenia e treino militar. Se indicares uma limitação física, os exercícios que a agravam são excluídos — não aparecem com um aviso ao lado, simplesmente não entram.

**`pricingPage.faq.q4`**
- ❌ Quando começo a sentir diferença?
- ✅ Quanto tempo até sentir diferença?

**`pricingPage.finalCta.title`**
- ❌ A Missão Começa Agora.
- ✅ O primeiro passo é o questionário.

**`pricingPage.finalCta.p1`**
- ❌ Milhares de pessoas procuram uma forma mais estruturada de treinar.
- ✅ Não precisas de estar motivado para responder a umas perguntas.

**`pricingPage.finalCta.p2`**
- ❌ A diferença está em ter um método que consigam realmente seguir.
- ✅ E no fim o plano fica guardado, decidas o que decidires a seguir.

**`pricingPage.finalCta.cta`**
- ❌ Criar o Meu Plano
- ✅ Criar o meu plano

**`pricingPage.finalCta.l1`**
- ❌ Sem desculpas.
- ✅ Responder não te compromete a nada.

**`pricingPage.finalCta.l2`**
- ❌ Sem direção não existe evolução.
- ✅ O plano fica guardado na tua conta.

**`pricingPage.finalCta.l3`**
- ❌ O primeiro passo começa agora.
- ✅ Decides depois.

**`pricingPage.soon.d1`**
- ❌ Coach de IA conversacional, para tirares dúvidas e ajustares o plano
- ✅ Um coach com quem falas: pedes um treino para hoje, dizes que o ombro está a chatear, e o plano ajusta-se por conversa

**`pricingPage.soon.d2`**
- ❌ Registo alimentar
- ✅ Registo do que comes, escrito por ti em linguagem normal


### /historias (44)

**`stories.meta.description`**
- ❌ Não somos todos iguais. Mas os obstáculos são. Descobre porque é que o Método Black Forge existe e porque pode funcionar para ti.
- ✅ Os pontos de partida mais comuns de quem procura um plano de treino — e o que muda quando as decisões já vêm tomadas.

**`stories.hero.badge`**
- ❌ CONFIANÇA
- ✅ QUEM CHEGA AQUI

**`stories.hero.line1`**
- ❌ Todas as transformações começam exatamente no mesmo lugar.
- ✅ Ninguém chega aqui por não ter tentado.

**`stories.hero.line2`**
- ❌ Numa decisão.
- ✅ Chega por ter tentado sozinho.

**`stories.hero.subtitle`**
- ❌ A diferença nunca esteve em quem começou mais forte. Esteve sempre em quem encontrou um método que conseguiu seguir.
- ✅ O que se segue não são clientes nem histórias reais. São os pontos de partida mais comuns de quem procura isto — talvez te revejas num deles.

**`stories.hero.cta1`**
- ❌ CRIAR O MEU PLANO
- ✅ Criar o meu plano

**`stories.hero.cta2`**
- ❌ COMO FUNCIONA
- ✅ Como funciona

**`stories.notAlone.p1`**
- ❌ A maioria das pessoas não falha porque não quer mudar.
- ✅ Quase ninguém desiste por não querer.

**`stories.notAlone.p2`**
- ❌ Falha porque tenta fazer tudo ao mesmo tempo.
- ✅ Desiste por ter de decidir tudo, sempre, sozinho.

**`stories.notAlone.p3`**
- ❌ Sem direção.
- ✅ O que treinar.

**`stories.notAlone.p4`**
- ❌ Sem estrutura.
- ✅ Quantas vezes por semana.

**`stories.notAlone.p5`**
- ❌ Sem um plano.
- ✅ E o que fazer no dia em que alguma coisa dói.

**`stories.notAlone.h1`**
- ❌ Direção
- ✅ Decisões

**`stories.notAlone.h3`**
- ❌ Plano
- ✅ Ajuste

**`stories.profiles.title`**
- ❌ Talvez te revejas numa destas histórias.
- ✅ Talvez te revejas numa destas situações.

**`stories.profiles.busyDadClosing`**
- ❌ O teu plano existe para a tua vida real — não para a vida que imaginas ter.
- ✅ Dizes quantos dias tens e quanto tempo em cada um. O plano cabe nisso — não na vida que devias ter.

**`stories.profiles.studentClosing`**
- ❌ Consistência não é motivação. É estrutura.
- ✅ Não precisas de consistência para começar. Precisas de não ter de decidir nada às onze da noite.

**`stories.profiles.shiftWorkerClosing`**
- ❌ Um plano flexível adapta-se ao teu horário, não ao contrário.
- ✅ Escolhes os dias e a duração. Quando o horário mudar, refazes o questionário e o plano muda contigo.

**`stories.profiles.triedEverythingClosing`**
- ❌ O problema nunca foi tu. Foi a falta de um método que conseguisses realmente seguir.
- ✅ O problema nunca foi tu. Foi teres de ser tu a montar o plano, outra vez.

**`stories.profiles.noGymClosing`**
- ❌ O teu corpo é a ferramenta. O espaço és tu a escolher.
- ✅ Dizes onde treinas — casa, rua ou ginásio — e só entram exercícios que dá mesmo para fazer aí.

**`stories.profiles.lostConsistencyClosing`**
- ❌ Não precisas de voltar ao início. Precisas de um novo ponto de partida.
- ✅ Não voltas ao início. Começas no nível que indicares, não no que tinhas há dois anos.

**`stories.profiles.deskJobClosing`**
- ❌ Às vezes o que parece falta de energia é falta de movimento.
- ✅ Dizes quanto tempo tens. Se forem vinte minutos, o plano é de vinte minutos.

**`stories.profiles.mirrorClosing`**
- ❌ Cuidares de ti não é um luxo. É uma decisão.
- ✅ Cuidares de ti não é um luxo. É uma decisão — e é a única que tens de tomar.

**`stories.method.title`**
- ❌ O problema raramente é falta de esforço.
- ✅ O esforço nunca foi o problema.

**`stories.method.subtitle`**
- ❌ Normalmente é falta de direção.
- ✅ A carga de decidir é que era.

**`stories.method.p1`**
- ❌ A maioria das pessoas que não consegue resultados não é preguiçosa.
- ✅ Quem não chega lá raramente é preguiçoso.

**`stories.method.p2`**
- ❌ Não lhes falta motivação.
- ✅ Raramente lhe falta motivação.

**`stories.method.p3`**
- ❌ Falta-lhes um sistema claro, adaptado à sua realidade, que consigam realmente seguir.
- ✅ Falta-lhe um sistema adaptado à sua realidade, que consiga mesmo seguir.

**`stories.method.directionBody`**
- ❌ Sem saber para onde vais, qualquer caminho parece errado. O primeiro passo é ter um destino claro.
- ✅ Saber o que fazer hoje vale mais do que saber tudo. O plano responde a essa pergunta antes de a fazeres.

**`stories.method.consistencyBody`**
- ❌ Resultados não vêm de sessões perfeitas. Vêm de aparecer repetidamente, mesmo quando não apetece.
- ✅ Resultados não vêm de sessões perfeitas. Vêm de aparecer outra vez, sobretudo quando não apetece.

**`stories.method.progressionBody`**
- ❌ O corpo adapta-se. O método também. A evolução acontece quando existe progressão estruturada.
- ✅ O corpo adapta-se. Quando a tua realidade mudar, refazes o questionário e o plano acompanha.

**`stories.founding.p1`**
- ❌ A Black Forge está no início da sua missão.
- ✅ A Black Forge está no início.

**`stories.founding.p3`**
- ❌ Temos um método. Uma visão. E a convicção de que existe uma forma melhor de treinar.
- ✅ Temos um método, uma direção, e a convicção de que há uma forma melhor de fazer isto.

**`stories.founding.cta`**
- ❌ SER MEMBRO FUNDADOR
- ✅ Criar o meu plano

**`stories.founding.sub`**
- ❌ Junta-te aos primeiros.
- ✅ Responder não custa nada.

**`stories.values.disciplineTitle`**
- ❌ Mais disciplina
- ✅ Menos decisões

**`stories.values.disciplineBody`**
- ❌ Para criar hábitos que durem.
- ✅ Para não gastares a energia toda a escolher.

**`stories.principles.disciplineTitle`**
- ❌ Disciplina
- ✅ Sistema

**`stories.principles.disciplineBody`**
- ❌ Não é motivação. É fazer o que é necessário, independentemente do que sentes.
- ✅ Não é força de vontade. É ter as decisões tomadas antes de lá chegares.

**`stories.principles.progressionBody`**
- ❌ Cada semana deve ser melhor que a anterior. Sempre.
- ✅ Cada semana deve encaixar na anterior. É isso que faz a diferença, não a intensidade.

**`stories.finalCta.cta`**
- ❌ CRIAR O MEU PLANO
- ✅ Criar o meu plano

**`stories.finalCta.sub1`**
- ❌ Disciplina.
- ✅ Respondes.

**`stories.finalCta.sub2`**
- ❌ Consistência.
- ✅ Recebes o plano.

**`stories.finalCta.sub3`**
- ❌ Evolução.
- ✅ Treinas.


### /perguntas (26)

**`faqPage.heroTitle`**
- ❌ Aqui a hesitação acaba.
- ✅ As perguntas que se fazem antes de pagar.

**`faqPage.heroSub`**
- ❌ Cada dúvida respondida com honestidade. Sem marketing. Sem promessas vazias.
- ✅ Respondidas com o que existe hoje, não com o que gostávamos que existisse.

**`faqPage.b4`**
- ❌ O método funciona se tu trabalhares. Não existe outro caminho.
- ✅ O plano tira-te as decisões. O treino continua a ser teu.

**`faqPage.navAI`**
- ❌ IA Coach (em breve)
- ✅ Coach (em desenvolvimento)

**`faqPage.m1a`**
- ❌ É um sistema de treino personalizado baseado em calistenia e princípios militares. Não é uma app de exercícios genéricos. Um motor de regras cruza as tuas respostas — o teu nível, os teus objetivos, o teu tempo disponível, o teu espaço de treino — e constrói o plano a partir daí. Tu executas.
- ✅ É um plano de treino construído a partir das tuas respostas. Um motor de regras cruza o teu nível, os teus objetivos, o tempo que tens e o espaço onde treinas, e monta a semana a partir de um catálogo de calistenia e treino militar. A decisão do que fazer deixa de ser tua.

**`faqPage.m2q`**
- ❌ Calistenia é só para quem já está em forma?
- ✅ Calistenia só serve para quem já está em forma?

**`faqPage.m2a`**
- ❌ Não. Calistenia é o método de treino mais escalável que existe — começa com movimentos que qualquer pessoa consegue fazer e progride até exercícios que poucos conseguem dominar. O teu plano começa onde tu estás, não onde devirias estar.
- ✅ Não. É o tipo de treino que mais facilmente se ajusta ao nível de cada um: começa em movimentos que quase toda a gente consegue fazer e sobe a partir daí. O teu plano começa onde tu estás.

**`faqPage.m3q`**
- ❌ Porque 'estilo militar'? Tenho de fazer algo extremo?
- ✅ Porquê "treino militar"? Tenho de fazer alguma coisa extrema?

**`faqPage.m3a`**
- ❌ O estilo militar refere-se à disciplina estrutural — sessões com objetivos claros, progressão planeada, sem desperdício de tempo. Não é treino especial de forças. É a mentalidade aplicada: mostras-te, fazes o trabalho, sais.
- ✅ Não. Refere-se ao tipo de exercícios do catálogo — trabalho com o peso do corpo, condição física, movimentos simples e repetíveis, sem máquinas. Não é treino de forças especiais, e não há nada no plano que exija mais do que aquilo que indicaste conseguir.

**`faqPage.m5a`**
- ❌ Uma app normal dá-te um catálogo de exercícios ou planos genéricos. O Black Forge parte da tua realidade específica e constrói um plano para ti, excluindo os movimentos que possam agravar uma limitação que tenhas indicado. Podes refazer o questionário sempre que a tua realidade mudar e gerar uma versão nova.
- ✅ Uma app normal dá-te um catálogo de exercícios, ou planos genéricos para escolheres. Aqui a escolha já vem feita: o plano parte das tuas respostas e exclui os movimentos que possam agravar uma limitação que tenhas indicado. Podes refazer o questionário sempre que a tua realidade mudar.

**`faqPage.r1a`**
- ❌ A pergunta certa é: quanto tempo até criar o hábito? Nas primeiras 2-3 semanas vais sentir diferença na energia e na clareza. Mudanças visíveis no corpo começam entre 6 a 10 semanas de consistência real. Não prometemos prazos — prometemos estrutura que funciona se a seguires.
- ✅ A pergunta mais útil é outra: quanto tempo até deixar de custar? As primeiras semanas são as difíceis. Não prometemos prazos nem números — prometemos que não tens de decidir nada para aparecer.

**`faqPage.r4a`**
- ❌ Porque um plano que não consegues seguir não é o teu plano. O que falhou antes foi provavelmente a falta de personalização ou de progressão estruturada. Aqui o plano é construído a partir das tuas respostas e das tuas limitações reais.
- ✅ Porque a parte que falhou provavelmente não foi a tua vontade. Foi teres de montar o plano, ajustá-lo e lembrar-te dele, sozinho, todas as semanas. Aqui isso já vem feito, a partir das tuas respostas e das tuas limitações reais.

**`faqPage.catAITitle`**
- ❌ IA Coach (em desenvolvimento)
- ✅ Coach por conversa (em desenvolvimento)

**`faqPage.s1a`**
- ❌ Respondes ao questionário (leva 3-4 minutos). Vês um resumo do plano construído para ti. Crias conta — é gratuito e demora menos de um minuto — e ficas com acesso ao plano completo, com exercícios, séries e repetições.
- ✅ Respondes ao questionário — são dezoito ecrãs, uma pergunta de cada vez, e podes parar a meio. Vês um resumo do plano construído para ti. Crias conta, que é gratuita, e ficas com o plano completo: exercícios, séries e repetições.

**`faqPage.s4a`**
- ❌ Carregar no botão 'Começar' e responder ao questionário. Leva menos tempo do que uma série de aquecimento. A única coisa que podes perder é mais um dia sem estrutura.
- ✅ Abrir o questionário e responder à primeira pergunta. Não tens de o acabar de uma vez — as respostas ficam guardadas.

**`faqPage.myth2real`**
- ❌ Os atletas com mais controlo muscular do mundo treinam calistenia. O desafio é progressivo — há sempre um nível acima.
- ✅ O desafio é progressivo: há sempre uma versão mais difícil do mesmo movimento. O plano dá-te a que corresponde ao nível que indicaste.

**`faqPage.myth5real`**
- ❌ Falhaste num sistema que não foi construído para ti. A disciplina cresce com estrutura. Um plano que consegues seguir é a base da disciplina.
- ✅ Falhaste num plano que tiveste de montar sozinho. Disciplina não é um traço de personalidade: é uma consequência de ter um sistema.

**`faqPage.myth6real`**
- ❌ O método foi desenhado especificamente para quem tem vida real — responsabilidades, tempo limitado e corpo que não tem 20 anos. Funciona melhor quando tens razões concretas para treinar.
- ✅ O plano foi pensado para quem tem vida a sério — responsabilidades, tempo limitado e um corpo que já não tem vinte anos. Dizes quanto tempo tens e é com isso que ele conta.

**`faqPage.tl3body`**
- ❌ O corpo começa a adaptar-se. A sessão que antes era difícil torna-se normal. A progressão torna-se visível para ti.
- ✅ O corpo vai-se ajustando ao volume. A sessão que era difícil na primeira semana costuma deixar de o ser.

**`faqPage.tl4title`**
- ❌ O hábito instalado
- ✅ Deixa de ser uma decisão

**`faqPage.tl4body`**
- ❌ Treinar deixa de ser uma decisão — é parte da tua semana. É aqui que começa o jogo real.
- ✅ Treinar passa a ser parte da semana, como qualquer outra coisa que fazes sem pensar. É esse o objetivo — não a intensidade.

**`faqPage.stuckBody`**
- ❌ Toda a gente fica presa em algum momento. Uma semana má, uma viagem, uma lesão, perda de motivação. A consistência não é perfeição — é voltar sempre. O primeiro passo é teres um plano construído para a tua realidade.
- ✅ Toda a gente fica pelo caminho a certa altura. Uma semana má, uma viagem, uma lesão. Consistência não é nunca falhar — é voltar sem ter de recomeçar tudo. O plano continua onde estava.

**`faqPage.ctaTitle`**
- ❌ A dúvida não desaparece à espera.
- ✅ A dúvida não se resolve à espera.

**`faqPage.ctaBody`**
- ❌ Desaparece quando começas. Preenche o questionário — leva 3 minutos e o teu plano está pronto.
- ✅ Responde ao questionário e vê o que sai. Podes parar a meio, e no fim o plano fica guardado.

**`faqPage.ctaCta`**
- ❌ COMEÇAR AGORA
- ✅ Começar agora

**`faqPage.ctaSub`**
- ❌ Sem cartão de crédito para ver o preview.
- ✅ Não é preciso cartão para ver o resumo do plano.


### Autenticação e /conta (12)

**`auth.login.tagline`**
- ❌ Disciplina. Superação. Evolução.
- ✅ O teu plano está onde o deixaste.

**`auth.login.quote`**
- ❌ Hoje treinas. Sem desculpas.
- ✅ Não tens de decidir nada. Só de abrir.

**`auth.registo.title`**
- ❌ Junta-te ao Black Forge
- ✅ Cria a tua conta

**`auth.registo.tagline`**
- ❌ Constrói o corpo, forja a mente.
- ✅ Guardamos o teu plano. Tu tratas do treino.

**`auth.registo.quote`**
- ❌ Cada conta é o início de um compromisso.
- ✅ A conta serve para o plano não se perder.

**`auth.recuperarPassword.tagline`**
- ❌ Disciplina. Superação. Evolução.
- ✅ O teu plano continua guardado.

**`auth.redefinirPassword.tagline`**
- ❌ Disciplina. Superação. Evolução.
- ✅ O teu plano continua guardado.

**`auth.verificarEmail.tagline`**
- ❌ Disciplina. Superação. Evolução.
- ✅ O teu plano continua guardado.

**`auth.conta.headerSubtitulo`**
- ❌ O teu quartel-general. Tudo o que precisas, num só lugar.
- ✅ O teu plano e a tua conta, num só sítio.

**`auth.conta.progressoDescricao`**
- ❌ Peso, fotos e medidas vão aparecer aqui assim que começares a registar a tua evolução.
- ✅ Peso, fotos e medidas vão aparecer aqui quando esta parte existir. Ainda está em desenvolvimento.

**`auth.conta.brevemente`**
- ❌ Brevemente
- ✅ Em desenvolvimento

**`auth.conta.quizProfile.vazioDescricao`**
- ❌ Responde a algumas perguntas para receberes um plano personalizado.
- ✅ Responde a umas perguntas e sai um plano construído a partir do que disseres.


### Emails do funil (25)

**`email.weekly.subject`**
- ❌ A tua semana de treino começa agora
- ✅ A tua semana de treino

**`email.weekly.preheader`**
- ❌ Sem desculpas. É treinar.
- ✅ O teu plano está à espera.

**`email.weekly.tips[0]`**
- ❌ A consistência vale mais do que a intensidade. Um treino curto e feito é sempre melhor do que o treino perfeito adiado.
- ✅ Um treino curto e feito vale mais do que o treino perfeito adiado.

**`email.weekly.tips[1]`**
- ❌ Dorme bem. A recuperação é onde o corpo constrói o que o treino destrói.
- ✅ Dorme. É a dormir que o corpo constrói o que o treino desmontou.

**`email.weekly.tips[2]`**
- ❌ Se hoje não tens tempo para o treino completo, faz metade. Nunca zero.
- ✅ Se hoje não tens tempo para a sessão toda, faz metade. Metade conta.

**`email.weekly.tips[3]`**
- ❌ Repete os básicos. Flexões, dominadas, agachamentos — a base sustenta tudo o resto.
- ✅ Os básicos são os que pagam: flexões, remadas, agachamentos — o que estiver no teu plano.

**`email.weekly.nudge`**
- ❌ Ainda não começaste esta semana? Entra na tua conta e continua de onde paraste.
- ✅ Ainda não abriste esta semana? Está tudo onde deixaste.

**`email.discountOffer.subject`**
- ❌ 10% em todo o Black Forge — só para ti
- ✅ Um código de 10%, para quando os pagamentos abrirem

**`email.discountOffer.preheader`**
- ❌ A tua oferta está à espera.
- ✅ Fica guardado na tua conta.

**`email.discountOffer.corpo`**
- ❌ Reparámos que respondeste ao questionário mas ainda não avançaste. Aqui tens um código de 10% de desconto, para quando os pagamentos abrirem.
- ✅ Respondeste ao questionário mas ainda não avançaste. Fica aqui um código de 10% de desconto, para quando os pagamentos estiverem ligados.

**`email.funnelImmediate.subject`**
- ❌ O teu plano está a ser montado
- ✅ O teu plano está montado

**`email.funnelImmediate.preheader`**
- ❌ Analisámos as tuas respostas.
- ✅ Construído a partir do que respondeste.

**`email.funnelImmediate.corpo`**
- ❌ Analisámos as tuas respostas: {objetivo}, {dias} dias por semana, a treinar {local}. É isto que molda o teu plano — não é um genérico.
- ✅ O teu plano saiu das tuas respostas: {objetivo}, {dias} dias por semana, a treinar {local}. É isso que define a semana — não é um plano genérico com o teu nome em cima.

**`email.funnel1h.subject`**
- ❌ O teu plano continua à espera
- ✅ O teu plano continua onde o deixaste

**`email.funnel1h.preheader`**
- ❌ Ainda não o foste ver.
- ✅ Não tens de repetir nada.

**`email.funnel1h.corpo`**
- ❌ Fizeste o questionário há uma hora. O plano construído a partir das tuas respostas continua onde o deixaste.
- ✅ Respondeste ao questionário há uma hora. O plano que saiu de lá está guardado e não é preciso responder outra vez.

**`email.funnel24h.subject`**
- ❌ Como o teu plano foi construído
- ✅ Como é que o teu plano foi montado

**`email.funnel24h.corpo`**
- ❌ O teu plano não vem de uma tabela fixa. Sai diretamente das tuas respostas — objetivo, experiência, limitações, dias disponíveis — e ajusta a prescrição a isso. Vale a pena voltares a ver o que ficou pronto.
- ✅ O teu plano não vem de uma tabela fixa. Sai das tuas respostas — objetivo, experiência, limitações, dias disponíveis — e a prescrição ajusta-se a isso. Se indicaste alguma limitação, os exercícios que a agravam ficaram de fora.

**`email.funnel48h.subject`**
- ❌ 10% reservado para ti
- ✅ Um código de 10% reservado para ti

**`email.funnel48h.corpo`**
- ❌ Ainda não avançaste, por isso reservámos-te um código de 10% de desconto, válido durante 24 horas.
- ✅ Ainda não avançaste, por isso fica aqui um código de 10% de desconto, válido durante 24 horas.

**`email.funnel72h.subject`**
- ❌ O teu código expira dentro de horas
- ✅ O teu código de 10% acaba hoje

**`email.funnel72h.preheader`**
- ❌ Depois disto, não se renova.
- ✅ Depois disto não se renova.

**`email.funnel72h.corpo`**
- ❌ O código de 10% que te demos há 24 horas expira em breve e não volta a ser emitido.
- ✅ O código de 10% que te demos há 24 horas acaba hoje e não volta a ser emitido. O plano continua guardado de qualquer maneira.

**`email.funnel7d.subject`**
- ❌ Última vez que te escrevemos sobre isto
- ✅ A última vez que te escrevemos sobre isto

**`email.funnel7d.corpo`**
- ❌ Já passou uma semana desde que respondeste ao questionário. Não voltamos a escrever-te sobre isto — mas o teu plano continua guardado, sempre que quiseres voltar.
- ✅ Passou uma semana desde que respondeste ao questionário. Não voltamos a escrever-te sobre isto. O teu plano fica guardado, para quando quiseres.


### Questionário (parcial — resto na Fase D) (3)

**`quiz.step01.estimatedTime`**
- ❌ Menos de 60 segundos.
- ✅ Uma pergunta de cada vez. Podes parar a meio.

**`quiz.step18.cta`**
- ❌ PAGAMENTOS EM BREVE
- ✅ Ainda não é possível pagar

**`quiz.step18.toastPaymentsSoon`**
- ❌ 🔒 Pagamentos em breve — obrigado pelo interesse!
- ✅ Os pagamentos ainda não estão ligados. O teu plano fica guardado na conta.


---

## 7. Gates

| Gate | Resultado |
|---|---|
| `npm run build` | **PASS** |
| `npx tsc --noEmit` | **PASS** |
| `npm run lint` | **13 erros — delta 0** |
| `node scripts/contraste.mjs` | **exit 0** |
| Paridade pt/en/es | **PASS — 1133 chaves, incluindo o comprimento dos arrays** |

Varrimento de verificação, corrido sobre `pt.json` depois das alterações:

| Procura | Resultado |
|---|---|
| "sem desculpas", "missão", "quartel", "superação", "forja" fora do legal | **0**, exceto as duas chaves órfãs da landing |
| "em breve" | **0** fora de `email.funnel72h`, onde descreve o código de desconto e não uma funcionalidade |
| Afirmações de minutos/segundos contraditórias | **0** |
| CTAs em MAIÚSCULAS | **0** (os `badge` ficam em maiúsculas de propósito — são eyebrows) |
| Emojis em `messages/*.json` | **0** (o `≈` de `pricingPage.plans.equivalent` é um símbolo matemático, fica) |

---

## 8. Estados

| Peça | Estado |
|---|---|
| Copy PT das 8 superfícies | `APPLIED` — no repositório, a compilar e a servir |
| Leitura e aprovação do tom | `BLOCKED(on dono)` — é esta a paragem |
| Copy en/es | **não iniciada** — a seguir à tua aprovação |
| Chaves novas para o painel de produto | **não criadas** — evitadas de propósito nesta fase |
| Destino de `hero.title1/2/3` e `hero.slogan1/2` | `BLOCKED(on dono)` |
| Aparência de qualquer página | `NOT VERIFIED` — continuo sem browser |

---

## 9. O que falta, se a sessão parar aqui

Por ordem, para quem retomar:

1. **Ler o §6 deste ficheiro e aprovar ou corrigir o PT.** Nada avança antes.
2. **en/es das 262 chaves.** Mecânico, mas tem de ser feito com a mesma régua:
   nada em presente sobre o que não existe.
3. **Fase D — questionário e roleta:**
   - tom dos 18 passos (os subtítulos que soam a interrogatório estão
     listados em `docs/2026-09-11-redesenho-fase-a.md` §8.1)
   - passo 16: ligar a checklist ao trabalho real em vez do temporizador fixo
   - passo 17: substituir o `readinessScore` por factos verificáveis
     (aprovaste a direção; falta a proposta concreta)
   - roleta: a revelação legível, e confirmar que a lógica de aparição está
     mesmo resolvida com `localStorage` em vez de `sessionStorage`
4. **Fase E — o resto do site no sistema visual**, os emojis que sobram, o
   token `--color-onix` legado, e fechar o H-4 na `AUDITORIA.md`.

Nada disto está começado. A branch está limpa e todos os gates passam.

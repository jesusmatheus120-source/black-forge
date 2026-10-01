# AUDITORIA MESTRA — BFAPP
## Posicionamento, produto, copy, consistência e experiência

**Data:** 2026-10-01 · **Branch auditado:** `main` @ `c41e6e1`
**Âmbito:** website público (`/pt`, `/como-funciona`, `/planos`, `/historias`,
`/perguntas`), entrada no questionário, passos 15–17, registo/login e `/conta`.
**Método:**
1. Leitura do código real do produto (`src/features/plan`, `src/features/quiz`,
   `src/features/conta`, `src/lib/pricing.ts`).
2. Leitura integral da copy em `messages/pt.json` por namespace.
3. Browser real (Chromium headless) a 1440×900 e 390×844: texto visível com
   todos os acordeões abertos, métricas e capturas por scroll.

**Nada foi alterado no código.** Este documento é só auditoria. Aguarda
aprovação do dono.

> **Estado desta auditoria:** `VERIFIED` para o que diz sobre o que o site
> mostra hoje (observado no browser) e sobre o que o código faz (lido).
> Nenhuma correção está `WRITTEN`.

---

## 0. A CONCLUSÃO, ANTES DE TUDO

O briefing define o BFApp como **um coach pessoal com inteligência
artificial**. O repositório não tem, hoje, **uma única linha de IA**, e o
website diz isso mesmo ao visitante, por escrito.

| O briefing diz que o BFApp é… | O que existe no código hoje |
|---|---|
| Coach pessoal com IA | **Não existe.** Zero chamadas à Anthropic. O plano sai de `RuleBasedPlanGenerator` (regras fixas) |
| Conversa: "tenho 30 min, estou em casa" | **Não existe.** Nenhuma interface de conversa |
| Treino adaptado a casa / parque / ginásio | **Parcial.** O questionário pergunta o local e o gerador filtra por ele, mas o catálogo são **42 exercícios de peso corporal** (calistenia). Quem escolhe "ginásio" recebe calistenia feita no ginásio |
| Alimentação, registo, sugestões | **Não existe** |
| Dashboard de treino (o que fiz, consistência) | **Não existe.** Nem sequer há "marcar sessão como concluída" |
| Dashboard de alimentação | **Não existe** |
| Dashboard de progresso (início → atual → meta) | **Não existe.** `/conta` mostra um cartão "Em desenvolvimento" |
| Adaptação contínua | **Parcial.** Refazer o questionário gera uma versão nova do plano. Não há adaptação a partir do que foi feito |
| Pagamento desbloqueia o plano | **Não existe.** Hoje o plano completo fica **gratuito** com a conta, e o passo 17 diz "Ainda não é possível pagar" |

**Isto não é um problema de copy. É uma decisão de produto que só o dono
pode tomar**, e condiciona tudo o resto deste relatório:

- **Caminho A — o BFApp de lançamento É o coach com IA** (o que o briefing
  descreve). Então a copy do site pode e deve contar essa história — a Regra
  de Ouro permite-o, porque o site e a app lançam juntos —, mas a lista do
  que é condição de lançamento cresce muito: coach com IA, alimentação,
  registo de treino, três dashboards, pagamentos e um catálogo que sirva o
  ginásio. **Escrever essa copy agora é legítimo; publicá-la antes de isso
  existir é uma afirmação falsa.**
- **Caminho B — lança-se com o que existe.** Então o site tem de deixar de
  mostrar coach, alimentação e progresso (a homepage mostra-os hoje como
  existentes) e o posicionamento "coach com IA" não pode ser usado.

**O que o site não pode continuar a fazer é o que faz hoje: as duas coisas
ao mesmo tempo.** A homepage vende o Caminho A, `/como-funciona` e
`/perguntas` descrevem o Caminho B, e às vezes contradizem-se na mesma
página.

**Recomendação:** Caminho A, porque é o que o briefing e a Direção Mestra
pedem. Mas com **uma lista de verificação de lançamento** (secção J.2) que
liga cada afirmação do site à funcionalidade que a torna verdadeira, e que
tem de estar toda `VERIFIED` antes de qualquer deploy público. É uma
extensão do que já existe em `IN_DEVELOPMENT_FEATURES`, que hoje tem 3
entradas e precisaria de cerca de 9.

O resto do relatório assume o Caminho A e marca, em cada ponto, a
funcionalidade de que essa copy depende.

---

## A. VERDADE CENTRAL DO BFAPP

Proposta para todo o website seguir, **sujeita à aprovação do Caminho A**:

> **O BFApp é o teu coach pessoal, com inteligência artificial.**
> Começa por conhecer-te — um questionário que lhe dá o teu contexto:
> objetivo, experiência, tempo, onde treinas, o que tens e o que te dói.
> A partir daí decide contigo o que faz sentido fazer hoje: monta e ajusta o
> treino, em casa, no parque ou no ginásio; ajuda-te a comer melhor e a
> registar o que comes; guarda o que fazes e mostra-te onde estavas, onde
> estás e quanto falta.
> Quando a tua vida muda — menos tempo, outro sítio, uma dor nova —
> dizes-lhe, e o plano muda contigo.
> **Deixas de decidir o que fazer. Continuas a ser tu a fazer.**

### Vocabulário único (hoje há sete nomes para a mesma coisa)

O site usa, para o mesmo produto: *Black Forge*, *BFApp*, *Método Black
Forge*, *o sistema*, *o motor de regras*, *o plano* e *o coach*. O
visitante não sabe se são uma, duas ou cinco coisas.

| Termo | Uso proposto |
|---|---|
| **Black Forge** | A marca. Nav, rodapé, metadados, "Porquê o Black Forge" |
| **BFApp** | O produto. Primeira menção clara logo a seguir ao hero |
| **o teu coach** | A forma como o BFApp se relaciona contigo. É o sujeito das frases ("o coach ajusta") |
| **o plano** | Um *output* do coach, não o produto |
| ~~o sistema~~ | Retirar como sujeito ("Fala com o teu sistema") — é frio e contraria "coach" |
| ~~motor de regras~~ | Retirar do site público |
| ~~Método Black Forge~~ | Retirar ou definir uma vez — hoje sugere um programa fixo, o oposto de adaptação |

---

## B. PROBLEMAS CRÍTICOS (conceptualmente errados)

| # | Problema | Onde | Prioridade |
|---|---|---|---|
| B1 | **O site diz literalmente "Não é inteligência artificial."** e "Regras, não IA". É a negação direta do posicionamento | `/como-funciona` › "O que isto é, em concreto" (`howItWorks.whatIs.p4`, `p5`, `p2`) | **P0** |
| B2 | **A palavra "IA" não aparece em nenhuma página** do site, exceto nessa negação. Os 15 segundos de "percebo que é um coach com IA" falham em todas as páginas | todo o site | **P0** |
| B3 | **O site limita o produto a "calistenia e treino militar"** em 6 sítios visíveis — exatamente o que o briefing proíbe e o que o `CLAUDE.md` diz que nunca entra fora do catálogo | `/como-funciona` (`whatIs.p3`), `/planos` FAQ (`pricingPage.faq.a2`), `/perguntas` (`m1a`, `m2q`, `m3q`, `myth2myth`) | **P0** |
| B4 | **A homepage mostra como existentes quatro funcionalidades que não existem** — coach, treino de hoje com contagem semanal, registo alimentar, progresso de peso | Homepage › "Um sistema que anda contigo" (`MomentosSection`) | **P0** (lançamento) |
| B5 | **O exemplo de plano "real" da homepage contém "Shadow boxing"** — em inglês, e é boxe, a modalidade que a marca proíbe explicitamente | Homepage › "Como funciona" (`PlanoExemplo`, catálogo `exercises.ts`) | **P0** |
| B6 | **O modelo de negócio contradiz-se.** `/perguntas` diz que a conta é gratuita e dá o plano completo (`s1a`, `pay3a`); o registo diz "cria conta para desbloquear"; o passo 17 pede pagamento mas diz "Ainda não é possível pagar". **O que é que a mensalidade compra?** | `/perguntas`, `/registo`, passo 17, `/planos` | **P0** — decisão do dono |
| B7 | **"Ginásio" é prometido mas o catálogo é só peso corporal.** "Hoje estou no ginásio e tenho 60 minutos" dá um treino de calistenia. Para o posicionamento casa/parque/ginásio ser verdade, o catálogo precisa de exercícios com equipamento de ginásio — ou a copy tem de dizer o que "ginásio" significa | `exercises.ts` vs. toda a copy de local | **P0** — decisão do dono |
| B8 | **Dois mecanismos de adaptação diferentes, os dois apresentados como "o" mecanismo.** Uma secção diz "dizes ao coach e o plano acompanha"; outra, logo acima, diz "refazes o questionário e sai uma versão nova" | Homepage (`how.s3Desc` vs `momentos.coach.desc`), `/historias`, `/perguntas` | **P0** |
| B9 | **Copy de roadmap ainda visível**, apesar da Regra de Ouro: "Coach (em desenvolvimento)" na sub-nav e numa categoria inteira com 4 perguntas no futuro; "a progressão automática … está em desenvolvimento"; "Os pagamentos ainda não estão ligados" / "Quando os pagamentos abrirem" (4 sítios); "algo que está a ser construído" | `/perguntas`, `/como-funciona` FAQ (`a5`), `/planos`, homepage FAQ (`pay2a`), `/historias` (`founding.*`) | **P0** |
| B10 | **O hero não diz o que o produto é.** "Deixa de decidir o que treinar." + "Criar o meu plano", sem subtítulo, sem média (por enquanto). Não diz que é uma app, nem um coach, nem IA, nem que inclui alimentação | Homepage › Hero | **P0** |

---

## C. CONTRADIÇÕES

| # | Página / secção A | Diz | Página / secção B | Diz | Conflito |
|---|---|---|---|---|---|
| C1 | Home › Momentos › Coach | "Fala com o teu sistema. Dizes o que mudou … e o plano acompanha." | `/como-funciona` › O que é | "Não é inteligência artificial. São regras escritas, que fazem sempre a mesma coisa com as mesmas respostas." | Coach conversacional vs. regras fixas |
| C2 | Home › Momentos › Coach | O plano ajusta-se quando dizes o que mudou | Home › Como funciona › 04 Ajustas | "Quando a tua vida mudar, **refazes o questionário** e sai uma versão nova." | Dois mecanismos de adaptação **na mesma página** |
| C3 | Home › Porquê › "Adapta-se a ti" | "Dizes que só tens 20 minutos, o plano ajusta-se" | `/perguntas` › O plano evolui comigo? | "A progressão automática … ainda não existe" | Adaptação viva vs. inexistente |
| C4 | Home › Momentos › Alimentação | "Acompanha o que comes." (como funcionalidade atual) | `/perguntas` › Coach (em desenvolvimento) › nutrição | "A ideia é que possa dar orientações gerais…" (futuro) | Real vs. futuro |
| C5 | `/planos` › O que recebes | Coach, registo alimentar e dashboard listados como incluídos | `/perguntas` | As mesmas três como "em desenvolvimento" | Incluído vs. futuro |
| C6 | Home › Porquê, Como funciona, `/historias` | "casa, rua ou ginásio", "treinar em qualquer lugar" | `/como-funciona`, `/perguntas`, `/planos` FAQ | "catálogo de calistenia e treino militar" | Universal vs. modalidade |
| C7 | `/perguntas` › Antes de começares | "Podes cancelar quando quiseres. Sem penalizações." | `/perguntas` › Pagamento | "Os pagamentos ainda não estão ligados, por isso ainda não há nada para cancelar." | Na mesma página |
| C8 | `/planos` | "Um preço. Tudo incluído." — pagas pelo produto | `/perguntas` › s1a, pay3a | A conta é gratuita e já dá o plano completo | Porque é que pago? |
| C9 | Passo 16 do questionário | "Evolui contigo" (`method.i3`) | `/perguntas` p4a | Não há progressão automática | Promessa vs. realidade |
| C10 | Home › Porquê › "Não é uma lista" | "Não é mais uma lista de exercícios." | `/como-funciona` | "É um motor de regras que monta uma semana … a partir de um catálogo" | Nega a lista e descreve um catálogo filtrado |
| C11 | Home › Personas › texto de abertura | "O que se segue não são clientes nem histórias reais." | Mesma secção | Citações na 1.ª pessoa, entre aspas, em itálico, com barra lateral de citação | O formato diz "testemunho"; o texto diz "não é". Risco de ser lido como prova social fabricada |
| C12 | `/perguntas` hero | "Respondidas com o que existe hoje, não com o que gostávamos que existisse." | Home | Mostra o que gostávamos que existisse | Tom de "ainda em construção" num site comercial |
| C13 | Rodapé | "Um sistema, não força de vontade." | Home | "Um coach que anda contigo" (nos docs) / "Um sistema que anda contigo" (no site) | Sistema vs. coach — a identidade oscila |
| C14 | Questionário passo 3 | Objetivo "Estética militar" | Marca | Sem estética de quartel, sem modalidade militar | A marca proíbe o que o questionário oferece como objetivo |

---

## D. COPY A ALTERAR

> Proposta para o **Caminho A**. Nenhuma destas linhas pode ir a público
> antes de a funcionalidade da coluna "Depende de" estar `VERIFIED`.
> Todas as alterações exigem PT + EN + ES.

| # | Chave | Texto atual | Texto recomendado | Motivo | Depende de |
|---|---|---|---|---|---|
| D1 | `hero` (novo subtítulo) | — (não há) | "O BFApp é o teu coach pessoal com IA. Treino, alimentação e progresso, decididos contigo — em casa, no parque ou no ginásio." | Teste dos 5 s: dizer o que é, para quem e onde | Coach IA, alimentação, progresso |
| D2 | `howItWorks.whatIs.p2–p5` | "É um motor de regras… O catálogo é de calistenia e treino militar… Não é inteligência artificial. São regras escritas…" | "O BFApp é um coach que usa IA para perceber o teu contexto e decidir contigo o que fazer. Parte do que respondeste, aprende com o que vais fazendo e ajusta quando a tua vida muda." | Elimina B1, B3, C1 | Coach IA |
| D3 | `howItWorks.whatIs.card2` | "Regras, não IA" | Remover a chave do render | Negação do produto | — |
| D4 | `how.s3Desc` | "Quando a tua vida mudar, refazes o questionário e sai uma versão nova." | "Quando alguma coisa muda — menos tempo, outro sítio, uma dor — dizes ao coach e o plano muda contigo." | Elimina C2; um mecanismo só | Coach IA |
| D5 | `momentos.titulo` | "Um sistema que anda contigo." | "Um coach que anda contigo." | É a frase de posicionamento do próprio briefing | — |
| D6 | `momentos.coach.titulo` | "Fala com o teu sistema." | "Fala com o teu coach." | "Sistema" é frio e contradiz "coach" | Coach IA |
| D7 | `momentos.subtitulo` | "…não são quatro aplicações, são quatro janelas para o mesmo sistema." | "…não são quatro aplicações. É o mesmo coach, que vê tudo." | Coerência de vocabulário | — |
| D8 | `pricingPage.faq.a2` | "…um motor de regras … catálogo de exercícios de calistenia e treino militar…" | "O coach cruza o teu objetivo, experiência, local, equipamento, dias e tempo por sessão. Se indicares uma limitação, os exercícios que a agravam não entram." | B3 | Coach IA + catálogo de ginásio |
| D9 | `faqPage.m1a` | "…monta a semana a partir de um catálogo de calistenia e treino militar." | Igual a D2, versão curta | B3 | Coach IA |
| D10 | `faqPage.m2q/m2a`, `m3q/m3a`, `myth2*` | Perguntas sobre calistenia e "treino militar" | Substituir por perguntas sobre o que o visitante realmente pergunta: "Treino no ginásio, também serve?", "E se num dia estiver em casa e noutro no parque?" | B3 | Catálogo de ginásio |
| D11 | `faqPage.catAITitle`, `navAI` | "Coach por conversa (em desenvolvimento)" | "O coach" | B9 | Coach IA |
| D12 | `faqPage.ai1a–ai4a` | "Ainda não existe… A intenção é… A ideia é que…" | Reescrever no presente: o que lhe podes pedir, os limites (não é médico, não é nutricionista) | B9; os limites ficam, o futuro sai | Coach IA, alimentação |
| D13 | `faqPage.p4a`, `howItWorks.faq.a5` | "A progressão automática … ainda não existe / está em desenvolvimento" | "Sim. O coach vê os treinos que fazes e ajusta a progressão. Se mudares de objetivo, dizes-lhe — ou refazes o questionário." | B9 | Registo de treino + progressão |
| D14 | `faqPage.pay2a`, `pay4a`, `pricingPage.faq.a1`, `pricingPage.plans.noContract` | "Os pagamentos ainda não estão ligados…" / "Quando os pagamentos abrirem…" | "Cancelas quando quiseres, na tua conta. Sem períodos mínimos." / "Pagamentos processados pelo Stripe; a Black Forge nunca vê os dados do teu cartão." | B9, C7 | **Stripe** |
| D15 | `faqPage.s1a`, `pay3a` | "Crias conta, que é gratuita, e ficas com o plano completo" | Depende da decisão B6. Ex.: "Vês o resumo do plano sem pagar. O BFApp completo — coach, treino, alimentação e progresso — está na subscrição." | C8 | Stripe + decisão B6 |
| D16 | `faqPage.heroSub` | "Respondidas com o que existe hoje, não com o que gostávamos que existisse." | "Respostas diretas, sem promessas que não podemos cumprir." | C12 — mantém a honestidade, perde o tom de obra | — |
| D17 | `faqPage.b3` | "Podes cancelar quando quiseres. Sem penalizações." | Mantém, **só depois** de D14 ser verdade | C7 | Stripe |
| D18 | `stories.founding.p1–p5` | "A Black Forge está no início… fundadores de algo que está a ser construído." | Retirar o bloco "Membros fundadores", ou reescrever sem "em construção" | B9 — é linguagem de startup/roadmap | — |
| D19 | `porqueBlackForge.adaptaATi.claim` | "Não pesa 30 minutos de treino na tua rotina toda." | "Cabe na semana que tens, não na que devias ter." | A frase atual não se percebe | — |
| D20 | `porqueBlackForge.naoEUmaLista.diferenciacao` | "Não perguntamos o que queres treinar hoje — já sabemos…" | "Não tens de pensar no que treinar hoje. O coach já sabe o teu contexto — e se alguma coisa mudou, dizes-lhe." | Hoje nega a conversa que a secção acima promete | Coach IA |
| D21 | `footer.tagline` | "Um sistema, não força de vontade." | "Um coach que anda contigo." | C13 | — |
| D22 | `quiz.step16.badge` | "BLACK FORGE ANALYSIS" (inglês, em PT) | "A TUA ANÁLISE" | i18n hardcoded | — |
| D23 | `quiz.step16.method.i3` | "Evolui contigo" | Mantém **só** se D13 for verdade | C9 | Progressão |
| D24 | `quiz.step17.soon*`, `cta`, `disclaimer`, `reassurance.r1` | "Em desenvolvimento" / "Ainda não é possível pagar" | Checkout real | B9 | Stripe |
| D25 | `auth.conta.progressoDescricao`, `brevemente` | "…quando esta parte existir. Ainda está em desenvolvimento." | Dashboard real | B9 | Progresso |
| D26 | `plan.exercise.shadow_box.name` (e o exercício) | "Shadow boxing" | Retirar do catálogo ou substituir por um exercício de condicionamento neutro (ex.: polichinelos) | B5 — boxe + inglês | — |
| D27 | `plan.exercise.good_morning.name` | "Bom dia" | "Good morning (flexão da anca)" ou "Inclinação da anca" | Num plano, "Bom dia" lê-se como um cumprimento | — |
| D28 | `quiz.step03.military_aesthetics` | "Estética militar" | Decisão do dono (ver C14). O questionário fica com 17 passos; é só uma etiqueta | C14 | — |
| D29 | `howItWorks.hero.title` | "Do questionário ao plano." | "Do teu contexto ao teu coach." | O questionário é o início do ciclo, não o produto | — |
| D30 | `planosCompleto.cta` (homepage) | "Escolher plano" → leva ao questionário | "Começar" ou "Criar o meu plano" | O rótulo promete escolher um período; o destino não guarda a escolha | — |

---

## E. FUNCIONALIDADES MAL REPRESENTADAS

| Funcionalidade | O que o website diz | O que o produto faz | Correção necessária |
|---|---|---|---|
| **Coach com IA** | Home: conversa ao vivo ("Só tenho 30 min hoje" → "Ajustei o treino"). `/como-funciona`: "Não é IA". `/perguntas`: "em desenvolvimento" | Não existe. `buildAIPayload()` nunca é chamada; zero Anthropic | Construir (Caminho A) ou retirar da homepage (B). Em ambos: retirar a negação de `/como-funciona` |
| **Treino adaptado ao local** | "Casa, rua ou ginásio" | Filtra por 4 locais, mas tudo é peso corporal; ginásio = mesma calistenia + barra | Catálogo de ginásio ou copy honesta sobre o que "ginásio" dá |
| **Treino de hoje + consistência** | UI "Treino de hoje · 3/4 esta semana" | Plano semanal estático; nada se marca como feito | Registo de sessões + contagem |
| **Alimentação** | "Acompanha o que comes. Registas em linguagem normal." | Não existe | Construir ou retirar |
| **Sugestões de refeições / objetivos nutricionais** | Não aparece em lado nenhum | Não existe | Se for do produto de lançamento, falta comunicá-lo; se não, está certo não aparecer |
| **Dashboard de treino** | Não aparece | Não existe | Briefing §6 pede-o; o site não o mostra |
| **Dashboard de alimentação** | Não aparece | Não existe | Briefing §8 |
| **Dashboard de progresso** | UI-04: atual / meta / início / variação | Não existe; `/conta` diz "em desenvolvimento" | Construir. A UI-04 já tem a forma certa, falta "o que mudou" e "próxima ação" |
| **Histórico** | "O histórico das versões anteriores fica guardado" (s3a) | Versões do plano ficam na BD, mas não há interface para as ver | Ver, ou não prometer |
| **Adaptação contínua** | Dois mecanismos contraditórios | Só refazer o questionário | Escolher um mecanismo para a copy |
| **Exclusão de exercícios por limitação** | Bem descrita | **Existe e funciona** | Nenhuma — é a melhor prova do site |
| **Plano a partir das respostas** | Bem descrito; exemplo real na homepage | **Existe** | Nenhuma, além de B5 |
| **Pagamento** | Preços, "tudo incluído", "Poupa 25%" | Sem Stripe; toast | Stripe + decisão B6 |
| **Plataforma em 3 línguas** | Listado como funcionalidade | Existe | Nenhuma — mas é fraco como argumento de venda ao lado de "coach com IA" |

---

## F. UX — o percurso de um visitante novo

Respostas às perguntas do briefing §18, hoje, em `/pt`:

| Pergunta | Resposta | Porquê |
|---|---|---|
| Em 5 s percebo o que é? | **Não** | Só "Deixa de decidir o que treinar." O hero não tem média, subtítulo nem nome do produto (B10) |
| Em 15 s percebo que é um coach com IA? | **Não** | "IA" não aparece. "Coach" só aparece a ~4 ecrãs de scroll, como eyebrow pequeno |
| Percebo que posso treinar em casa, parque ou ginásio? | **Só a meio** | A frase aparece na 4.ª persona e em `/como-funciona`. Nada no topo da homepage |
| Percebo que o treino é adaptado? | **Sim, com ruído** | Bem dito no exemplo real; depois baralhado pelos dois mecanismos (B8) |
| Percebo que também existe alimentação? | **Mal** | Um momento, a meio da página, com a UI marcada "Conceito" |
| Percebo que existe acompanhamento? | **Não** | Não há secção sobre o "depois do plano" |
| Percebo que existe histórico e progresso? | **Mal** | Só UI-04, conceptual |
| Percebo o valor do dashboard? | **Não** | Não há dashboard de treino nem de alimentação no site |
| Percebo o que acontece depois do questionário? | **Parcialmente** | "Recebes o plano" — mas não se percebe se é grátis, pago, ou o que muda ao pagar (B6) |
| Percebo como começo? | **Sim** | CTA claro e persistente. Mas ver F2 |

**Outros problemas de experiência:**

| # | Problema | Prioridade |
|---|---|---|
| F1 | **O ciclo do produto nunca aparece inteiro.** O briefing pede contexto → coach → plano → ação → registo → progresso → adaptação → contexto. A homepage mostra "Respondes → Recebes → Treinas → Ajustas" (linear, termina) e depois quatro "momentos" sem ligação entre si. Falta uma secção que mostre o **loop** | P1 |
| F2 | **Dois caminhos de entrada concorrentes.** O nav tem "Registar" (→ `/registo`); todos os CTAs da página dizem "Criar o meu plano" (→ questionário). Quem clica no nav salta o questionário, que é onde o produto ganha contexto | P1 |
| F3 | **Ordem dos momentos começa pelo coach.** É o argumento certo para o Caminho A; mas hoje é exatamente a funcionalidade mais distante de existir, posta em primeiro | P1 (depende da decisão) |
| F4 | **Os três CTAs de `/planos` são iguais** e não passam o período escolhido ao questionário. Clicar em "Anual" e chegar ao passo 1 sem memória da escolha | P2 |
| F5 | **`/historias` repete a homepage** (personas + "O esforço nunca foi o problema", que já é a pausa da home) | P2 |
| F6 | **A homepage tem 16–17,5 ecrãs** (14 456 px desktop; 14 786 px mobile). Com o hero fraco, o produto chega tarde | P2 |
| F7 | **Personas lêem-se como testemunhos** (C11). O aviso existe mas o formato contradiz-o | P1 |
| F8 | **A FAQ tem o tom de "estamos a construir"** — "o que existe hoje", "será atualizada quando…" — que desfaz a confiança que a homepage tenta criar | P1 |

---

## G. UI / DESIGN

| # | Problema | Onde | Prioridade |
|---|---|---|---|
| G1 | **13 espaços reservados na homepage, com a ficha de produção visível ao visitante** ("Sem torso nu, sem barra, sem saco de boxe", "ver ficha do Asset 4"). Correto em desenvolvimento; impede lançamento | Home (13), `/como-funciona` (3), `/planos` (1), `/historias` (1) | **P0** lançamento |
| G2 | **4 selos "UI-0x · Conceito"** na homepage | Momentos | **P0** lançamento |
| G3 | **O hero é texto sobre preto.** Sem a média, a primeira dobra não tem nada da categoria WHOOP — é só um título grande | Home, `/como-funciona`, `/planos` | P0 (assets) |
| G4 | **`/historias` continua a ser uma grelha de 9 cartões** (18 superfícies) — o padrão que a Direção Mestra §14 manda abandonar. Fase 5 por fazer | `/historias` | P1 |
| G5 | **`/perguntas` tem 15 superfícies, h1 a 72 px (o resto do site a 96 px)** e nenhuma média. Fase 6 por fazer | `/perguntas` | P1 |
| G6 | **O CTA flutuante tapa conteúdo**: em desktop cobre o valor "Meta" da UI-04 no canto inferior direito | Home › Progresso | P2 |
| G7 | **O gráfico da UI-04 não se lê.** As barras do peso a descer ficam quase da mesma altura; a última é a mais clara mas é das mais baixas. Para "onde estavas → onde estás → meta" falta uma linha com a meta marcada | Home › Progresso | P2 |
| G8 | **`/planos`: separador `border-t`** entre os preços e "O que recebes", e a lista de funcionalidades é uma grelha de linhas com bordas — o padrão secção→borda→lista que o §19 pede para evitar | `/planos`, home › Planos | P3 |
| G9 | **Login/registo não herdaram o sistema** (h1 a 24–30 px, cartão central). Fase 8 | `/login`, `/registo` | P2 |
| G10 | **Nenhum vídeo em todo o site.** A Direção Mestra §11 põe o vídeo à cabeça dos meios para mostrar a experiência | todo | P1 (assets) |
| G11 | **O produto real aparece só uma vez** (o `PlanoExemplo`). Tudo o resto é conceptual. É o maior desvio da pergunta 2 da Direção Mestra §42 | Home | P0 (assets) |

---

## H. MOBILE (390×844)

| # | Problema | Prioridade |
|---|---|---|
| H1 | **Nos momentos do produto, a ordem é foto → UI → texto.** O visitante vê um retângulo vazio e um ecrã antes de saber de que se trata. O título devia vir primeiro | P1 |
| H2 | **O CTA flutuante centrado tapa títulos e o início de parágrafos** ao fazer scroll (ex.: o título "Porquê o Black Forge" quando a folha clara entra). Funciona, mas pede margem inferior extra nas secções | P2 |
| H3 | **h1 de `/perguntas` a 32 px** contra 44 px no resto do site | P2 |
| H4 | **`/historias` com 10 020 px** — nove cartões empilhados, um por ecrã | P1 (com G4) |
| H5 | **Sem scroll horizontal em nenhuma página** (`scrollWidth` = 390). Sem erros de consola | ✓ |
| H6 | O menu mobile continua lateral (320 px), não ecrã inteiro como o benchmark. Já documentado; melhoria | P3 |

---

## I. ASSETS A ALTERAR / PRODUZIR DEPOIS DA AUDITORIA

Acrescenta à lista em `docs/ESTADO-RECONSTRUCAO-WEBSITE.md` §5.

| Asset | Mudança | Porquê |
|---|---|---|
| **UI-01 Coach** | Captura real, e a conversa deve mostrar **contexto de local**: "Hoje estou no parque, 30 min" → treino adaptado | Liga o coach à narrativa casa/parque/ginásio |
| **UI-02 Treino de hoje** | Captura real com séries, repetições, descanso e o botão de marcar como feito | Briefing §5 |
| **UI-03 Alimentação** | Captura real com registo **e** uma sugestão do coach | Hoje só mostra registo; o briefing pede "o coach ajuda" |
| **UI-04 Progresso** | Acrescentar **meta marcada no gráfico**, "o que mudou" e **"próxima ação"** | Briefing §9 |
| **UI-05 Dashboard de treino** (novo) | Consistência, sessões feitas, próxima sessão | Briefing §6; não existe no site |
| **UI-06 Dashboard de alimentação** (novo) | Refeições, médias, objetivo — sem parecer contador de calorias | Briefing §8 |
| **IMG-21 Momento Treino** | A ficha diz "casa ou rua". Produzir **três variantes: casa, parque, ginásio** (ginásio irreconhecível, sem barra e discos) | Briefing §11: a média deve refletir a variedade |
| **IMG-06 / VIDEO-01 Hero** | Manter ficha; considerar que o hero mostre pessoa **com o telemóvel** num dos três contextos | Para o hero dizer "app/coach", não só "treino" |
| **Vídeo do loop do produto** (novo) | 15–20 s de gravação real do BFApp: conversa → treino ajustado → marcar feito → progresso | É o único asset que responde sozinho a "como seria usar isto?" |
| **IMG-33 Persona "Nunca gostou de ginásios"** | Manter, mas ver se não contradiz uma secção que venda o ginásio | Coerência casa/parque/ginásio |
| **Remover** | Qualquer ficha que diga "calistenia" ou mostre barra de rua como símbolo | B3 |

---

## J. PRIORIDADE

### J.1 Lista ordenada

**P0 — impede lançamento / posicionamento errado**
1. **Decisão do dono: Caminho A ou B** (secção 0) — bloqueia todas as outras
2. **Decisão do dono: o que a subscrição compra** (B6)
3. **Decisão do dono: o que é "ginásio" no produto** (B7)
4. Retirar "Não é inteligência artificial" / "Regras, não IA" / "motor de regras" (B1, D2, D3)
5. Retirar "calistenia e treino militar" de toda a copy pública (B3, D8–D10)
6. Retirar "Shadow boxing" do catálogo/exemplo (B5, D26)
7. Unificar o mecanismo de adaptação (B8, D4)
8. Retirar toda a copy de roadmap restante (B9, D11–D18, D24–D25)
9. Hero que diz o que é o BFApp (B10, D1)
10. Substituir placeholders, selos "Conceito" e UI conceptual por produto real (G1, G2, G3, G11)

**P1 — importante**
- Vocabulário único: coach / BFApp / Black Forge (A, D5–D7, D21)
- Secção do loop do produto (F1)
- Um só caminho de entrada (F2)
- Personas sem formato de testemunho (C11, F7)
- Tom da FAQ (F8, D16)
- `/historias` e `/perguntas` no sistema visual (G4, G5, H4)
- Ordem texto-primeiro nos momentos em mobile (H1)
- Vídeo (G10)
- "Estética militar" no questionário (C14, D28) — decisão

**P2 — melhoria**
- CTAs de `/planos` com período (F4, D30)
- CTA flutuante a tapar conteúdo (G6, H2)
- Gráfico da UI-04 (G7)
- "Bom dia" (D27), "BLACK FORGE ANALYSIS" (D22)
- Login/registo (G9), h1 de `/perguntas` (H3)
- Repetição entre `/historias` e homepage (F5); comprimento da homepage (F6)

**P3 — detalhe**
- `border-t` em `/planos` (G8)
- Menu mobile ecrã inteiro (H6)

### J.2 Lista de verificação de lançamento (proposta)

Substitui e alarga `IN_DEVELOPMENT_FEATURES` (`src/lib/pricing.ts`). **Cada
linha tem de estar `VERIFIED` antes de um deploy público.** Se o dono
escolher o Caminho B, as linhas que não forem construídas saem do site.

| # | Funcionalidade | Afirmações do site que dependem dela | Estado hoje |
|---|---|---|---|
| L1 | Coach com IA (conversa com contexto) | D1, D2, D4, D6, D12, D20; UI-01; "Adapta-se a ti" | não existe |
| L2 | Adaptação do plano por conversa | D4, D20; C1–C3 | não existe |
| L3 | Registo de sessões feitas | UI-02 "3/4 esta semana"; D13 | não existe |
| L4 | Progressão a partir do registo | D13, D23 | não existe |
| L5 | Alimentação: registo + sugestões | UI-03; D1; D12 | não existe |
| L6 | Dashboard de treino | UI-05 | não existe |
| L7 | Dashboard de alimentação | UI-06 | não existe |
| L8 | Dashboard de progresso | UI-04; D25 | não existe |
| L9 | Catálogo de ginásio | "casa, parque ou ginásio"; D8; D10 | só peso corporal |
| L10 | Pagamentos (Stripe) + cancelamento na conta | D14, D15, D17, D24; preços | não existe |
| L11 | Assets reais (fotos, vídeo, capturas) | G1–G3, G10, G11 | não existe |

---

## O QUE NÃO FOI TOCADO

Logo, preços (9,99 € · 26,99 € · 89,99 €, de `PLAN_PRICING_LIST`), os 17
passos do questionário, a estrutura de negócio e a identidade visual — tudo
intacto. Nenhum ficheiro de `src/` ou `messages/` foi alterado.

## NOTAS PARA HANDOVER

- Os MCPs de browser (Playwright/Chrome DevTools) **não arrancam** nesta
  máquina — falta o Chrome em `/opt/google/chrome`. Foi usado o método do
  `ESTADO-RECONSTRUCAO-WEBSITE.md` §1, com as bibliotecas extraídas para o
  scratchpad da sessão.
- A afirmação do `ESTADO` de que `/como-funciona` estava "✓ limpo" de copy de
  roadmap **está incompleta**: `howItWorks.faq.a5` ("está em
  desenvolvimento") continua renderizada. E a varredura procurava só roadmap
  — não contradições de posicionamento, que é onde está o "Não é
  inteligência artificial".
- O `CLAUDE.md` continua a dizer, na secção "O que é", que o produto se
  define "pelo benefício… e não pela modalidade" — o que está certo e
  coincide com este relatório. Mas também diz "Zero ocorrências de
  `anthropic` em `src/`": isso ainda é verdade e é o centro da secção 0.

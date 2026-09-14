# Proposta de redesign — BFApp / Black Forge

**Data:** 2026-09-14
**Modo:** proposta conceptual. **Zero alterações a código, CSS, copy, traduções, imagens, rotas, documentos antigos.** O único artefacto desta sessão é este ficheiro.
**Base:** Fase 0 aprovada (`docs/2026-09-14-fase0-investigacao-bfapp-whoop.md`) + verificação direta adicional feita para esta proposta (logótipo real, código do hero e de `globals.css`).
**Critério mantido:** documentos e decisões antigas são contexto histórico, não regras vinculativas. Onde esta proposta se afasta de uma decisão anterior, isso está identificado explicitamente, não escondido.

## Como ler este documento

Três marcas usadas ao longo do texto:
- **[FACTO]** — verificado diretamente nesta sessão ou na Fase 0 (código lido, ficheiro visto, documento lido).
- **[RECOMENDAÇÃO]** — a minha proposta profissional. Não é decisão tomada.
- **[DECISÃO TUA]** — pergunta concreta que só tu podes responder; a proposta não avança sozinha nesse ponto.

Nada neste documento foi implementado. É a proposta a rever, corrigir ou aprovar antes de qualquer código.

---

## 1. Direção estratégica

### 1.1 — O produto é o loop, o coach é a camada de interação central dele

**[RECOMENDAÇÃO]** A proposta assume o loop completo como espinha dorsal de tudo o resto:

```
CONTEXTO → COACH → DECISÃO → AÇÃO → REGISTO → ANÁLISE → PROGRESSO → NOVO CONTEXTO → COACH
```

O coach é a porta de entrada conversacional deste sistema — não é o sistema inteiro. Treino, nutrição, objetivos, progresso e histórico são os órgãos; o coach é a interface que fala com eles. O dashboard/progresso é a segunda janela para o mesmo sistema: onde o coach responde "o que faço agora", o progresso responde "onde estou e para onde vou". Esta distinção deve estar explícita na estrutura do site (secção 5) e na apresentação da app (secção 6), não só em texto.

### 1.2 — A pergunta que a proposta tem de responder: porquê BFApp e não ChatGPT ou um plano comprado

Esta é a pergunta mais importante do documento de origem e merece uma resposta concreta, não uma lista de funcionalidades:

**[RECOMENDAÇÃO — a tese central da proposta]**

- **Um chat genérico (ChatGPT) é um oráculo sem memória estrutural.** Cada conversa nova começa em branco. Se disseres "tenho o joelho lesionado" hoje, tens de o repetir amanhã, e nada garante que a resposta de amanhã respeite essa informação — depende de te lembrares de a repetir. Não há filtro de segurança sistemático, há boa vontade do modelo naquela conversa.
- **Um plano comprado (PDF, programa genérico) está congelado no dia em que foi entregue.** Não sabe que faltaste à terça-feira, não se ajusta a uma semana com menos tempo, não sabe que a tua limitação mudou.
- **O BFApp é a diferença entre perguntar e ser conhecido.** O questionário constrói contexto estruturado uma vez; o motor de regras usa esse contexto para excluir sistematicamente exercícios incompatíveis com uma lesão (já `VERIFIED` no código, não é promessa); e a camada de coach, quando existir, herda esse mesmo contexto em vez de partir de uma folha em branco a cada mensagem — a limitação que indicaste no questionário continua a valer três meses depois, sem a teres de repetir.
- **O que se acumula com o tempo é o argumento, não a conversa em si.** Um registo de treinos, refeições e peso ao longo de semanas é o que permite ao sistema dizer "só fazes duas refeições, por isso a proteína não sobe" — uma frase que nem o ChatGPT nem um PDF conseguem produzir, porque nenhum dos dois tem o teu histórico estruturado.

Esta tese — **"não é a conversa, é a memória estrutural por trás da conversa"** — deve ser o fio condutor do storytelling do site (secção 5) e não apenas uma frase de FAQ.

**[FACTO]** Hoje, só a primeira metade desta tese é verificável no produto: o questionário e o filtro de exclusão por lesão são reais e correm em produção. A camada de coach com memória de conversas é 0% construída. A proposta tem de comunicar a tese completa como direção do produto, mas sem fingir que a parte da memória conversacional já existe — ver secção 6.

---

## 2. O logótipo — análise direta

**[FACTO]** Vi o ficheiro `public/logo.png` diretamente (1536×1024px, PNG). Descrição objetiva: um emblema heráldico bastante ilustrado — dois martelos de forja cruzados sobre uma bigorna, uma chama grande por cima, duas formas de asa (lembram asas de morcego/dragão) a sair dos lados, duas estrelas de cinco pontas dentro de um escudo, tudo com gradientes pintados dourado→laranja→vermelho, brilho ("glow"), textura de grão/risco, e sombra vinheta. Por baixo, "BLACK FORGE" numa fonte serifada pesada tipo stencil, com textura dourada, e um traço fino por baixo com uma explosão de faísca.

**[FACTO]** Confirmei por grep que este ficheiro é usado em 5 sítios (`Navbar.tsx`, `MobileNav.tsx`, `Footer.tsx`, `AuthLayout.tsx`, `src/app/page.tsx`), sempre ao lado do texto "Black Forge" em Barlow Condensed. No `Navbar.tsx`, o ícone renderiza a **40px**; no `Footer.tsx`, a **26px**.

### Veredito

**[RECOMENDAÇÃO]** Este logótipo está desalinhado com a direção atual do produto em dois níveis independentes, e o segundo é mais grave do que a questão que motivou a pergunta:

1. **Tom.** É imagética de força bruta e conflito — martelos de guerra, asas de dragão/morcego, estrelas heráldicas — muito mais próxima de um emblema de clã de jogo ou banda de metal do que de "produto tecnológico premium". Ao lado da palavra "BFApp", que se quer "clean, moderna, tecnológica", a contradição é direta.
2. **Execução técnica, independente do tom.** Todo o resto do sistema visual (`globals.css`) eliminou deliberadamente gradientes, glow e texturas — "a profundidade faz-se com superfícies, não com brilho colorido" é literalmente o comentário no código. O logótipo é o único elemento do produto que ainda usa gradiente pintado, brilho e textura de grão. E, tecnicamente: **a 40px e a 26px, o detalhe do emblema (chamas, martelos, asas, estrelas) não é legível — o que se vê é uma mancha dourada.** Isto não é opinião de gosto, é um facto de legibilidade a esse tamanho de renderização.

Ou seja: mesmo sem a pergunta do BFApp, este logótipo já contradizia a Fase F2/F3 antes de qualquer nome novo entrar em cena. A introdução de "BFApp" tornou a pergunta mais visível, mas o problema já existia.

### Opções (a decisão é tua)

**[DECISÃO TUA]** Três caminhos, sem preferência imposta:

- **A — Wordmark tipográfico puro.** Abandonar o emblema ilustrado como elemento digital primário; usar só "Black Forge" em Barlow Condensed (o que já existe como `.display-marca`), com ou sem um ícone plano e simples (ex.: uma bigorna ou uma chama desenhada a traço único, cor sólida, sem gradiente) a acompanhar. É o caminho mais alinhado com o resto do sistema e resolve o problema de legibilidade a qualquer tamanho.
- **B — Simplificar o emblema existente.** Redesenhar uma versão vetorial, plana, de cor sólida (sem gradiente/glow/textura) do mesmo conceito (martelos + bigorna + chama), removendo as asas e as estrelas (os elementos mais "clã de jogo"). Mantém alguma continuidade com a identidade atual, mas é mais trabalho de design do que a opção A.
- **C — Não mexer agora.** Manter o logótipo como está, aceitar que fica ilegível a tamanhos pequenos e que contradiz o resto do sistema, e resolver isto noutra fase. Não recomendo esta opção, mas fica registada como possível se quiseres priorizar outra coisa primeiro.

Qualquer que seja a escolha, recomendo que **"BFApp" nunca apareça ao lado da versão atual do emblema** — mesmo que a decisão sobre o logótipo da marca Black Forge fique para depois, uma eventual secção/lockup de BFApp (secção 3) pode usar só tipografia, sem esperar pela resolução do logótipo completo.

---

## 3. Arquitetura de nome — Black Forge ↔ BFApp

**[RECOMENDAÇÃO]** Estudei isto como pediste, sem partir do princípio de que "BFApp fica escondido numa secção". A conclusão a que cheguei tem fundamento próprio — não é a mesma recomendação da Fase 0 repetida sem revisão.

### O paralelo que não se aplica bem aqui

O modelo óbvio (Apple/iPhone, Google/Android) funciona porque a marca-mãe tem **vários produtos distintos** e cada um precisa de identidade própria para não se confundirem entre si. **A Black Forge tem um produto só.** Não há um segundo produto de que "BFApp" precise de se distinguir dentro da família Black Forge. Isto muda o problema: "BFApp" não está a resolver uma confusão entre produtos — está a distinguir **a montra (o website) da coisa em si (a aplicação)**, hoje e no futuro.

### A arquitetura recomendada

| Onde | Nome | Porquê |
|---|---|---|
| Logo/wordmark do header, em todas as páginas do site atual | **Black Forge** (sem alteração) | É a identidade que se pretende que fique na memória de quem ainda não conhece o produto. Introduzir um segundo nome na posição de maior visibilidade antes de a app existir arrisca confundir mais do que esclarecer |
| Hero da landing | **Black Forge**, sem menção a "BFApp" na headline | O hero já responde "o que é" e "o que ganho" — não é o sítio para uma segunda camada de nome |
| Nova secção de pré-visualização da app (secção 5) | **Primeira e principal aparição de "BFApp"** | É exatamente aqui que faz sentido nomear "a coisa que vais receber", distinta da montra que a está a mostrar |
| `/como-funciona` e `/planos`, na parte que descreve o que se desbloqueia após pagar | **"BFApp"** (ex.: "isto é o que abre no BFApp") | É o momento em que se fala do produto real, não da montra |
| CTAs de conversão (hero, paywall) | **Continuam a descrever a ação** ("Começar questionário"), não "Entrar no BFApp" | Implicaria acesso imediato a uma app que não existe — contradiz a regra já estabelecida de nunca apresentar futuro como presente |
| Metadados / SEO da homepage | **Sem alteração agora** — continua "Black Forge" | Ninguém procura "BFApp" ainda; introduzir a palavra na meta description da homepage não ajuda descoberta e comunica um produto que não existe ainda a motores de busca |
| Metadados da futura secção/página de pré-visualização, se for página própria | **Pode incluir "BFApp"** | Aí sim é o conteúdo real da página |
| Rodapé, textos legais, emails de sistema, autenticação, admin | **Só "Black Forge"** | É a marca que assina obrigações legais e comunicações — não faz sentido uma "aplicação" ainda inexistente assinar um email de recuperação de password |
| Lockup "BFApp by Black Forge" | **Reservado para dentro da própria pré-visualização** — como se fosse a "barra de título" de um mockup de interface, e mais tarde para o wordmark real dentro da aplicação quando existir | É onde esse lockup tem função real: assinar a coisa que está a ser mostrada dentro do mockup, não decorar o site |

**[DECISÃO TUA]** Duas perguntas que esta arquitetura não resolve sozinha:
1. A palavra "BFApp" traduz-se ou mantém-se igual em `en`/`es`? Recomendo manter-se igual nas três locales (é um nome próprio, não uma descrição) — mas é a tua chamada.
2. Vale a pena um item de navegação novo no header a apontar para a secção/página de pré-visualização (ex.: "O BFApp" ou "A app")? Só faz sentido se essa secção tiver profundidade de conteúdo suficiente para justificar ser destino de navegação própria — ver secção 5.

---

## 4. Avaliação crítica da Fase F2/F3

**[RECOMENDAÇÃO]** Como pedido: não presumo que a F2/F3 está automaticamente perfeita. Avaliação honesta por área.

| Área | Estado | Avaliação |
|---|---|---|
| As 4 regras de cor/densidade (Regra 1-4) | **Permanece** | Validadas de novo pela investigação profunda da Fase 0 — não é só "já estava decidido", é decisão reforçada por evidência nova |
| Escala tipográfica (`.display-*`) | **Permanece, mas incompleta** | Cobre títulos e números de marketing. **Não cobre** o vocabulário visual que os mockups de app vão precisar (bolha de conversa, etiqueta de estado, texto de sistema pequeno) — não é defeito, é lacuna a preencher (secção 7) |
| Sistema de cor (tokens) | **Permanece** | Sólido, bem documentado, gate automático (`contraste.mjs`) que impede regressão |
| Motion (uma entrada por secção, zero loop infinito) | **Permanece como regra, mas precisa de uma extensão explícita** | A regra nunca previu "indicador de digitação" de um mockup de chat — não é o mesmo tipo de animação que foi removida (decorativa, em repouso), mas a regra tal como está escrita não distingue isso. Ver secção 7 |
| Hero da landing (plano real, sem foto de corpo) | **Permanece** | É provavelmente a melhor decisão de toda a F2 — mostra output verificável em vez de promessa. Não mexer |
| Estrutura de secções da landing (Hero → Como Funciona → Método) | **Incompleta face à ambição atual** | Isto é a crítica mais séria desta avaliação: a página atual é uma landing curta e limpa, mas **rasa** comparada com a profundidade de storytelling que a WHOOP usa (loop de produto, personalização, prova de funcionamento, pricing como parte da narrativa). A F2/F3 corrigiram a gramática visual; não expandiram a arquitetura de conteúdo. Isso é o que esta proposta trata na secção 5 |
| `/como-funciona` | **Permanece na estrutura, expande no conteúdo** | Já foi reescrita e está alinhada ao sistema; precisa de uma secção nova para a pré-visualização da app, não de mais retoques visuais |
| Questionário (17 passos, `max-w-lg`, tipografia) | **Permanece** | Estruturalmente resolvido; falta camada narrativa (secção 9) |
| Logótipo | **Substituir/evoluir** | Ver secção 2 — é o elemento mais desalinhado de todo o produto |
| Disciplina de placeholders (`ImagemEmFalta`, `.bloco-futuro`, `.selo-futuro`) | **Permanece e estende-se** | É exatamente o padrão certo para os novos mockups de app (secção 6) |
| Nenhuma pré-visualização da app | **Novo, por construir** | Zero por cento feito — é o maior espaço em branco desta proposta |

**Conclusão desta secção:** a F2/F3 fizeram bem o trabalho de **consistência** (uma gramática visual só, aplicada a tudo). Não fizeram o trabalho de **profundidade de storytelling** — porque não era o âmbito delas. Esta proposta não deve "continuar a F2/F3 mecanicamente"; deve **construir a parte que falta em cima da base sólida que a F2/F3 deixaram**.

---

## 5. Arquitetura da experiência / estrutura do website

**[RECOMENDAÇÃO]** Proposta de arquitetura de secções, mantendo o que já existe e acrescentando o que falta:

### Landing (`/`)

1. **Hero** — mantém-se como está (secção 1 desta tabela não muda).
2. **Como funciona** (4 passos) — mantém-se.
3. **NOVO — "O sistema"** (nome de trabalho): a secção que introduz o loop completo (secção 1.1) de forma visual — um diagrama simples (não uma imagem, um componente de UI com os 8 nós do loop), marcando claramente quais peças já existem (`questionário`, `plano`) e quais são a visão futura (`coach`, `registo`, `progresso`). **É aqui que "BFApp" aparece pela primeira vez**, como o nome do que o loop completo forma. Rotulagem obrigatória: as peças futuras têm `.selo-futuro`, não têm CTA próprio.
4. **O método** (4 pilares) — mantém-se.
5. **NOVO ou expandido — pré-visualização do BFApp**: três blocos de mockup (Coach, Treino+Progresso, Nutrição) — ver secção 6. **[DECISÃO TUA]**: isto cabe como secção na landing, ou justifica uma página própria (`/bfapp`) com item de navegação dedicado? Recomendo página própria **se** os três blocos tiverem profundidade suficiente (mais do que uma imagem cada — idealmente uma pequena narrativa por bloco, ao estilo `/como-funciona`); recomendo secção na landing **se** o conteúdo for mais compacto. A decisão de conteúdo determina a decisão de arquitetura, não o contrário.

### `/como-funciona`

Mantém a estrutura atual (os 4 passos "respondes → sai o plano → treinas → ajustas"). **Acrescento um quinto bloco, opcional**: "depois" — uma transição curta que liga o fim do fluxo atual (ajustas o plano) à existência futura do BFApp, evitando que a página pareça terminar num beco sem saída.

### `/planos`

Mantém a estrutura e o preçário. Acrescenta uma frase que liga o pagamento ao BFApp como o que se desbloqueia — não uma funcionalidade nova, só framing.

### `/historias`, `/perguntas`

Sem alterações estruturais propostas.

---

## 6. Apresentação da futura app — coach, treino, nutrição, objetivos/progresso

**[RECOMENDAÇÃO]** Especificação conceptual dos três blocos de mockup, todos seguindo a mesma disciplina já usada no hero (`gerarPlanoExemplo()`): rotulado como exemplo/conceito, sem dados inventados que pareçam reais, e alinhado ao sistema de cor existente sem cores novas.

### Bloco 1 — Coach (chat)

- **O que mostra**: uma troca curta (3-4 mensagens) que ilustra "o que devo fazer agora?" — ex.: utilizador diz "só tenho 30 minutos hoje", o coach responde com um ajuste ao plano *real* (mesma lógica do gerador de regras, não texto inventado à mão, se for tecnicamente possível gerar o exemplo a partir do motor real).
- **Referência visual**: WhatsApp, não ChatGPT — bolha só do lado do utilizador, resposta do coach a largura mais próxria do conteúdo (não bolha simétrica), consistente com a forma como a própria visão do produto já descreve a experiência ("como falarias com um personal trainer no WhatsApp").
- **Rotulagem**: `.selo-futuro` visível ("Conceito — o coach ainda não existe"), sem interatividade nenhuma (não é um chat a sério, é uma imagem/componente estático).
- **Motion**: estático por defeito. Se houver animação, só a mesma entrada única (`bf-entrada`) que o resto do site usa — sem indicador de "a escrever" em loop, para não reabrir a regra "zero loop infinito" por uma peça de marketing.

### Bloco 2 — Treino + Progresso (dashboard)

- **O que mostra**: um cartão com 2-3 números reais de exemplo (ex.: "3 de 4 treinos esta semana", "12 exercícios registados") usando `.display-numero` — mesma disciplina do "6 exercícios excluídos" do hero atual. **Nunca** um score sintético tipo "Recovery 85%" — o BFApp não tem sensores, e inventar um score sem dados reais por trás violaria a regra de nunca fabricar dados, mesmo em exemplo.
- **Distinção clara**: isto responde "onde estou", não "o que faço agora" — reforça a divisão chat/dashboard da secção 1.1.

### Bloco 3 — Nutrição (registo por conversa)

- **O que mostra**: uma mensagem de exemplo ("comi arroz com frango ao almoço") e uma confirmação curta do sistema — sem números nutricionais inventados (macros, calorias) que pareçam prescrição real, por causa da fronteira legal já identificada na Fase 0 (nutrição é profissão regulada em Portugal). Recomendo que o exemplo mostre **registo**, não **análise nutricional concreta**, precisamente para não cruzar essa linha antes de haver especificação legal do que o coach pode dizer sobre alimentação.

### Bloco transversal — Objetivos

Não recomendo um quarto bloco visual separado — "objetivos" já está implícito no dashboard (bloco 2) e no contexto que alimenta o coach (bloco 1). Um quarto bloco arrisca diluir a mensagem em vez de a reforçar.

---

## 7. Sistema visual — evolução

**[RECOMENDAÇÃO]**

- **Cor**: nenhuma cor nova. Os mockups cabem inteiramente nas cores já existentes (aço/branco-cinza para texto e superfícies, verde só se houver uma confirmação real tipo "treino concluído", brasa só num CTA por ecrã).
- **Um sistema semântico de 3 estados, à WHOOP (verde/amarelo/vermelho)**: **não recomendo introduzir isto agora.** O sistema da WHOOP funciona porque tem dados objetivos (biometria) a alimentá-lo. O BFApp não tem — um "semáforo" de consistência inventado seria decoração disfarçada de dado, o que a Regra 1 já proíbe. Se um dia houver dados reais suficientes (histórico de treinos ao longo de meses), pode fazer sentido revisitar isto — não agora.
- **Tipografia**: recomendo uma extensão pequena e não disruptiva à escala existente — um estilo para "texto de sistema/etiqueta de mockup" (ex.: `.mock-label`), reaproveitando `.eyebrow` já existente em vez de inventar um quinto degrau.
- **Motion**: nenhuma animação nova em loop. Os mockups são estáticos, com a mesma entrada única que todo o resto do site já usa.
- **Logótipo**: ver secção 2 — resolução independente desta proposta, mas com impacto direto em qualquer lockup de BFApp.

---

## 8. Componentes novos necessários (proposta, não implementação)

| Componente | Função |
|---|---|
| Bloco "loop" (diagrama dos 8 nós) | Landing, secção "O sistema" |
| Mockup de chat (coach) | Landing/`/bfapp`, `/como-funciona` |
| Cartão de dashboard/progresso | Landing/`/bfapp` |
| Mockup de registo de nutrição | Landing/`/bfapp` |
| Wordmark "BFApp" (tipográfico, ver secção 2/3) | Dentro dos mockups, e futuramente dentro da app real |

Todos reaproveitam `.superficie`, `.selo-futuro`, `.bloco-futuro` e a escada de cor já existentes — nenhum precisa de sistema novo de raiz.

---

## 9. Questionário

**[RECOMENDAÇÃO]** Mantidos os 17 passos e a estrutura — não há nenhuma proposta de os reduzir ou aumentar. O que muda é só framing narrativo:

- Uma linha curta perto do início ("é aqui que o Black Forge começa a conhecer-te"), não uma pergunta nova.
- No passo de análise (onde o motor de regras já corre de verdade), reforçar que a informação fica guardada — porque isso já é verdade hoje, não é promessa.
- **[FACTO, achado da Fase 0, fora do âmbito desta proposta de design mas relevante]**: o questionário não encadeia automaticamente para a criação de conta no final — é um problema funcional, não de copy, e fica registado para a fase de implementação decidir se corrige.

---

## 10. Mobile / responsividade

**[RECOMENDAÇÃO]** Os três mockups (secção 6) devem ser desenhados mobile-first, seguindo o padrão já confirmado na investigação (composer fixo no fundo em apps de mensagens, coluna única) — não adaptações de uma versão desktop. A assimetria de breakpoints já identificada na Fase 0 (pouca atenção ao intervalo tablet) é motivo para testar estes componentes especificamente nesse intervalo, já que são mais densos que o resto do marketing site.

## 11. CTAs / conversão

**[RECOMENDAÇÃO]** Mantém-se uma única CTA real no site: "Começar questionário". A secção de pré-visualização do BFApp não deve introduzir uma segunda CTA a competir (Regra 2) — se tiver CTA próprio, deve apontar para o mesmo questionário, não para "aceder" a algo que não existe.

---

## 12. Resumo — o que permanece, o que muda, o que é novo

| | Permanece sem alteração | Muda | É novo |
|---|---|---|---|
| Cor/tokens | ✅ | | |
| Tipografia (títulos/números) | ✅ | extensão pequena p/ mockups | |
| Motion | ✅ regra geral | | pattern para mockups estáticos |
| Hero da landing | ✅ | | |
| Estrutura landing (hero/como funciona/método) | ✅ | | + secção "O sistema" + pré-visualização |
| `/como-funciona` | ✅ estrutura | + bloco de transição | |
| Questionário (passos/estrutura) | ✅ | copy de framing | |
| Logótipo | | provável substituição/simplificação | |
| Nome "BFApp" | | | ✅ |
| Mockups coach/dashboard/nutrição | | | ✅ |

---

## 13. Perguntas para a tua decisão, consolidadas

1. **Logótipo** (secção 2): opção A (wordmark tipográfico puro), B (emblema simplificado/vetorial) ou C (não mexer agora)?
2. **"BFApp" traduz-se nas locales en/es ou mantém-se igual?** (secção 3) — recomendo manter-se igual.
3. **Item de navegação novo para a pré-visualização do BFApp?** (secção 3/5) — depende da profundidade de conteúdo que decidires para essa secção.
4. **Secção na landing ou página própria (`/bfapp`) para a pré-visualização?** (secção 5) — recomendo decidir depois de veres o esboço de conteúdo dos três blocos.
5. **Vale a pena o bloco de transição extra em `/como-funciona`?** (secção 5) — pequeno, mas é uma adição, não estava pedido explicitamente.

---

## 14. Próximos passos

Esta proposta não implementa nada. Se aprovares (com ou sem correções):
1. Resolvo primeiro as perguntas da secção 13 contigo.
2. Só depois desenho o detalhe visual/copy concreto (não neste documento — precisa da tua aprovação de direção primeiro).
3. **Só depois de aprovares essa direção** atualizo os documentos antigos relevantes (`docs/2026-08-29-decisoes-visao-coach.md`, `docs/ESTADO-2026-09-13.md`, `CLAUDE.md`) para refletirem a nova fonte de verdade, como combinámos.
4. Implementação de código só depois disso.

**Nenhum ficheiro de produto foi alterado nesta sessão.**

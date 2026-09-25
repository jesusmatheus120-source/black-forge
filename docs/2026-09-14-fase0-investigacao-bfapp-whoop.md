# Fase 0 — Investigação, benchmark e definição de direção (BFApp / WHOOP)

**Data:** 2026-09-14
**Modo:** investigação e análise pura. **Zero alterações a código, CSS, copy, traduções, imagens, rotas.** O único artefacto desta sessão é este ficheiro.
**Base:** branch `feat/redesenho-nova-direcao` em `bc52548` (fim da Fase F3, conforme `docs/ESTADO-2026-09-13.md`).
**Método:** três investigações em paralelo — WHOOP (fetch direto ao site + documentação oficial), ChatGPT + outras referências (Fitbod, Future, Noom, Oura), e auditoria só-leitura do código atual — mais leitura do histórico de decisões do próprio repositório (`docs/2026-08-28-analise-visao-coach.md`, `docs/2026-08-29-decisoes-visao-coach.md`, `docs/2026-09-13-prompt-fase-f2.md`, `docs/ESTADO-2026-09-13.md`).

> **Nota de critério, acrescentada a pedido explícito do dono na mesma sessão:** os documentos e decisões antigas acima são lidos como **contexto histórico, não como regras vinculativas**. Onde a investigação atual contradiz uma decisão anterior, a secção R confronta as duas explicitamente e recomenda o que deve mudar, ser substituído ou manter-se — sem presumir que a decisão mais antiga prevalece. Depois de o dono aprovar a direção deste relatório, a atualização dos documentos antigos (para deixarem de defender uma direção que já não é a atual) é trabalho desta mesma equipa, não deste ficheiro.

---

## A. Resumo executivo

**A coisa mais importante que esta investigação encontrou não veio de fora — veio do próprio repositório.** Uma parte substancial do que este documento pediu para investigar já foi decidida e já foi construída, um dia antes desta sessão:

- A visão "um coach que anda contigo" já está registada como P0 do produto desde 2026-08-28/29.
- **A WHOOP já é o benchmark visual oficial do projeto** — não deste documento, do anterior. A Fase F2 (2026-09-13) tem uma secção inteira, "A direção visual: o modelo é a app do WHOOP", com quatro regras de cor/tipografia/densidade extraídas da app da WHOOP (não do site de marketing dela) e já aplicadas à landing e ao `/como-funciona`. A Fase F3 espalhou essas regras pelo resto do produto.
- A economia do coach (preço, custo de API, modelos Haiku/Sonnet, margem) já está fechada (Decisão 1, 2026-08-29).
- O tom de sargento já saiu da marca (33 chaves reescritas, Fase C).
- O questionário já foi reduzido de 18 para 17 passos, e a proposta de o encurtar mais por fricção **já foi rejeitada pelo dono com fundamento de conversão** — não deve ser reaberta sem dados novos.

O que esta investigação acrescenta de novo, que a Fase F2/F3 não cobriu:

1. **O conceito "BFApp" como nome do produto digital, distinto da marca Black Forge, não existe em nenhum documento do repositório antes desta sessão.** É uma decisão nova, introduzida no prompt desta conversa. Tem implicações de copy, metadados e i18n que ainda não foram avaliadas.
2. **A F2/F3 tornaram o *site* consistente com a gramática visual da app da WHOOP** (cor, tipografia, densidade). **Não construíram nenhuma pré-visualização da futura app** — chat do coach, dashboard, ecrã de nutrição. Isso é pedido explícito deste documento (secção 25) e é trabalho novo, zero por cento feito.
3. **A investigação de ChatGPT e de outras referências (Fitbod, Future, Noom, Oura) é nova** — nenhum documento anterior no repositório as menciona.
4. **A auditoria de código encontrou 5 factos concretos não documentados antes**: uma segunda tabela de preços morta com valores errados (`PLAN_PRICES`), um role de admin (`suporte`) promovível mas sem acesso funcional nenhum, 5 imagens órfãs no disco, 2 componentes com legendas em português hardcoded fora do next-intl (nos placeholders de `/como-funciona` e `/historias`), e confirmação de que o gerador de planos por regras é real e corre de facto no passo 15 — só a geração por IA é que não existe (distinção mais fina do que o `CLAUDE.md` descreve).

A recomendação central deste relatório (secção T) é: não recomeçar a direção visual do zero — ela já existe e está bem fundamentada. O trabalho da próxima fase é **estender o mesmo princípio (WHOOP como app-molde) das duas páginas de marketing já convertidas para as peças que ainda faltam**: a pré-visualização da app futura no site, o nome BFApp, e o questionário como início de relação (não só como funil).

---

## B. WHOOP — investigação profunda

**Nota de acesso:** `whoop.com` devolve 403 a pedidos diretos (proteção Cloudflare). A investigação usou um proxy leitor (`r.jina.ai`) para várias páginas de marketing, a documentação técnica oficial em `developer.whoop.com` (sem bloqueio), a App Store da Apple, e artigos de terceiros com medições diretas de CSS/DOM (norrly.io, 925studios.co) quando o acesso direto falhou. Todas as afirmações abaixo estão marcadas.

### Navegação
**NÃO VERIFICADO** — o extrator de texto não preserva menus fixos/JS. **INFERIDO** (via case study da agência que fez o redesign, basicagency.com): a WHOOP abandonou "a abordagem tradicional de eCommerce" a favor de organização por perfis de utilizador ("atletas de elite" → "otimização pessoal" generalista), não por categorias de produto.

### Hero
**OBSERVADO** (homepage): *"The wearable designed for lasting progress"* / *"WHOOP turns 24/7 health insights into personalized coaching to help you sleep, train, and feel better."* CTA único: "Join Now". **OBSERVADO** (`how-it-works`): *"Guidance that keeps you moving forward"* / *"The WHOOP device and app work together to turn your data into clear, personalized coaching."*

### Storytelling
**OBSERVADO** (ordem real da homepage): valor core (sono/esforço/stress/coração) → grelha de 8 painéis de funcionalidades → CTA de produto → Advanced Labs (testes de sangue) → prova social de atletas ("Backed by PHDs, worn by MVPs": Cristiano Ronaldo, Mahomes, Niall Horan) → testemunhos comuns → disclaimers médicos. Não há uma secção verbal de "problema" — a página assume que o visitante já sabe o problema e vai direto a produto + dados + prova social.

### Apresentação da app
**OBSERVADO** (App Store): métricas oficiais — Sleep 0-100%, Recovery (0-100% na doc técnica, app store diz 1-99%, pequena inconsistência entre fontes oficiais), Strain 0-21, Stress 0-3 em tempo real, "WHOOP Age" (idade biológica), 160+ hábitos rastreados, WHOOP Coach citado como "IA para recomendações personalizadas". **OBSERVADO** (imagem na homepage, via legenda extraída): dashboard em anéis circulares (ring dials) com os três números-âncora lado a lado: Sleep 74%, Recovery 85%, Strain 14.2. **NÃO VERIFICADO**: nenhum screenshot real foi visto por este agente — tudo vem de texto/legendas.

### Componentes
**OBSERVADO/INFERIDO**: cards de feature em grelha; gauges circulares para as 3 métricas-âncora; sistema semântico de 3 cores (verde=pronto, amarelo=intermédio, vermelho=descansar); pricing em grelha de planos por hardware (não por funcionalidade) — WHOOP One / Peak / Life / Certified Pre-owned, todos com a mesma frase-base: *"Each WHOOP membership includes our most advanced wearable technology, 24/7 health insights, and personalized coaching."*

### Visual
**INFERIDO** (medição de terceiro, norrly.io): site de marketing claro (fundo branco, texto preto, CTA azul-violeta `#4a53ff`), fonte Proxima Nova. **Ponto crítico, confirmado por duas fontes independentes**: **o site de marketing é claro; é a app que é escura.** A app usa fundo preto por razão funcional documentada ("contraste para pontos de dados coloridos", "reduz fadiga visual em verificações 5h30-22h"), não por estética. **Isto já foi identificado e adotado corretamente na Fase F2** ("O nosso modelo é a app, não o site" — ver secção O).

### Product Loop (ver secção E, mais detalhe)
**OBSERVADO**, via documentação técnica oficial (`developer.whoop.com/docs/whoop-101`): o ciclo Recovery→Strain Target→ação→Sleep→Recovery é circular e documentado formalmente, não uma leitura de terceiros.

### Dados → Decisão
**OBSERVADO**: nunca gráfico cru como primeira camada — sempre "score único + cor semântica + ação recomendada". O Strain Coach recalcula o alvo de esforço em tempo real e usa alerta háptico para sinalizar quando parar/continuar.

### Feature → Benefit → Outcome
**OBSERVADO**: mesmo a ficha da App Store abre com outcome, não spec: *"WHOOP is the leading wearable that turns comprehensive health insights into daily action."*

### Personalização ao longo do tempo
**OBSERVADO** (citação oficial, `how-it-works`): *"calibrates to you — because no two bodies are the same."* Existe uma funcionalidade nomeada **"My Memory"** que guarda objetivos/preferências/rotinas e o Coach "learns from and remembers" — vocabulário quase idêntico ao que a visão do Black Forge já usa ("não precisas de explicar nada duas vezes").

### IA com contexto, não genérica
**OBSERVADO** (artigo oficial "7 ways to use WHOOP Coach"): prompts reais publicados pela própria WHOOP misturam deliberadamente conhecimento geral ("What is Zone 2 training?") com consulta ao histórico pessoal ("What is my worst Recovery Score?") — comunicando que é a mesma IA que sabe as duas coisas. **Facto à parte**: há um anúncio oficial "WHOOP Coach Powered by OpenAI" — a WHOOP é publicamente transparente sobre o motor de IA subjacente, envolto na sua camada proprietária de dados/contexto.

### Pricing
**OBSERVADO**: estrutura por tier de hardware, não por funcionalidade de software — todos os planos têm acesso igual a Sleep/Strain/Recovery/coaching. "Personalized coaching" está sempre no pacote base, nunca como upsell. **Ressalva**: valores exatos ($199/$239/$359) podem estar desatualizados — tratar como estrutura, não como números fixos a citar.

---

## C. ChatGPT — experiência conversacional

**Nota de acesso:** a app autenticada do ChatGPT não foi acedida (exige login). Tudo abaixo vem de páginas oficiais indexadas e artigos de design de terceiros (925studios, setproduct, uxpin) — marcado por convergência de fontes.

- **OBSERVADO** (múltiplas fontes convergentes): input em branco, minimalista, sem onboarding forçado — "comunica competência do utilizador". Mensagens do utilizador em bolha à direita; respostas do assistente a largura quase total, em Markdown real, sem moldura.
- **OBSERVADO**: streaming token-a-token é central à perceção de velocidade — citação de análise de design: *"a 10-second wait for a complete response feels like failure. With streaming, a 10-second response that begins appearing after 0.3 seconds feels fast."*
- **OBSERVADO**: barra lateral agrupa conversas por período ("Hoje", "Últimos 7 dias"); falha reportada por terceiros — não há pesquisa por *conteúdo*, só por título.
- **OBSERVADO, ponto crítico de design**: existem dois sistemas de memória distintos — "saved memories" (factos pedidos explicitamente) e "chat history reference" (resumo compilado de padrões, não histórico bruto reinjetado). Um artigo de referência (Simon Willison) critica a opacidade deste "dossiê" — o utilizador não sabe exatamente o que foi retido.
- **OBSERVADO**: barra de ações pós-mensagem (copiar, regenerar, like/dislike); mensagens do utilizador editáveis inline, gerando novo ramo de resposta.
- **NÃO VERIFICADO**: diferenças mobile/desktop específicas do ChatGPT (o que existe é padrão de setor, não confirmação direta).

**Implicação para o BFApp**: o modelo "resumo compilado" de memória (não histórico bruto) é a escolha de arquitetura mais relevante a copiar — controla custo de tokens (importante com a margem já calculada a 80%) mas exige decidir o quão transparente ser sobre o que foi "lembrado". Isto ainda não está decidido para o BFApp (ver secção R).

---

## D. Outras referências

| Referência | O que faz | Por que é relevante | O que aprender | O que NÃO copiar |
|---|---|---|---|---|
| **Fitbod** | Gera o treino do dia por IA, com "Exercise Selector" + "Capability Recommender" que pontuam exercícios por objetivo, histórico e **recuperação por grupo muscular** | É a peça mais próxima da promessa "deixa de decidir o que treinar" | A lógica de recuperação por grupo muscular e ajuste automático a faltas é "decisão automática visível" — dá credibilidade se explicada, não só executada | Densidade técnica de ginásio (hipertrofia 6-12 reps) — assustaria o público 25-50 que já desistiu |
| **Future** | Coach humano dedicado + app, chat diário, dados de Apple Watch em tempo real, $149-199/mês sem upsells | Ponto de comparação direto para "personal trainer via WhatsApp" | O valor vem do **check-in proativo**, não só do plano — sugere que o coach de IA deve iniciar contacto ("notei que faltaste ontem") | Preço/modelo de negócio de coach humano 1:1; dependência de hardware (Apple Watch) |
| **Noom** | CBT para perda de peso: lições diárias + coach humano (SLA 24h) + chatbot IA "Welli" 24/7 | Valida a tese de que IA resolve o problema de disponibilidade que humano não resolve | Combinar respostas reativas (IA) com micro-lições proativas sobre o "porquê" do plano | Tom didático/terapêutico obrigatório (sente-se "trabalho de casa") e gamificação agressiva de registo diário — risco de ansiedade, contraria "alívio de carga" |
| **Oura** | Score único ("Readiness") + app em 3 camadas por horizonte temporal: Today / Vitals / My Health | Referência forte para dashboard (ecrã 6/9) — como não afogar em números | Estrutura de 3 camadas (hoje / semana / tendência) e **baseline individual** ("o que é normal para ti", não norma populacional) — evita comparar quem começou há 2 semanas com um atleta | Hardware passivo (anel); estética "score 0-100" pode ansiogenizar quem já desistiu antes |

---

## E. Product Loop — WHOOP

```
DADOS (HRV, RHR, sono, temperatura, SpO2, respiração)
        ↓
INTERPRETAÇÃO (Recovery %, categorizado verde/amarelo/vermelho)
        ↓
ORIENTAÇÃO (Strain Target diário, recalculado em tempo real)
        ↓
AÇÃO (treino, com alerta háptico ao atingir o alvo)
        ↓
NOVOS DADOS (o Strain do dia influencia a necessidade de sono da noite seguinte)
        ↓
(o ciclo fecha em Recovery do dia seguinte)
```

Documentado oficialmente como circular: *"o Strain do dia anterior influencia a necessidade de sono e recuperação, que por sua vez determinam o score de Recovery matinal."* O WHOOP Coach acrescenta uma camada conversacional por cima deste loop numérico, em dois momentos fixos do dia (Daily Outlook de manhã, Day in Review à noite).

## F. Product Loop — BFApp (adaptado, ainda não construído)

```
QUESTIONÁRIO (objetivo, experiência, local, dias, duração, limitações)
        ↓
CONTEXTO (perfil inicial)
        ↓
COACH (conversa: "treino de peito hoje", "só tenho 30 min")
        ↓
RECOMENDAÇÃO (plano/ajuste, usando o motor de regras + contexto)
        ↓
AÇÃO (o utilizador treina / come / regista)
        ↓
REGISTO (histórico de treinos, refeições, peso)
        ↓
ANÁLISE (padrões: "só fazes duas refeições, é por isso que a proteína não sobe")
        ↓
NOVO CONTEXTO (o coach já sabe isto da próxima vez)
        ↓
COACH (o ciclo fecha)
```

**Estado real de cada peça, verificado no código (ver secção J):**

| Peça do loop | Estado |
|---|---|
| Questionário → Contexto | `VERIFIED` — 17 passos, motor de regras real corre no passo 15 |
| Contexto → Coach | `WRITTEN` parcial — `buildAIPayload()` existe, nunca é chamada |
| Coach → Recomendação | não existe — zero integração Anthropic |
| Recomendação → Ação | `VERIFIED` só para o plano inicial (não para ajustes conversacionais) |
| Ação → Registo | não existe — zero tabelas de mensagens/refeições/pesagens |
| Registo → Análise | não existe |
| Análise → Novo Contexto | não existe |

O loop da WHOOP é fechado por sensores automáticos (o utilizador não faz nada, o anel/banda mede). **O loop do BFApp depende inteiramente de registo ativo por conversa** — não há hardware. Isto é uma diferença estrutural relevante, não um detalhe: o "atrito zero" da WHOOP vem do hardware; o do BFApp, se existir, tem de vir da qualidade do parsing de linguagem natural (já identificado em `docs/2026-08-28-analise-visao-coach.md` PARTE 4 como "o item mais subestimado" da visão).

## G. Dados → Decisão

**WHOOP**: score único + cor semântica + ação, nunca gráfico cru primeiro.

**BFApp, o que já existe**: o `/como-funciona` e a landing já aplicam este princípio num único sítio verificável — o número de "exercícios excluídos por lesão" em `.display-numero` (52px), calculado ao vivo por `excludedByLimitations()` a partir do gerador real (Decisão D-F2-2/D-F2-3, Fase F2). É pequeno em escala, mas é o único número do site que é *decisão do sistema tornada visível*, não estatística de marketing.

**O que falta**: este princípio só existe num sítio. O resto do site ainda não tem uma segunda instância de "dado → decisão explícita". Candidatos óbvios para uma próxima fase, mantendo a regra de nunca inventar números: dias de treino por semana escolhidos, duração da sessão, percentagem de desconto da roleta (já sinalizado para F3/F5 no próprio prompt da F2).

## H. Feature → Benefit → Outcome

A copy atual do produto **já segue este padrão** desde a Fase C/D — "Deixa de decidir o que treinar" é outcome, não feature. Mapeamento explícito pedido pelo documento de origem:

| Feature | Benefit | Outcome |
|---|---|---|
| Coach conversacional | Não precisas de decidir sozinho | Sabes o que fazer agora |
| Dashboard (não existe) | Visualizas o teu percurso | Percebes a evolução |
| Contexto acumulado | Não repetes tudo outra vez | A experiência fica mais pessoal |
| Treino personalizado | Não montas o treino | Sabes o que fazer hoje |
| Registo por conversa (não existe) | Não preenches tabelas | O sistema sabe sem esforço teu |

Isto é recomendação de enquadramento para a próxima fase de copy — não uma mudança a aplicar agora.

## I. Personalização ao longo do tempo

**WHOOP**: "My Memory" + linguagem explícita de calibração ("no two bodies are the same").

**BFApp, hoje**: o questionário alimenta o motor de regras **uma vez**. Não há acumulação de contexto ao longo do tempo — zero persistência de conversas, refeições ou pesagens (confirmado por grep, secção J). A promessa "não precisas de repetir o que já contaste" ainda não é verdadeira além do próprio questionário (que já não pergunta duas vezes a mesma coisa dentro de si próprio).

**Recomendação de comunicação honesta para o site** (sem prometer o que não existe): a landing pode dizer que o plano de hoje é gerado a partir do que a pessoa respondeu — isso é verdade e já `VERIFIED`. Não pode dizer que "o coach lembra-se de tudo" até essa persistência existir.

## J. Análise do nosso código

Consolidado da auditoria só-leitura (nenhum ficheiro foi alterado; confirmado por `git status`/`git diff --stat` antes e depois).

### Arquitetura
- Duas árvores de rotas: `src/app/[locale]/*` (produto, i18n) e `src/app/admin/*` (interno, sem locale, por desenho).
- `src/features/plan/` existe e funciona, mas **não está listada** entre as features oficiais do `CLAUDE.md` — desatualização de documentação, não do código.

### Sistema de design
- Os 15 tokens de `globals.css` batem com a doc; ficheiro bem autodocumentado com racional WCAG por decisão.
- **Não existe biblioteca de componentes React genérica** (`Button`/`Card`/`Input`) — cada feature reimplementa o seu próprio botão/input, com consistência garantida pelas classes CSS globais (`.btn`, `.btn-primario`), não por um design system em componentes.

### Landing / `/como-funciona`
- Hero já usa `gerarPlanoExemplo()` — output real do motor, não maquete estática. `VERIFIED`.
- **Achado**: `descricao` de `<ImagemEmFalta>` em `src/app/[locale]/page.tsx:264`, `StoriesPage.tsx:310` e `HowItWorksPage.tsx:136-154` está **em português hardcoded**, fora do next-intl, renderizado nas três locales. É o mesmo defeito já registado na memória do dono como recorrente (`feedback_i18n_hardcoded_pt`) — desta vez em componentes de placeholder de imagem introduzidos na própria Fase F2.

### Questionário
- 17 passos confirmados. `EMAIL_STEP = 14`; a partir daí a barra de progresso desaparece.
- **Achado relevante que corrige o `CLAUDE.md`**: o passo 15 ("análise") não é só uma animação — dispara de facto `generatePlanAction()` (motor de regras real) durante a animação, com timeout de segurança de 12s. O comentário no próprio ficheiro é explícito: *"A geração do plano é real e sempre foi — o que era falso era a checklist [de 6 frases fixas]."* A distinção correta não é "existe geração" vs "não existe" — é **geração por regras (real) vs. geração por IA (não existe)**.
- **Achado**: o questionário **não encadeia automaticamente** para "criar conta" no fim — o passo 17 (paywall) só mostra um toast de "pagamentos brevemente". O ecrã 3 do fluxo de 9 ecrãs do `CLAUDE.md` não está de facto ligado ao fim do questionário no código atual.

### Gerador de planos
- `RuleBasedPlanGenerator` (`rule_based_v1`) é determinístico por desenho (usa `dayIndex`, nunca `Math.random`). Filtro duro de exercícios por limitação (`isAllowed()`), sem exceções.
- `buildAIPayload()` confirmado como não-chamado em lado nenhum (grep). `AnthropicPlanGenerator` existe só como interface/comentário, arquitetura preparada para coexistência, zero implementação.

### Conta / Auth / Roleta
- Deteção de utilizador só-OAuth via `user.identities` real, não heurística. Bem feito.
- Roleta: resultado decidido **só no servidor**; rate-limit em memória é auto-reconhecido como defesa secundária, com unique constraint na BD como garantia real.
- `ProgressCard.tsx` já existe na área de conta, apesar do ecrã 9 "Progresso" estar listado como não implementado — vale confirmar com o dono se é placeholder ou dado real (não aprofundado nesta auditoria, fora de âmbito de Fase 0).

### Admin
- `requireAdminContext()` confirmado como único ponto de verificação de role.
- **Achado de bug funcional**: `UserRole` inclui `'suporte'`, a UI de permissões permite promover um utilizador a `suporte`, mas `requireAdminContext()` só aceita `admin`/`super_admin`. **Um utilizador promovido a `suporte` fica bloqueado do próprio painel** — o role existe ponta a ponta na UI/BD mas não tem caminho de acesso funcional. Não é um problema de segurança (nega acesso, não concede), mas é um defeito funcional real.
- Admin não usa next-intl em lado nenhum, por desenho (ferramenta interna) — não é o mesmo problema do i18n do produto público.

### Pricing
- `src/lib/pricing.ts` é a fonte única real, valores batem com o `CLAUDE.md`.
- **Achado de código morto e risco**: `src/features/quiz/lib/constants.ts:82-86` define uma **segunda tabela**, `PLAN_PRICES`, com valores **diferentes e errados** (24,99€/79,99€ em vez de 26,99€/89,99€). Confirmado por grep que não é importada em lado nenhum — é exatamente o tipo de segunda fonte de verdade que a reconciliação de preços já tinha eliminado, mas este resíduo sobreviveu.

### i18n
- Site público: paridade 1128/1128/1128 (ou 1350 conforme a fase — números do próprio `ESTADO`). Confirmado 0 casos de PT hardcoded fora dos 2 pontos já listados acima (placeholders de imagem).

### Responsividade / animações
- Framer Motion em 33 ficheiros, `prefers-reduced-motion` implementado globalmente. Zero animações em loop infinito (confirmado, e é uma decisão explícita da F3 — regressão se reaparecer).
- Assimetria de breakpoints: `sm:` 112 usos, `lg:` 52, `md:` 14, `xl:` 2 — o intervalo "tablet" recebe pouca atenção dedicada face a mobile/desktop.

### Imagens
- **Achado**: `atleta.png`, `calistenia.jpg`, `forca.jpg`, `resistencia.jpg`, `disciplina.jpg` em `public/images/` não são referenciados em lado nenhum de `src/` — ficheiros órfãos que continuam a ser publicados no deploy. (Já identificado como Decisão D7 pendente na Fase F1, confirmado ainda pendente por esta auditoria.)
- `logo.png` tem 547 KB para um logótipo — devia ser SVG (já registado no `ESTADO`).

**Confirmação**: nenhum ficheiro foi alterado durante a auditoria.

---

## K. Gap Analysis

| Área | Precisamos mudar | Devemos preservar | É diferente porque o produto é diferente |
|---|---|---|---|
| Sistema de cor/tipografia do site | — | As 4 regras WHOOP já aplicadas (F2/F3): cor com significado único, um acento por ecrã, números sobredimensionados, divulgação progressiva | — |
| Pré-visualização da app futura | Não existe nenhuma — WHOOP mostra a app extensivamente | — | O BFApp não tem app construída; a WHOOP tem produto real para fotografar. A pré-visualização do BFApp tem de ser claramente rotulada como conceptual (regra já estabelecida no projeto: nunca apresentar futuro como presente) |
| Nome do produto digital | "BFApp" como conceito ainda não existe em copy/metadados nenhuns | — | Decisão nova, ver secção R |
| Dashboard / gauges circulares | Não existe nada equivalente | — | O BFApp não tem sensores; qualquer "score" tem de vir de dados que o utilizador reportou, não medição automática — isto muda o que um dashboard pode honestamente mostrar |
| Questionário como início de relação | Falta a moldura narrativa ("é aqui que o Black Forge começa a conhecer-te") — hoje é visualmente correto (sistema aplicado) mas funcionalmente ainda lê como formulário | Manter os 17 passos — decisão já tomada e fundamentada, não reabrir | — |
| Coach com contexto vs. IA genérica | Não existe nenhuma integração — 0% construído | A arquitetura de `PlanGenerator` já está preparada para acoplar um gerador por IA sem tocar em persistência/UI | O produto WHOOP tem dados objetivos (biometria); o BFApp depende de dados autorreportados — a credibilidade do coach depende de parsing de linguagem natural, não de sensores |
| Pricing | — | Estrutura "um preço, tudo incluído" já corresponde ao princípio da WHOOP (coaching sempre incluído, nunca upsell) | — |
| Prova social | — | Zero testemunhos fabricados (regra dura do projeto) | A WHOOP usa nomes de atletas de elite; o BFApp não tem, nem deve simular, esse tipo de prova social |

---

## L. Mapeamento WHOOP → BFApp

| WHOOP | Função | Equivalente BFApp | Manter | Transformar |
|---|---|---|---|---|
| App com fundo escuro por função (contraste de dados) | Ambiente onde os dados/ação são o conteúdo | Sistema visual do site já convertido a este princípio (Fase F2/F3) | O princípio "dark mode com função, não estética" | Nada — já feito corretamente |
| Recovery/Strain/Sleep (3 números-âncora) | Reduzir biometria complexa a 3 decisões | Não há 3 métricas objetivas equivalentes (sem sensores) | O princípio de "poucos números, cada um com ação implícita" | Os números do BFApp vêm de registo ativo (treinos feitos, refeições, peso), não de medição — têm de ser tratados com mais cautela porque podem estar incompletos |
| Strain Coach (recalibração em tempo real do alvo) | Fecha dados→decisão automaticamente | O coach conversacional ajusta o plano quando o utilizador diz "só tenho 30 min hoje" | O princípio: o sistema decide, o utilizador não tem de interpretar dados | O mecanismo é conversa, não sensor — depende de o utilizador comunicar, ao contrário do Strain que é automático |
| "My Memory" | Personalização visível ao longo do tempo | Contexto acumulado do questionário + conversas futuras | O vocabulário de "não precisas de repetir" | Hoje só existe para o questionário; a extensão a conversas é 0% construída |
| WHOOP Coach com prompts que misturam conhecimento geral + histórico pessoal | Comunica "IA com contexto, não genérica" | Coach do BFApp, quando existir | A mistura deliberada de pergunta geral + pergunta pessoal na mesma superfície | — |
| Pricing por hardware, coaching sempre incluído | Nunca vender orientação como upsell | "Um preço, tudo incluído" já implementado | Preço único, sem escalões | — |
| Transparência sobre "Powered by OpenAI" | Confiança sobre o motor de IA | Decisão em aberto: o BFApp diz que usa Claude/Anthropic? | — | Ver secção R |
| Homepage com prova social de atletas de elite | Validação social | Zero — regra dura contra prova social fabricada | — | Não replicar; o BFApp não tem, nem deve fingir ter, este tipo de prova social |

---

## M. Arquitetura proposta do website (conceptual — não implementar)

Não há necessidade de propor uma arquitetura nova para as páginas já convertidas (landing, `/como-funciona`) — a estrutura de secções está deliberadamente preservada desde a F2 ("a organização e a estrutura de todas as páginas... não muda"). A proposta aqui é apenas para o que ainda não existe:

1. **Uma secção nova (landing ou página dedicada) que pré-visualiza a futura app** — coach, treino, nutrição, objetivos — seguindo a regra já estabelecida da Parte III do prompt da F2: espaço reservado, rótulo visível, nunca passar por conteúdo real. Diferença chave: até agora os placeholders da F2/F3 são para *fotografia futura*; esta proposta é para *mockups de interface futura* (chat do coach, cartão de dashboard) — um tipo de placeholder novo, mais próximo de wireframe do que de foto em falta.
2. **Reconciliar isto com a Decisão 4 de 2026-08-29** ("a hierarquia inverte-se, mas só quando o coach existir... fazê-lo agora era fazê-lo duas vezes"). Ver tensão detalhada na secção R — esta arquitetura não deve reestruturar `/planos` nem inverter a hierarquia real do produto; deve apenas *adicionar* uma secção de antevisão, sem tocar no que já existe.
3. **Onde o nome "BFApp" apareceria**, se aprovado: provavelmente como rótulo desta secção específica de antevisão ("Isto é o BFApp") e não espalhado pelo resto do site, para não competir com "Black Forge" como identidade primária em todas as páginas atuais.

---

## N. Direção de experiência (conceptual — não implementar)

- **Questionário**: manter os 17 passos e a estrutura atual; acrescentar moldura narrativa nos primeiros ecrãs — não perguntas novas, apenas contexto de "isto fica guardado, não vais ter de repetir" onde isso já é verdade (dentro do próprio questionário).
- **Chat vs. Dashboard** (quando existirem): o princípio "chat responde 'o que devo fazer agora', dashboard responde 'onde estou'" mapeia diretamente para o site — uma futura secção de antevisão pode usar exatamente esta distinção para explicar os dois modos de interação sem ainda os construir.
- **Mobile primeiro**: dado o padrão do setor (ChatGPT: composer fixo no fundo, coluna única) e a assimetria de breakpoints já identificada no código (pouca atenção ao intervalo tablet), qualquer mockup de coach deve ser desenhado mobile-first.

---

## O. Direção visual (conceptual — apenas para o que falta)

**O que já está feito e não deve ser refeito**: as quatro regras da Fase F2 (cor com significado único, um acento por ecrã, números sobredimensionados, divulgação progressiva), a escala tipográfica (Escala A, 34px secção, Barlow Condensed peso 700, caixa de frase), e a decisão de que o site de marketing usa o mesmo fundo escuro que a futura app, por analogia com a WHOOP.

**O que falta, especificamente para mockups de app**:
- Um padrão visual para "bolha de chat" consistente com o sistema de cor existente — ChatGPT usa bolha só do lado do utilizador; a mesma escolha reduziria trabalho de adaptação face ao padrão observado.
- Um padrão para "cartão de dashboard" que já use a Regra 3 (números sobredimensionados) — coerente com o que já existe no `.display-numero`.
- Nenhuma cor nova: a Regra 1 já impede introduzir cor decorativa; qualquer mockup de dashboard tem de caber nas cores já existentes (verde = confirmação, já usado; não introduzir um quarto significado de cor sem necessidade clara).

---

## P. Questionário

O questionário já foi tratado como parte fundamental do produto nas fases anteriores — não como formulário secundário — e essa decisão está bem documentada (`docs/2026-08-29-decisoes-visao-coach.md`, Decisão 3). Não há necessidade de reabrir o número de passos.

**O que este documento pede que ainda não foi feito**: transformar o questionário no "início da relação" de forma mais explícita — hoje ele está visualmente correto (sistema de design aplicado, `max-w-lg`, tipografia consistente) mas ainda não comunica de forma explícita "o Black Forge está a começar a conhecer-te" como experiência, distinta de "estás a preencher um formulário". Isto é copy e microinteração, não estrutura — compatível com os limites já impostos pela F2/F3.

---

## Q. Imagens / Placeholders

A lista de 6 imagens já está feita e aprovada (F2 §5, F3 §5, consolidada em `ESTADO-2026-09-13.md` §4) — não há necessidade de a refazer aqui. Resumo: 1 imagem de grupo na landing, 4 fotografias sequenciais no `/como-funciona` (uma delas — passo "sai o plano" — já resolvida como captura de interface, não fotografia), 1 imagem de mãos/antebraços em `/historias` sem rosto identificável.

**Novo, se a proposta da secção M avançar**: mockups de interface do coach/dashboard não são "imagens em falta" no mesmo sentido (não são fotografia a arranjar) — são componentes de UI a desenhar com dados de exemplo, seguindo a mesma regra já usada no hero (`gerarPlanoExemplo()`, rótulo "Exemplo" visível, nomes reais do catálogo, nada inventado). Este documento não propõe o desenho desses mockups — fica para a fase de proposta, após aprovação.

---

## R. Confronto crítico — decisões antigas vs. investigação atual

Esta secção existe porque o dono pediu explicitamente, na mesma sessão, para os documentos antigos serem tratados como **contexto, não como regras imutáveis**. O critério aplicado abaixo é: para cada decisão anterior relevante, olhar para o que a investigação desta fase (WHOOP, ChatGPT, outras referências, auditoria de código) mostra, e concluir de forma independente se a decisão se mantém, se precisa de ser reescrita ou se ficou obsoleta — sem assumir que "já foi decidido" encerra a questão.

### Tabela-resumo

| # | Decisão antiga | O que existia antes | O que a investigação atual mostra | Mantém-se? | Recomendação |
|---|---|---|---|---|---|
| 1 | Decisão 4 (29/08) — hierarquia coach/plano só se inverte quando o coach existir, "fazê-lo agora era fazê-lo duas vezes" | Bloqueava qualquer reestruturação de `/planos` ou da narrativa em torno do coach até haver coach real | A própria WHOOP usa o site de marketing para mostrar extensivamente a app — screenshots, prompts do coach, dashboards — muito antes de o produto estar nas mãos do visitante; e o pedido desta sessão (§25-26) pede exatamente uma pré-visualização assim | **Parcialmente** | Ver R-A abaixo — dividir a decisão em duas partes com âmbitos diferentes |
| 2 | Decisão 3 (29/08) — questionário mantém-se com o número de passos atual (18→17), redução por fricção rejeitada | Rejeitada com fundamento de conversão | Nenhuma referência investigada (WHOOP, Fitbod, Future, Noom, ChatGPT) fornece dado de conversão específico para o Black Forge — benchmark de UX não substitui dado de conversão A/B | **Sim, sem alteração** | Manter os 17 passos; só framing narrativo muda (secção P) |
| 3 | Pergunta nunca respondida (`ESTADO` §9) — o que é o logótipo (bigorna/martelo/chama), e se a imagética é compatível com o novo tom | Registada como pergunta aberta, sem urgência atribuída | A introdução do conceito "BFApp" como "produto tecnológico premium" e o benchmark de uma marca minimalista sem imagética marcial (WHOOP) tornam a pergunta mais urgente, não menos | **Não avaliável sem ver o logótipo** | Ver R-B abaixo — elevar a bloqueante antes de desenhar qualquer secção BFApp |
| 4 | F2 — "o modelo é a app da WHOOP, não o site dela"; site do Black Forge mantém-se escuro | Decisão tomada com pesquisa superficial de referências | Investigação profunda confirma e aprofunda a razão: o site da WHOOP é claro porque vende hardware em contexto de e-commerce; a app é escura porque é ambiente funcional de dados/ação. O Black Forge não vende hardware | **Sim, reforçada** | Manter sem alterações — já não é só decisão herdada, é decisão validada por evidência nova |
| 5 | F1/F2 — "cada cor significa uma coisa", vermelho não muda, sem acento frio | Decisão tomada por medição de contraste e por analogia inicial à WHOOP | Confirmado: a WHOOP usa um sistema semântico de 3 estados (verde/amarelo/vermelho) para recovery — não é decorativo, é funcional. O Black Forge ainda não tem nenhum equivalente de 3 estados para nada no produto | **Sim** | Manter a regra; ao propor mockups de dashboard (fase seguinte), considerar se faz sentido um sistema de 3 estados equivalente (ex.: consistência de treino) — não decidir agora |
| 6 | `CLAUDE.md` — "Black Forge é uma plataforma web de treino", sem menção a sub-produto | Documento não previa nenhuma camada de nome adicional | "BFApp" como nome do produto digital é conceito novo desta sessão, sem precedente | Não aplicável (não é conflito, é lacuna) | Ver R-C abaixo |

### R-A — A hierarquia coach/plano: dividir a decisão, não escolher um lado

A Decisão 4 de 29/08 tinha uma preocupação legítima e concreta: não vale a pena reestruturar uma página funcional real (`/planos`) duas vezes — uma vez agora, de forma especulativa, e outra vez a sério quando o coach existir. Essa preocupação **continua válida e não é anulada por nada que esta investigação encontrou**.

Mas a decisão, tal como está escrita, foi interpretada de forma ampla o suficiente para também impedir qualquer menção visual à experiência futura no site — e isso é uma leitura mais larga do que o argumento original sustenta. A WHOOP não espera ter o hardware nas mãos do cliente para lhe mostrar o dashboard: mostra-o na própria homepage, como parte da narrativa de venda, claramente enquadrado como "isto é o que vais ter". Isso não é "fazer o trabalho de reestruturação duas vezes" — é trabalho de storytelling de marketing que a reestruturação real ainda nem começou a fazer.

**Conclusão**: a Decisão 4 divide-se em duas partes que devem ser tratadas de forma diferente:
- **Mantém-se**: não tocar na arquitetura de informação real de `/planos`, nem inverter a hierarquia de páginas funcionais existentes, antes de o coach estar `VERIFIED`.
- **Substituído**: uma secção nova e aditiva (não uma reescrita do que existe) que mostra a experiência futura — coach, dashboard, nutrição — como mockup explicitamente rotulado, é trabalho legítimo desta fase, com o mesmo padrão de honestidade já usado nos placeholders de imagem (nunca passar por conteúdo real). Isto não é uma discordância pequena: é a peça central do que este documento pediu na secção 25 e que a Fase F2/F3 ainda não construiu.

### R-B — O logótipo: pergunta antiga, agora bloqueante

Já em 2026-09-13 ficou registado, sem resposta, que ninguém neste processo consegue ver o `logo.png` e que, se o emblema for visualmente marcial (bigorna, martelos, chama — como o nome "Black Forge" sugere), "nenhuma mudança da Fase F chega, porque a marca continua a dizer a coisa antiga em cada página."

Isto já era verdade antes desta sessão. **Fica mais urgente agora** por dois motivos concretos que só esta investigação trouxe: (1) o benchmark WHOOP é uma marca minimalista, sem imagética de força bruta, e é o modelo explícito de "produto tecnológico premium"; (2) a introdução de "BFApp" como nome do produto digital pretende ser "mais clean, mais moderno, mais tecnológico" — se o logótipo ao lado dessa palavra for uma bigorna a ser batida com um martelo, os dois elementos vão comunicar coisas opostas na mesma composição visual.

**Recomendação**: antes de desenhar qualquer secção ou lockup com "BFApp", é preciso ver o logótipo real e avaliar se sobrevive ao lado desse nome, ou se precisa de uma versão simplificada/alternativa só para uso junto ao wordmark do produto (sem tocar no logótipo da marca Black Forge em si). Isto não é uma decisão que eu possa tomar sem o ficheiro.

### R-C — "BFApp" é lacuna, não conflito, mas tem de sair da zona cinzenta antes de avançar

Não há decisão antiga a contradizer aqui — é território novo. Mas por ser novo, tem perguntas concretas sem resposta que a próxima fase de proposta não pode adivinhar: aparece em título de página, meta description, ou só dentro de uma secção específica? Traduz-se nas locales en/es ou mantém-se "BFApp" nas três? O `CLAUDE.md` terá de ser atualizado para o registar, porque hoje não prevê nenhuma camada de nome para além de "Black Forge". **Risco concreto a pesar**: introduzir um segundo nome de produto antes de o coach existir pode confundir mais do que esclarecer — alguém que não vê nenhuma app real pode estranhar ver "BFApp" antes de haver algo para abrir ou instalar. Isto não invalida a ideia; só significa que o âmbito de onde "BFApp" aparece deve ser pequeno e controlado na primeira fase (recomendo: só dentro da secção de pré-visualização da R-A, não espalhado pelo site).

### R-D — Riscos legais e de conteúdo que não mudam com esta investigação

A Decisão 6 de 29/08 (DPIA para perfil de saúde contínuo, base legal nova, Política de Privacidade §9 atualizada no mesmo deploy de qualquer chat real) **continua de pé e não é afetada por nada desta investigação** — mockups estáticos com dados de exemplo não enviam dados reais a lado nenhum. O mesmo vale para a fronteira de aconselhamento nutricional (profissão regulada em Portugal): qualquer copy de exemplo sobre nutrição no site tem de evitar prescrição concreta, mesmo em exemplo fictício. Nenhuma reavaliação aqui — a investigação não trouxe nada que mude estes riscos, só confirma que continuam a aplicar-se ao mockup de "Nutrição" pedido na R-A.

### R-E — Transparência sobre o motor de IA

A WHOOP anuncia publicamente "Powered by OpenAI". O `CLAUDE.md` diz que a IA do Black Forge será a API da Anthropic. Não há decisão antiga sobre se isto deve ser dito ao utilizador final — é território novo, não urgente (o coach não existe), mas relevante para a copy de qualquer mockup na R-A.

### R-F — Achados de código sem decisão antiga associada, registados para não se perderem

Nenhum destes bloqueia esta fase, mas nenhum estava documentado antes desta investigação:
- `PLAN_PRICES` morto em `src/features/quiz/lib/constants.ts:82-86`, com valores errados, não usado em lado nenhum — candidato a remoção na próxima limpeza de código.
- Role `suporte` promovível mas sem acesso funcional ao admin (`requireAdminContext()` não o aceita) — defeito funcional, não de segurança.
- 5 imagens órfãs em `public/images/` (decisão D7 já pendente desde a F1, ainda não executada).
- 2 pontos de português hardcoded fora do next-intl (descrições de `ImagemEmFalta` em 3 ficheiros) — mesmo padrão de defeito já registado como recorrente.

### R-G — Discordância explícita, como pedido

O documento que iniciou esta investigação (secção 21) pede para estudar o ChatGPT como referência de UX conversacional. Discordo parcialmente da ênfase: o acesso desta investigação ao ChatGPT foi muito limitado (sem login, sem ver a app real) — a maior parte do que se sabe vem de artigos de terceiros, não de observação direta. E mais importante: o ChatGPT é uma interface de **produtividade**, não de conversa social — os exemplos que a própria visão do produto usa ("como falarias com um personal trainer no WhatsApp") apontam para um padrão de mensagens pessoais, não para um assistente de produtividade. **Recomendação**: para desenhar o mockup de chat da R-A, o WhatsApp é a referência mais honesta com o que o produto já diz querer ser — o ChatGPT continua útil só para os princípios de streaming/estado de carregamento, não para a forma da conversa em si.

---

## S. Respostas às 12 perguntas

**1. O que entendeste que é a Black Forge?**
A marca — a identidade, o nome, o logótipo (bigorna, martelos, chama), o posicionamento de fundo. Não desaparece nem se torna secundária.

**2. O que entendeste que é a BFApp?**
A designação curta do produto digital da Black Forge — mais clean, tecnológica e memorável para falar especificamente da aplicação, não da marca inteira. Não é uma marca independente nem substitui "Black Forge".

**3. Qual é a relação entre Black Forge e BFApp?**
Black Forge é o guarda-chuva; BFApp é o produto que vive dentro dele — o mesmo tipo de relação que "Apple" tem com "iPhone": o nome do produto não compete com o nome da marca, especifica-o.

**4. O que é o website que estamos a construir agora?**
Montra de marketing — informação, storytelling, conversão. Não é a aplicação; já está em boa parte convertido ao sistema visual "modelo WHOOP" desde a Fase F2/F3, e essa parte não precisa de ser refeita.

**5. O que será a aplicação futura?**
Um produto com coach conversacional, treino, nutrição, objetivos e progresso como pilares interligados, atualmente 0% construído (0 tabelas de BD, 0 integração Anthropic, 0 interface de chat).

**6. Qual é o papel central do coach?**
É o centro de interação da futura app — não substitui as outras áreas, interpreta o contexto acumulado e ajuda a decidir a próxima ação, respondendo a "o que devo fazer agora?".

**7. Como funciona a relação entre chat, treino, nutrição e dashboards?**
Chat e dashboard são duas janelas para o mesmo sistema de contexto: o chat decide a próxima ação, o dashboard mostra o estado acumulado. Treino e nutrição são os dados que alimentam ambos.

**8. Qual é o papel do questionário?**
Início da relação, não formulário secundário — já é tratado como funil principal de conversão e primeira personalização; essa decisão está tomada e não deve ser reaberta (17 passos, fundamentada por dados de conversão).

**9. Qual é o novo público-alvo?**
Homens e mulheres, 25-50 anos, sobretudo quem já tentou treinar sozinho e desistiu — já implementado na marca desde 2026-09-12, não é uma mudança nova desta sessão.

**10. Qual é o novo posicionamento?**
"Deixa de decidir o que treinar" — alívio de carga mental, não exigência. Já reescrito em 33 chaves de copy desde a Fase C; esta sessão não muda o posicionamento, confirma-o.

**11. Como vais utilizar a WHOOP como referência?**
Como já está a ser usada desde a F2: molde de experiência (estrutura, hierarquia, regras de cor/tipografia/densidade da **app**, não do site de marketing dela), nunca como clone de marca. Esta investigação estende essa referência à parte que falta — pré-visualização da futura app, que a F2/F3 não cobriram.

**12. O que percebeste que NÃO quero?**
Não queres redesign, implementação, ou qualquer alteração de ficheiro nesta fase; não queres que eu reabra decisões já tomadas com fundamento (contagem de passos do questionário, valor da brasa, remoção de partículas); não queres prova social fabricada; e não queres que eu concorde automaticamente — por isso a secção R inclui discordância explícita onde a tenho.

---

## T. Recomendação final

1. **Não repetir trabalho já feito.** A direção visual "WHOOP como app-molde" já existe, está documentada em detalhe (`docs/2026-09-13-prompt-fase-f2.md` e o relatório da F2) e já foi aplicada a duas páginas com um plano claro para as restantes. Qualquer proposta de redesign desta fase deve partir daí, não do zero — e a investigação aprofundada desta sessão **reforça** essa escolha em vez de a pôr em causa (R-4 da tabela-resumo).
2. **A Decisão 4 de 29/08 divide-se, não se mantém nem se descarta inteira** (R-A): continua proibido reestruturar `/planos` ou inverter a hierarquia de páginas funcionais reais antes do coach existir; mas uma secção nova, aditiva, de pré-visualização da futura app (coach/dashboard/nutrição) — claramente rotulada como conceptual — é trabalho legítimo desta fase e é a peça que mais falta construir.
3. **Ver o logótipo real antes de desenhar qualquer coisa com "BFApp" ao lado dele** (R-B). Esta é a única pergunta desta lista que eu não posso resolver sozinho — é bloqueante, não uma preferência.
4. **Manter os 17 passos do questionário** (R do item 2) — nenhuma referência investigada trouxe dado de conversão que justifique reabrir essa decisão; só a moldura narrativa muda (secção P).
5. **Circunscrever "BFApp" a um âmbito pequeno e controlado na primeira fase** (R-C) — recomendo que apareça só na secção de antevisão da app, não espalhado pelas páginas já convertidas, até o produto real existir.
6. **Registar os achados de código (R-F) para uma futura sessão de limpeza** — não são urgentes, mas ficariam perdidos se não fossem escritos agora.
7. **Depois de aprovada esta direção**: os documentos antigos que ficaram parcialmente desatualizados por esta análise — sobretudo `docs/2026-08-29-decisoes-visao-coach.md` (Decisão 4, a dividir) e `docs/ESTADO-2026-09-13.md` (a pergunta do logótipo, a elevar a bloqueante, e a lista de "decisões tomadas — não reabrir", a anotar com a divisão da R-A) — devem ser atualizados para refletir a nova direção, não deixados a defender uma posição que a investigação já superou. Isto é trabalho da próxima sessão, depois da tua aprovação, não deste documento.

**Nenhum ficheiro de produto foi alterado nesta sessão.** O único artefacto é este documento.

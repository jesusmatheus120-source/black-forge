# Reconciliação de copy — FASE 2: Implementação

**Data:** 2026-08-28
**Modo:** `IMPLEMENTATION` → `REVIEW`
**Branch:** `fix/reconciliacao-copy` · commit `099feec` · **zero push para `main`**
**Origem:** `docs/ANALISE-2026-08-28.md` → `docs/2026-08-28-reconciliacao-fase1-levantamento.md`
**Estado final:** `PARTIAL` — o texto legal está `WRITTEN`, à espera da tua aprovação em `docs/2026-08-28-legal-antes-depois.md`.

---

## 1. Resumo

Todas as superfícies que descrevem o produto passam a contar a mesma história, e nenhuma alegação é feita em tempo presente para funcionalidade que não existe.

O preçário passou a ter **uma fonte de verdade** (`src/lib/pricing.ts`). Antes havia **quatro** listas de preços independentes que se contradiziam — o levantamento da Fase 1 encontrou três, e durante a implementação apareceu a quarta, no teu próprio painel de admin.

As percentagens de poupança são **calculadas** a partir dos preços, nunca escritas à mão, portanto não podem divergir dos números que estão ao lado delas no ecrã.

O texto legal **não foi aplicado**, como pediste. Está em antes/depois em `docs/2026-08-28-legal-antes-depois.md`. O que foi aplicado nas páginas legais é só o *mecanismo* dos campos por preencher, que autorizaste no ponto 2.3 e que apenas remove afirmações falsas.

---

## 2. Decisões aplicadas

### 2.1 Preçário (fonte única)

`src/lib/pricing.ts` — os valores só existem aqui:

| Periodicidade | Total | Equivalente mensal | Poupança (calculada) | Por dia |
|---|---|---|---|---|
| Mensal | 9,99 € | 9,99 € | — | 0,33 € |
| Trimestral | 26,99 € | 9,00 € | **10%** | 0,30 € |
| Anual | 89,99 € | 7,50 € | **25%** | 0,25 € |

Os 10% e os 25% batem exatamente com os que indicaste. Consomem daqui: `/planos`, o paywall do passo 18, e `/admin/definicoes`.

### 2.2 Eliminado como falso

| O quê | Onde estava |
|---|---|
| Escalões Recruta / Elite / Comando | `/planos` (≈35 chaves) |
| Tabela comparativa de escalões (10 linhas) | `/planos` |
| "Treinos em vídeo HD" | `/planos` (2×), tabela comparativa |
| "Plano nutricional personalizado" | `/planos` (2×), tabela comparativa |
| "Comunidade exclusiva" | `/planos` (2×), paywall `b8`, `/como-funciona` `i8` |
| **"Sessão mensal com treinador"** | tabela comparativa `row9` |
| "Suporte prioritário 24/7" | `/planos` `comando.f4`, tabela `row7` |
| **"-50% Lançamento" + preço riscado** (39,99 €→19,99 €; 59,99 €→29,99 €) | `/planos` — DL 109-G/2021 |
| "Poupa 30%" no toggle anual | `/planos` — a poupança real nunca foi 30% |
| **"A maioria dos nossos atletas escolhe o plano Elite"** | `/planos` `anchor.title1` — prova social fabricada |
| Badges "Mais Escolhido" / "Mais Popular" / "🏆 MAIS ESCOLHIDO" | `/planos`, paywall — zero clientes |
| Chave órfã `wheel.usarDesconto` | 0 usos em `src/` |

### 2.3 Reescrito para futuro/condicional

Coach de IA, registo alimentar e dashboard de evolução aparecem agora numa **lista visualmente separada**, com ícone e cor distintos, que nunca usa o símbolo de "incluído":

> **Em desenvolvimento** — Estas três funcionalidades ainda não existem. São condição de lançamento — o Black Forge só abre ao público quando estiverem prontas, e ficam incluídas no mesmo preço.

Também passaram a futuro: pagamentos, cancelamento, Stripe, progressão automática a partir de sessões concluídas, e o "acompanhamento" do plano.

**CTA removido:** o botão "Falar com o IA Coach" apontava para `/questionario`. Passou a "Começar o questionário", que é o que realmente faz.

### 2.4 Corrigido por ser impreciso (ponto 1 das tuas respostas)

O plano é construído por um **motor de regras**, não por IA. As duas coisas são distintas e a copy passa a distingui-las:

> Um motor de regras cruza as tuas respostas — o teu nível, os teus objetivos, o teu tempo disponível, o teu espaço de treino — e constrói o plano a partir daí.

Afetou `faqPage.m1a`, `m5a`, `p3a`, `b2`, `r2a`, `r4a` e o mito `myth4`, que era "IA não percebe nada de treino real" e passou a "Um plano gerado por software não pode ser sério".

`hero.descBase`: "criados por especialistas" → "construídos a partir das tuas respostas".

### 2.5 Teaser (ponto 3 das tuas respostas)

`faqPage.pay3a` e `s1a` deixaram de prometer a primeira semana de treino:

> No fim do questionário mostramos um resumo do plano que foi construído para ti — quantos dias de treino tem, quantos exercícios e quantos minutos por sessão. O conteúdo completo (exercícios, séries e repetições) fica disponível na tua conta, que é gratuita.

---

## 3. Antes/depois em PT (amostra das alterações com mais peso)

### `/planos` — âncora psicológica

| | |
|---|---|
| **Antes** | A maioria dos nossos atletas escolhe o plano Elite. |
| **Depois** | Um só plano, porque um método que funciona não se vende aos bocados. |

### FAQ — pagamentos

| | |
|---|---|
| **Antes** | Sim. O processamento de pagamentos é feito pelo Stripe — o mesmo sistema usado pela maioria das plataformas digitais sérias. A Black Forge nunca vê nem armazena os dados do teu cartão. |
| **Depois** | Ainda não existe nenhum processador de pagamentos ativo na plataforma, e nenhum dado de cartão é hoje recolhido ou armazenado. O plano é integrar o Stripe, que trata do processamento sem que a Black Forge veja os dados do teu cartão. Esta resposta será atualizada quando estiver ligado. |

### FAQ — cancelamento

| | |
|---|---|
| **Antes** | Sim. Sem penalizações, sem períodos mínimos, sem chamadas de retenção. Cancelas pelo painel, o acesso mantém-se até ao fim do período pago e não é renovado. |
| **Depois** | Os pagamentos ainda não estão ligados, por isso ainda não há nada para cancelar. Quando abrirem, não haverá penalizações, períodos mínimos nem chamadas de retenção — e explicaremos o processo exato antes de qualquer cobrança. |

### FAQ — IA Coach

| | |
|---|---|
| **Antes** | É um assistente disponível 24/7 que conhece o teu plano, os teus objetivos e o teu histórico de treino. |
| **Depois** | Ainda não existe — está em desenvolvimento e é uma das condições para o lançamento. Vai ser um assistente com contexto do teu plano, dos teus objetivos e do teu histórico, a quem poderás perguntar como executar um exercício, o que fazer quando uma sessão foi demasiado pesada, ou como ajustar o plano se a tua semana mudou. |

### FAQ — o plano evolui

| | |
|---|---|
| **Antes** | Sim. A progressão é automática. Quando marcas uma sessão como concluída, o plano avança gradualmente. (…) É um sistema vivo. |
| **Depois** | Hoje podes refazer o questionário a qualquer momento e gerar uma versão nova do plano, adaptada às tuas respostas atuais. A progressão automática a partir das sessões que marcas como concluídas ainda não existe — é uma das funcionalidades em desenvolvimento. |

### FAQ — o que é o Black Forge

| | |
|---|---|
| **Antes** | (…) É um plano construído com base nas tuas respostas (…). **A IA gera o plano.** Tu executas. |
| **Depois** | (…) **Um motor de regras** cruza as tuas respostas — o teu nível, os teus objetivos, o teu tempo disponível, o teu espaço de treino — e constrói o plano a partir daí. Tu executas. |

### Paywall — CTA e disclaimer

| | |
|---|---|
| **Antes** | Botão: DESBLOQUEAR O MEU PLANO · Rodapé: "Pagamento seguro · Cancelas quando quiseres" |
| **Depois** | Botão: PAGAMENTOS EM BREVE · Rodapé: "Ainda não é possível pagar — o plano fica guardado na tua conta." |

> **Decisão que tomei e que podes querer reverter:** o botão continuava a dizer "Desbloquear o meu plano" e só mostrava um toast. Como nenhum CTA pode apontar para funcionalidade inexistente, mudei o rótulo para o que o botão faz. Quando o Stripe existir, volta a ser "Desbloquear o meu plano" — é uma chave de tradução, não código.

### Emails

| | |
|---|---|
| **Antes** | `wheelResult`: "…ganhaste {percent}% de desconto em qualquer plano do Black Forge." CTA: "Usar o meu desconto" → `/planos?promo=CODE` |
| **Depois** | Acrescentado o mesmo aviso que os emails do funil já tinham: "Os pagamentos ainda não estão ligados nesta fase — quando estiverem, é este o código que usas." CTA passou a "Ver os planos". |

---

## 4. Alterações a texto legal — **NÃO APLICADAS**

Estão todas em **`docs/2026-08-28-legal-antes-depois.md`**, com antes/depois completo. Resumo do que lá está à espera:

| Secção | Problema |
|---|---|
| Privacidade §4 | Diz que as respostas ficam "apenas no teu navegador" — chegam ao servidor desde `0005` |
| Privacidade §11 | Diz que os dados de saúde "não chegam aos nossos servidores" |
| Privacidade, tabela | Base legal "consentimento implícito" — não existe no RGPD, inválida para Art. 9 |
| Privacidade §2 | "nada além disto é recolhido" — omite 7 conjuntos de dados |
| Cookies | Diz-se "lista completa e real" e omite `bf_quiz_sid` |
| Data | "18 de julho de 2026", anterior às migrações que a tornaram falsa |

### O que **foi** aplicado nas páginas legais (mecanismo, ponto 2.3)

Os 11 campos de `business.ts` passaram a string vazia e deixaram de ser impressos no ecrã como `[A PREENCHER — ...]`. Em vez disso:

1. Parágrafos que dependam de um campo em falta não são renderizados.
2. Secções que ficariam só com o título são escondidas, **também do índice**.
3. Células de tabela mostram `—`.
4. As três páginas mostram um aviso no topo a explicar a omissão.

**Efeito medido:** Termos 15/19 secções visíveis · Privacidade 11/16 · Cookies 6/7.

---

## 5. Confirmação de coerência (ponto 2.5)

Verificações por grep e por leitura programática das mensagens:

| Verificação | Esperado | Resultado |
|---|---|---|
| Escalões Recruta/Elite/Comando na copy | 0 | **0** (restam só em `src/features/admin/` — ver secção 7) |
| Vídeo HD / nutrição / comunidade / 24/7 / sessão com treinador | 0 | **0** |
| `-50%`, preço riscado, `monthlyOld`/`annualOld` | 0 | **0** (3 ocorrências são `translate(-50%, -50%)` em CSS) |
| Prova social fabricada | 0 | **0** (1 ocorrência é um comentário de código a explicar a remoção) |
| Preços hardcoded fora de `src/lib/pricing.ts` | 0 | **0** |
| Periodicidades iguais em `/planos` e no paywall | sim | **sim** — `monthly, quarterly, yearly` nos dois |
| Todas as superfícies dizem que não há processador de pagamentos | 6/6 | **6/6** — FAQ `pay2a`/`pay4a`, `/planos` `faq.a1`, disclaimer e CTA do paywall, Termos §10 |
| "Um produto, tudo incluído" consistente | 4/4 | **4/4** — `/planos` produto, `/planos` `faq.a5`, FAQ `pay1a`, subtítulo do paywall |
| Termos §9 ("mensal, trimestral ou anual") bate com o preçário | sim | **sim** — antes o FAQ dizia "dois planos" |

---

## 6. Ficheiros alterados

### Novos
| Ficheiro | Porquê |
|---|---|
| `src/lib/pricing.ts` | Fonte de verdade única do preçário; poupanças calculadas |
| `src/features/legal/components/LegalIncompleteNotice.tsx` | Aviso no topo das páginas legais |
| `docs/2026-08-28-legal-antes-depois.md` | Texto legal para aprovação |
| `docs/2026-08-28-reconciliacao-fase1-levantamento.md` | Levantamento da Fase 1 |
| `docs/ANALISE-2026-08-28.md`, `docs/ANALISE-2026-07-31.md` | Auditorias que estavam por commitar |

### Alterados
| Ficheiro | Porquê |
|---|---|
| `messages/{pt,en,es}.json` | Toda a reconciliação de copy |
| `src/features/landing/components/PlanosPage.tsx` | 3 escalões → 3 periodicidades; tabela comparativa → incluído/em desenvolvimento; toggle removido |
| `src/features/quiz/components/steps/Step18Paywall.tsx` | Lê de `@/lib/pricing`; badges de popularidade removidos; benefícios → incluído + em desenvolvimento |
| `src/features/admin/components/sections/SettingsSection.tsx` | **Quarto preçário**, com escalões antigos e "geridos via Stripe" |
| `src/features/legal/lib/business.ts` | Campos vazios em vez de `[A PREENCHER]`; funções de resolução |
| `src/features/legal/components/{Terms,Privacy,Cookies}Content.tsx` | Usam as funções novas + aviso |
| `src/lib/email/templates/wheelResult.ts` | Renderiza o aviso de pagamentos |
| `BF-EOS.md` | Fase 3 — regra permanente |

**Nota de handover para o teu colega:** `PlanosPage.tsx` perdeu `PLANS`, `COMPARISON_ROWS`, `BillingToggle`, `PricingCard` e `RankInsignia`; ganhou `PeriodCard`. `Step18Paywall.tsx` deixou de importar `PLAN_PRICES` de `quiz/lib/constants`.

---

## 7. O que **não** fiz, e porquê

| Item | Motivo |
|---|---|
| **`subscriptions.plan` = `recruta`/`elite`/`comando`** | O tipo, as queries e o dashboard do admin ainda usam os escalões. É uma **coluna da base de dados** — mudar exige migração, que não posso aplicar, e está fora do âmbito ("não alterar código de funcionalidades"). Hoje é inofensivo (zero subscrições, sem Stripe), mas tem de ser resolvido antes do Stripe. **Precisa de decisão tua + migração.** |
| 4 cartões "Método" com `href="#"` na landing | É estrutura/UX, não uma alegação falsa. Não havia âncora óbvia para onde ligar e não quis inventar navegação. |
| `PLAN_PRICES` antigo em `quiz/lib/constants.ts` | Deixei-o: `PLAN_OPTIONS` e outros exports do mesmo ficheiro continuam em uso. O `PLAN_PRICES` já não é importado por ninguém — podes removê-lo num commit de limpeza. |
| Os 13 erros de lint pré-existentes | Delta 0, como manda o BF-EOS. Não cresceram nem os reivindico. |
| Texto legal | À tua espera. |

---

## 8. Gates

| Gate | Resultado |
|---|---|
| `npm run build` | **PASS** — compilado, 84 páginas estáticas |
| `npx tsc --noEmit` | **PASS** — 0 erros |
| `npm run lint` | 13 erros — **delta 0**, os mesmos documentados desde 24/07 |
| Paridade de traduções | **1133 chaves em pt / en / es, zero divergências** (era 1162; a diferença são as chaves dos escalões e da tabela comparativa que foram removidas) |
| Segredos no commit | Nenhum ficheiro `.env`/chave incluído (verificado antes do commit) |

---

## 9. O que preciso de ti

1. **Aprovar o texto legal** em `docs/2026-08-28-legal-antes-depois.md` (secções A a F).
2. **Os 11 valores de `business.ts`** — lista com formatos no mesmo ficheiro, secção "O que preciso de ti". Recomendo `minimumAge = 18`, para os Termos concordarem com o questionário, que só aceita 18+.
3. **Decidir o que fazer a `subscriptions.plan`** antes do Stripe (secção 7).
4. Confirmar se queres o CTA do paywall como "PAGAMENTOS EM BREVE" ou se preferes outra formulação.

---

## 10. Estado

| Entrega | Estado |
|---|---|
| Preçário reconciliado, fonte única | `APPLIED` (commit `099feec`) |
| Copy de produto reconciliada (pt/en/es) | `APPLIED` |
| Mecanismo dos campos legais por preencher | `APPLIED` |
| Regra permanente no `BF-EOS.md` | `APPLIED` |
| Texto das políticas (Privacidade, Cookies, data) | `WRITTEN` — `BLOCKED(on dono — aprovar antes/depois)` |
| Identificação legal da entidade | `BLOCKED(on dono — fornecer os 11 valores)` |
| Verificação visual no browser | `NOT VERIFIED` — sem browser neste ambiente. `/planos` e o passo 18 mudaram de estrutura e merecem uma passagem visual tua em mobile e desktop. |

**Estado final: `PARTIAL`.**

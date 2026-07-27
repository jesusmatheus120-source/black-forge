# Funil de email — Fase 1: Auditoria

**Data:** 2026-07-27
**Branch:** `feat/email-funnel` (criada a partir de `integracao/consolidado-2026-07-26`)
**Estado deste documento:** auditoria concluída, nenhum código alterado. Revisão de 2026-07-27 é só de documentação — nenhuma conclusão técnica mudou.

---

## Resumo Executivo

**Estado geral:** a infraestrutura de email (envio, layout, unsubscribe, templates) está bem construída e é reutilizável. Mas o funil de nutrição pedido não pode assentar nela como está — os dois componentes que fariam a ponte entre "quiz completo" e "email enviado" estão, respetivamente, **partido** e **desligado do resto do sistema**.

**Reutilizável sem alterações:**
- `sendEmail()` (Resend), `layout.ts` (HTML de marca), token HMAC de unsubscribe, três templates existentes como referência de padrão.

**Bloqueadores principais:**
- 🟥 `email_log.user_id` é `NOT NULL` → não regista envios para leads sem conta.
- 🟥 Cron `abandoned-funnel` consulta uma coluna (`quiz_responses.completed_at`) que **não existe** → nunca enviou um email de desconto.
- 🟥 O consentimento de marketing dado no quiz (passo 15) é **órfão** — sem timestamp/versão, nunca lido por nenhum código.
- 🟥 O código de desconto atual é uma constante partilhada (`"FORGE10"`), não único por utilizador.
- 🟥 O quiz não tem passo de criação de conta → a maioria dos leads nunca terá linha em `profiles`, o alvo que os crons atuais usam.

**Decisões pendentes (bloqueiam o arranque da Fase 2):** ver [Decisões que preciso que confirmes](#decisões-que-preciso-que-confirmes-antes-da-fase-23).

---

## Índice

1. [`email_log`](#1-email_log--esquema-e-uso-atual)
2. [Crons existentes](#2-crons-existentes)
3. [Código de envio de email](#3-código-de-envio-de-email-já-escrito)
4. [`UNSUBSCRIBE_SECRET` e cancelamento](#4-unsubscribe_secret-e-cancelamento)
5. [Consentimento de marketing](#5-onde-o-consentimento-de-marketing-é-registado)
6. [`0003_abandoned_funnel`](#6-o-que-0003_abandoned_funnel-criou)
7. [Captura de email no passo 15](#7-captura-de-email-no-passo-15)
8. [Tabela-resumo de achados, com gravidade](#tabela-resumo-de-achados)
9. [Riscos para a Fase 2](#riscos-para-a-fase-2)
10. [Estimativa de complexidade por componente](#estimativa-de-complexidade-por-componente)
11. [Decisões pendentes](#decisões-que-preciso-que-confirmes-antes-da-fase-23)
12. [Resumo final](#resumo-final)

---

## Legenda de gravidade

| Símbolo | Nível | Significa |
|---|---|---|
| 🟥 | Crítico | Bloqueia diretamente o objetivo do funil — sem resolver, a Fase 3 não arranca |
| 🟧 | Alto | Viola uma regra obrigatória do objetivo, ou compromete um fluxo adjacente |
| 🟨 | Médio | Lacuna real, mas contorna-se ou adia-se sem travar o essencial |
| 🟩 | Baixo | Nota, ou funciona mas vale a pena melhorar |

---

## 1. `email_log` — esquema e uso atual

Criada em `0002_weekly_email.sql`, confirmada em falta e recriada por `0007_reconciliation.sql` (nunca tinha sido corrida):

```sql
create table public.email_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  email_type text not null,
  cycle_key text not null,
  sent_at timestamptz not null default now(),
  unique (user_id, email_type, cycle_key)
);
```

**Factos:**
- `user_id` é `NOT NULL`, aponta para `profiles`.
- Não guarda resultado do envio (sucesso/falha/motivo) — só a intenção/reserva.
- RLS ativo sem policies (só o service role/cron lê e escreve).
- Usada hoje só como reserva idempotente (`unique(user_id, email_type, cycle_key)`) antes de mandar o email.

**Conclusão:** 🟥 **Crítico.** Um lead que completou o quiz mas nunca criou conta não tem linha em `profiles` — `email_log` não consegue registar nada para ele com o esquema atual. Bloqueia diretamente o email imediato e os lembretes de +1h/+24h/+48h/+72h/+7d, que por definição têm de disparar antes de (ou sem nunca) haver conta.
*Impacto:* nenhum envio do funil novo pode ser registado/deduplicado. *Consequência se não resolvido:* impossível garantir idempotência (regra obrigatória do objetivo). *Porque bloqueia:* é a tabela de registo e dedup exigida pelo próprio objetivo ("registar cada envio em `email_log`").

## 2. Crons existentes

Ambos autenticados da mesma forma: header `Authorization: Bearer ${CRON_SECRET}`, comparação direta, `401` se falhar. Agendados em `vercel.json`:

```json
{ "path": "/api/cron/weekly-email",     "schedule": "0 8 * * 1" },
{ "path": "/api/cron/abandoned-funnel", "schedule": "0 */6 * * *" }
```

### `weekly-email`
`src/app/api/cron/weekly-email/route.ts`: busca `profiles` com `marketing_consent = true`, manda uma dica semanal, reserva em `email_log` com `cycle_key` = semana ISO (ex. `2026-W27`) antes de enviar.

**Conclusão:** 🟩 Baixo. Funcional — só depende de colunas que existem de facto (`marketing_consent`, `locale`). Nenhuma ação necessária.

### `abandoned-funnel`
`src/app/api/cron/abandoned-funnel/route.ts`: busca `profiles` elegíveis, depois filtra por `quiz_responses.completed = true` e **`quiz_responses.completed_at <= cutoff`**.

**Facto:** `quiz_responses.completed_at` **não existe** no esquema real. `0007_reconciliation.sql` (linhas 16-23) documenta explicitamente que a tabela já existia em produção com esquema diferente do assumido por `0005`, e que `started_at`/`completed_at` "nunca existiram" e não foram criadas por nenhuma migração posterior (confirmado por grep em todas as migrações — só aparecem nesse comentário).

**Conclusão:** 🟥 **Crítico.** Este cron falha sempre nessa query (`column "completed_at" does not exist`) e nunca chegou a mandar nenhum email de desconto.
*Impacto:* funcionalidade de desconto por abandono nunca funcionou em produção. *Consequência:* qualquer suposição de "já existe um funil de abandono" é falsa na prática. *Porque bloqueia:* é o precursor direto do funil pedido — se for reaproveitado sem correção, herda o mesmo erro.
Estado real: `WRITTEN`, agendado (`APPLIED` ao Vercel), mas quebrado — nunca `VERIFIED` a funcionar.

## 3. Código de envio de email já escrito

| Ficheiro | O que faz | Estado |
|---|---|---|
| `src/lib/email/client.ts` | Wrapper único sobre o Resend (`sendEmail()`) | 🟧 Sem `RESEND_API_KEY`, **lança exceção** — não existe hoje um modo `not_sent (no provider)` |
| `src/lib/email/layout.ts` | Layout HTML partilhado (tabelas, cores da marca, `renderButton`, `renderMarketingFooter`, `escapeHtml`) | 🟩 Reutilizável tal como está |
| `src/lib/email/unsubscribeToken.ts` | Token HMAC de unsubscribe | 🟩 Sólido (ver secção 4) |
| `templates/weekly.ts`, `discountOffer.ts`, `wheelResult.ts` | Assunto/HTML/texto via `next-intl` (`getTranslations`), chamam `buildUnsubscribeUrl` | 🟩 Padrão limpo, replicável nos 6 emails novos — mas todos assumem `userId` de `profiles` |

**Conclusão sobre `client.ts`:** 🟧 **Alto.** O objetivo exige explicitamente que, sem `RESEND_API_KEY`, o sistema registe em `email_log` com estado `not_sent (no provider)` em vez de falhar em silêncio. Hoje faz o oposto (lança exceção). *Impacto:* sem chave de API, qualquer cron do funil rebentaria a meio do batch. *Porque bloqueia:* é um requisito explícito da Fase 3, não uma preferência.

## 4. `UNSUBSCRIBE_SECRET` e cancelamento

Token = `base64url(userId)` + `.` + `HMAC-SHA256(payload, UNSUBSCRIBE_SECRET)`, verificado com `timingSafeEqual`. Bem construído.

`src/app/[locale]/unsubscribe/page.tsx`: decompõe o token → `userId`; se válido, `update profiles set marketing_consent=false, marketing_consent_at=now() where id=userId`. Sem login, cliente admin (correto).

**Conclusões:**
- 🟧 **Alto.** O token só embrulha um `user_id` de `profiles`. Não há mecanismo de unsubscribe para um lead anónimo (só `quiz_responses`, sem conta). *Porque bloqueia:* todo email do funil novo tem de ter link de cancelamento funcional (regra obrigatória) — e a maioria dos destinatários não terá conta.
- 🟨 **Médio.** Não regista o próprio ato de cancelamento (quando/como) — só sobrescreve `marketing_consent_at`, que passa a significar "última mudança" e perde o "quando aceitou" original. *Impacto:* prova de consentimento/cancelamento mais fraca do que devia para efeitos de auditoria RGPD.

## 5. Onde o consentimento de marketing é registado

Dois locais **desligados um do outro**:

1. **Registo de conta** (`src/features/auth/lib/actions.ts`): checkbox "marketing" → `user_metadata.marketing_consent` → persistido em `profiles.marketing_consent` + `profiles.marketing_consent_at` após verificação OTP. Tem timestamp, não tem versão.
2. **Passo 15 do quiz** (`Step15Email.tsx`): checkbox `rgpd`, copy real de marketing ("Aceito receber o meu plano personalizado e comunicações da Black Forge. Podes cancelar a qualquer momento."). Guardado como `answers.rgpd: boolean` dentro do jsonb `quiz_responses.answers` — **sem timestamp nem versão** (ao contrário de `special_consent`, que tem `special_consent_at/version/locale/origin` dedicados).

**Conclusão:** 🟥 **Crítico.** Este `rgpd` do quiz **nunca é lido em lado nenhum do código** (confirmado por grep — só é escrito, nunca consultado) e nunca alimenta `profiles.marketing_consent`. O consentimento que o objetivo do funil descreve como "passo 15, já existe" tecnicamente existe no ecrã, mas está **órfão**. *Impacto:* não há gate de consentimento utilizável hoje para o funil novo. *Consequência:* sem timestamp/versão, não serve como prova de consentimento RGPD mesmo que passe a ser lido. *Porque bloqueia:* a regra "só envia a quem deu consentimento explícito" é não-negociável — precisa de um registo com data e versão para ser defensável.

Consentimento de **dados sensíveis** (`specialConsent`) está claramente separado, com metadados completos — não há risco de confusão entre os dois no código, só o facto de o consentimento de marketing do quiz não ter o mesmo cuidado.

## 6. O que `0003_abandoned_funnel` criou

```sql
alter table public.profiles
  add column if not exists has_active_subscription boolean not null default false,
  add column if not exists discount_offer_sent_at timestamptz;
```

`has_active_subscription` é um placeholder explícito (sempre `false` até o Stripe existir). `discount_offer_sent_at` funciona como reserva atómica de envio único — mecanismo correto, mas preso a `profiles`.

**Código de desconto:** `ABANDONED_FUNNEL_PROMO_CODE = "FORGE10"` — constante fixa, partilhada por todos os utilizadores, marcada `[CONFIRMAR quando Stripe existir]`.

**Conclusões:**
- 🟥 **Crítico.** Um código partilhado contradiz diretamente a regra do objetivo ("código gerado tem de ser real, único por utilizador, com data de validade gravada"). A roleta (`wheel_spins`) já tem o padrão certo para copiar: `generateWheelCode()` gera um código único por spin com `randomBytes`, gravado por utilizador.
- 🟨 **Médio.** Não existe hoje nenhuma verificação cruzada entre `wheel_spins` e a oferta do funil — um utilizador pode teoricamente acumular os dois códigos. *Impacto:* desconto duplicado, sem controlo. *Porque não é crítico:* é uma regra de negócio isolada, fácil de adicionar como condição de elegibilidade.

## 7. Captura de email no passo 15

`Step15Email.tsx`: campos `email` e `rgpd` no `useQuizStore` (Zustand, persistido em localStorage). Ao submeter → `saveQuizProgress()` → `POST /api/quiz/save`.

`src/app/api/quiz/save/route.ts`: identifica a sessão por `user_id` (se autenticado) ou por cookie HttpOnly `bf_quiz_sid` (se anónimo). `email` e `rgpd` não têm coluna própria — caem dentro do jsonb `quiz_responses.answers`.

`completed` fica `true` assim que `currentStep > 15` — ou seja, "quiz completo" (para efeitos de dados) acontece já ao avançar do passo 15 para o 16, **antes** dos ecrãs de análise falsa (16), resultado falso (17) e paywall (18).

**Conclusão:** 🟥 **Crítico — o achado estrutural mais importante para a Fase 2/3.** O questionário de 18 passos **não tem nenhum passo de criação de conta**. Termina no paywall (passo 18), que hoje só mostra um toast "em breve" — não há Stripe, não há redirect para `/registar`. A criação de conta é um fluxo **separado e opcional** (`/login`, `/registar`), ligado ao quiz só depois via `associateQuizSession()` (chamada no login/registo/OTP), que liga a sessão anónima (`bf_quiz_sid`) a um `user_id` **se e quando** a pessoa decidir criar conta.

*Impacto:* a esmagadora maioria dos leads que "completam o quiz" nunca terá linha em `profiles`. *Consequência:* o cron `abandoned-funnel` atual, ao depender de `profiles.marketing_consent`, está a filtrar para um universo quase vazio — mesmo que não estivesse partido pelo `completed_at`. *Porque bloqueia:* **o funil pedido no objetivo (imediato, +1h, +24h, +48h, +72h, +7d) tem de ser construído sobre `quiz_responses` (session-based, anónimo), não sobre `profiles`.** Esta é a decisão de arquitetura que condiciona tudo o resto.

---

## Tabela-resumo de achados

| # | Achado | Gravidade | Bloqueia a Fase 3? |
|---|---|---|---|
| 1 | `email_log.user_id` NOT NULL exclui leads sem conta | 🟥 Crítico | Sim |
| 2 | Cron `abandoned-funnel` quebrado (`completed_at` inexistente) | 🟥 Crítico | Sim, se reaproveitado sem correção |
| 3 | Consentimento de marketing do quiz órfão (sem timestamp/versão) | 🟥 Crítico | Sim |
| 4 | Código de desconto partilhado, não único | 🟥 Crítico | Sim |
| 5 | Quiz não tem passo de criação de conta → alvo tem de ser `quiz_responses` | 🟥 Crítico | Sim (decisão de arquitetura) |
| 6 | `sendEmail()` lança exceção sem `RESEND_API_KEY` | 🟧 Alto | Sim (requisito explícito da Fase 3) |
| 7 | Unsubscribe só serve `profiles.id`, sem caminho para anónimos | 🟧 Alto | Sim |
| 8 | Unsubscribe não regista o próprio ato de cancelamento | 🟨 Médio | Não — contorna-se |
| 9 | Sem verificação de colisão roleta ↔ desconto do funil | 🟨 Médio | Não — regra fácil de adicionar |
| 10 | `weekly-email` funcional | 🟩 Baixo | — |

---

## Riscos para a Fase 2

| Risco | Nível | Motivo |
|---|---|---|
| Migração do `email_log` (suportar leads sem conta) | 🔴 Alto | É uma mudança de esquema numa tabela já em uso por `weekly-email`, que funciona hoje — tem de ser aditiva e não pode quebrar o cron existente. |
| Suporte a leads anónimos (`quiz_responses` como fonte de verdade) | 🔴 Alto | Não é só uma tabela nova — é uma mudança de arquitetura (o "dono" do lead deixa de ser sempre `profiles`). Toca RLS, unsubscribe, admin e os dois crons existentes. |
| Sincronização `quiz_responses` → `profiles` (conta criada a meio do funil) | 🟡 Médio | `associateQuizSession()` já liga sessão a conta — falta decidir o que acontece ao estado do funil nesse instante (para, transfere, ou ignora). Lógica nova, mas sobre um mecanismo que já existe e é idempotente. |
| Unsubscribe (generalizar para leads sem conta) | 🟡 Médio | Extensão do token HMAC existente (mudar o payload), não substituição do mecanismo — risco controlado, mas toca um fluxo sensível (cancelamento tem de ser imediato e permanente). |
| Desconto (código único, expiração real, anti-colisão) | 🟢 Baixo | Lógica isolada, com precedente direto (`generateWheelCode()`) para copiar. Não depende de nenhum outro componente do funil para ser implementada corretamente. |

---

## Estimativa de complexidade por componente

| Componente | Complexidade | Justificação |
|---|---|---|
| **Infraestrutura** (extensão de `email_log`, estado por lead) | 🔴 Alta | É o coração da mudança de arquitetura — decidir e implementar como um lead sem conta é identificado, logado e migrado para conta de forma consistente em todas as tabelas. |
| **Cron** (novas janelas temporais: +1h/+24h/+48h/+72h/+7d) | 🟡 Média | O padrão (`CRON_SECRET`, reserva idempotente antes de enviar) já existe em dois crons — é replicar e parametrizar por janela, não desenhar de raiz. |
| **Templates** (6 emails × 3 idiomas) | 🟢 Baixa | `layout.ts` e o padrão `next-intl` dos 3 templates existentes já resolvem HTML, texto simples e unsubscribe — é conteúdo novo sobre estrutura pronta. |
| **Admin** (`/admin/emails`) | 🟡 Média | Reaproveita os padrões de `/admin/planos`, mas precisa de uma query nova que cruze estado do funil, `email_log` e (quando existir) conta associada. |
| **Migração 0011** | 🟡 Média | Várias tabelas/colunas novas (estado do funil, consentimento com timestamp/versão, código de desconto), mas sem lógica de negócio complexa — é estrutural, e há precedentes claros (0001, 0003, 0009) a seguir. |
| **Provider** (modo `not_sent (no provider)` em `client.ts`) | 🟢 Baixa | Mudança pontual e isolada dentro de um único ficheiro já pequeno. |
| **Desconto** (código único, expiração, anti-colisão) | 🟡 Média | Lógica nova, mas isolada e com precedente direto na roleta — a parte que sobe a complexidade é a expiração real (regra obrigatória: "se o email diz que expira, tem de expirar"). |

---

## Decisões que preciso que confirmes antes da Fase 2/3

1. **Alvo do funil:** construo sobre `quiz_responses` (funciona para anónimos e para quem depois cria conta), tratando o `user_id` como opcional em todo o lado novo (incluindo um `email_log` estendido)? É a única forma de cumprir "quiz completo → email imediato" sem depender de conta.
2. **Consentimento de marketing do quiz:** adiciono `rgpd_consent_at`/`rgpd_consent_version` a `quiz_responses` (mesmo padrão do `special_consent`) e uso isso como gate real do funil novo, deixando o checkbox de estar "órfão"?
3. **`abandoned-funnel` atual:** decido corrigir o cron existente (tirar a referência a `completed_at`) dentro deste trabalho, já que está partido e é adjacente, ou deixo-o intocado e reporto só como achado (fora do âmbito, à espera de decisão tua)?
4. **Desconto:** confirmas que o código deve ser único por utilizador/lead (gerado como o da roleta) e que o funil de desconto fica **preparado mas inerte** até o Stripe existir (sem link funcional de resgate), com o email a ser honesto sobre isso?

Não alterei nada no código ainda. Fico à espera da tua confirmação antes de avançar para a Fase 2.

---

## Resumo final

| Pergunta | Resposta |
|---|---|
| **O que existe?** | Infraestrutura de email madura: envio (Resend), layout de marca, unsubscribe com token HMAC, 3 templates funcionais, 2 crons agendados, dois pontos de captura de consentimento de marketing. |
| **O que funciona?** | O cron `weekly-email`, o envio via `sendEmail()` (com chave configurada), o layout/templates existentes, o token de unsubscribe para contas registadas. |
| **O que está quebrado?** | O cron `abandoned-funnel` (coluna inexistente, nunca enviou nada), o gate de consentimento do quiz (nunca lido), o código de desconto (partilhado em vez de único). |
| **O que bloqueia a implementação?** | O quiz não cria conta — o alvo do funil não pode ser `profiles`. `email_log` não aceita leads sem conta. O unsubscribe não cobre leads sem conta. Faltam 4 decisões de arquitetura/negócio (acima) antes de escrever uma migração. |
| **O que será construído na Fase 2?** | Ainda nada — a Fase 2 é a confirmação das regras obrigatórias (RGPD, conteúdo, desconto) à luz destes achados, antes de qualquer implementação (Fase 3). |

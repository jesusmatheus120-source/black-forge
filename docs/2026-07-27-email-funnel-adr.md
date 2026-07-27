# ADR — Funil de email (nutrição e recuperação de checkout)

**Data:** 2026-07-27 (revisto após crítica de arquitetura) · **Branch:** `feat/email-funnel` · **Migração alvo:** `0011`
**Estado:** ✅ **APPROVED FOR IMPLEMENTATION**

---

## Revisão crítica — o que mudou desde a v1

A primeira versão deste ADR (aprovada em princípio) tinha 7 problemas reais, encontrados numa revisão ponto a ponto. Todos foram corrigidos abaixo, no desenho, antes de escrever código. Nenhuma decisão de produto já tomada foi alterada — só a arquitetura.

| # | Problema encontrado | Correção aplicada |
|---|---|---|
| 1 | `funnel_state` estava a ser tratado como o que decide qual email enviar a seguir — mas se o passo de desconto for saltado (colisão com a roleta), o lead nunca passaria por `discount_offered` e ficaria preso. | `funnel_state` passa a ser só um **rótulo de leitura** (para admin/filtros); a decisão real de "que email falta enviar" vem sempre de `funnel_started_at` (tempo decorrido) + `email_log` (o que já foi enviado). Estado nunca bloqueia envio. |
| 2 | Duas execuções do cron em cima uma da outra podiam reivindicar o mesmo lead ou mandar o mesmo email duas vezes (janela de corrida entre "verificar se já foi enviado" e "enviar"). | Reivindicação de lead nova: `UPDATE ... WHERE funnel_started_at IS NULL RETURNING id` (mesmo idioma já usado em `abandoned-funnel` para `discount_offer_sent_at`). Envio de qualquer email: **reservar primeiro** com `insert` em `email_log` (índice único apanha o duplicado com `23505`), só depois chamar `sendEmail()`. Nunca "verificar depois agir". |
| 3 | Um utilizador que faz o quiz anonimamente duas vezes (dois `session_id`, mesmo email) criava duas linhas em `quiz_responses` — cada uma entraria no funil sozinha e duplicava todos os emails para a mesma caixa de correio real. | Email normalizado (minúsculas, sem espaços) ao gravar em `/api/quiz/save`. Índice único parcial `quiz_responses(lower(email)) where funnel_started_at is not null` — a segunda linha nunca consegue ser reivindicada (falha com `23505`, tratado como "já a ser nutrido noutra linha, ignorar"). |
| 4 | `recipient_email` com `default ''` faria o `weekly-email` (que já insere em `email_log`) gravar strings vazias nesta coluna nova, em vez do email real. | Coluna passa a **nullable**, sem valor por defeito falso. Aproveita-se a mesma migração para o `weekly-email` também gravar `recipient_email` — consistência em toda a tabela, não só no funil novo. |
| 5 | `email_log` não tem **nenhuma** policy de leitura (RLS ativo, zero policies) — o painel `/admin/emails`, que lê com `createClient()` (confirmado em `admin/lib/queries.ts`, o mesmo padrão de todo o resto do admin), devolveria sempre zero linhas. As duas tabelas novas (`email_suppressions`, `funnel_discount_codes`) tinham o mesmo problema. | Adicionar `email_log_admin_select`, `email_suppressions_admin_select`, `funnel_discount_codes_admin_select` — todas `using (is_admin(auth.uid()))`, mesmo padrão de `quiz_responses_admin_select`/`wheel_spins_admin_select`. |
| 6 | O token de unsubscribe ia passar a embrulhar `tipo:id`. Emails já enviados (semanal, roleta) têm links com o formato antigo (`base64url(userId)`, sem `:`) — mudar o formato parte esses links já na caixa de correio de utilizadores reais. | `verifyUnsubscribeToken` fica retrocompatível: se o payload decodificado não tiver `:`, trata-o como `user:<id>` implícito. Nenhum link antigo deixa de funcionar. |
| 7 | Cancelamento sobrescrevia o timestamp de consentimento original (mesmo bug já identificado na Fase 1 para `profiles`) — perde-se a prova de "quando aceitou" ao registar "quando cancelou". | `rgpd_consent_at`/`marketing_consent_at` deixam de ser tocados no cancelamento. Nova coluna imutável `rgpd_consent_withdrawn_at` (`quiz_responses`) e `marketing_consent_withdrawn_at` (`profiles`) — aplicado aos dois caminhos, não só ao novo. |

**Correção adicional a uma afirmação da Fase 1:** ao verificar `client.ts` linha a linha para esta revisão, confirmei que `sendEmail()` já captura a exceção de `RESEND_API_KEY` em falta dentro do próprio `try/catch` e devolve `{success:false, error:...}` — **não propaga nem derruba o batch**, ao contrário do que o relatório da Fase 1 (achado #6) descrevia. O achado original ficava por rever a exceção subir; na prática já é apanhada. A gravidade real é menor do que reportado — é uma questão de qualidade do sinal (`error: "RESEND_API_KEY não está definido."` em vez de um estado `not_sent_no_provider` limpo), não de robustez. Corrijo aqui o registo, sem reabrir o documento da Fase 1 já aprovado.

Nenhum outro ponto da checklist (impacto em tabelas existentes, compatibilidade com o cron semanal fora do ponto 4, RGPD fora do ponto 7, rollback, performance, simplicidade) revelou problemas — só reforços, incluídos abaixo.

---

## 1. Fonte de verdade e identidade do lead

`quiz_responses.id` é o identificador do lead — existe para anónimo e autenticado. `user_id` continua opcional. `email` é promovido de dentro do jsonb `answers` para uma coluna própria, **normalizada em minúsculas** (necessário para o índice único do ponto 3 da tabela acima).

## 2. Máquina de estados

```
captured ──(imediato enviado)──▶ nurturing ──(+48h desconto enviado)──▶ discount_offered
                                                                            │ (+7d enviado, sem compra)
                                                                            ▼
                                                                         expired
qualquer estado ──(has_active_subscription=true)──▶ converted
qualquer estado ──(unsubscribe)────────────────────▶ unsubscribed
```

`funnel_state` é **derivado, nunca autoritativo** — atualizado como efeito colateral depois de cada envio, usado só para filtros rápidos (índice de performance, ponto 10) e para o painel de admin. A autoridade sobre "que email falta enviar" é sempre: `elapsed = now() - funnel_started_at`, cruzado com o que já existe em `email_log` para aquele `quiz_response_id`. Um lead cujo passo de desconto é saltado (ver ponto 7) nunca passa por `discount_offered`, mas chega a `expired` na mesma pelo email de +7 dias — a sequência de estados é o caminho normal, não uma máquina rígida com transições obrigatórias. `converted`/`unsubscribed` são absorventes, sem trigger de validação na BD (guardado só em código, aplicação nunca deixa andar para trás) — deliberadamente simples, sem motor de transições.

## 3. Cron único (corrige `abandoned-funnel` no lugar)

Mesma rota, mesmo `CRON_SECRET`, agora horário (`vercel.json`: `0 */6 * * *` → `0 * * * *`). Cada execução, por ordem:

1. **Supressão primeiro:** nunca processa nenhum lead cujo email esteja em `email_suppressions`.
2. **Reivindica leads novos:** `UPDATE quiz_responses SET funnel_started_at = now() WHERE id = $1 AND funnel_started_at IS NULL RETURNING id` — atómico, `23505` do índice único de email (ponto 3) é tratado como "ignorar, já nutrido noutra linha".
3. **Conversão:** se o lead tem `user_id` e `profiles.has_active_subscription = true` → `funnel_state = 'converted'`, não envia mais nada.
4. **Envio:** para cada janela vencida (1h/24h/48h/72h/7d) ainda sem linha em `email_log`, **reserva primeiro** (`insert ... status='pending'`), só depois chama `sendEmail()`, depois faz `update` da mesma linha para `sent`/`failed`/`not_sent_no_provider` + `error_message`. Falhas de envio não são reenviadas automaticamente — ficam visíveis em `/admin/emails` para decisão manual (deliberado; uma fila de retries seria mais infraestrutura do que este produto precisa agora).
5. **Desconto:** antes de gerar código para o +48h, verifica `wheel_spins` pelo `user_id` (se existir conta); se já tiver código da roleta, salta o email de desconto e o de expiração, sem tocar em `funnel_state`.
6. **Fecho:** depois do email de +7 dias → `funnel_state = 'expired'`.
7. **Limite por execução:** cada categoria (novos, em curso) processa no máximo 200 leads por corrida — o resto fica para a próxima hora. Protege o tempo de execução da função e a taxa de envio do Resend à medida que o volume cresce; um atraso de uma hora extra é inofensivo dada a granularidade do funil.

Deixa de depender de `completed_at` (que não existe) — o bug da Fase 1 fica corrigido como efeito direto de já não ser essa a fonte de verdade.

## 4. `email_log` — alterações aditivas, sem quebrar `weekly-email`

```sql
alter table public.email_log
  alter column user_id drop not null,
  add column if not exists quiz_response_id uuid references public.quiz_responses(id) on delete cascade,
  add column if not exists recipient_email text,
  add column if not exists status text not null default 'sent'
    check (status in ('pending','sent','failed','not_sent_no_provider')),
  add column if not exists error_message text,
  add constraint email_log_owner_check check (user_id is not null or quiz_response_id is not null);

create unique index if not exists email_log_lead_unique
  on public.email_log (quiz_response_id, email_type, cycle_key)
  where quiz_response_id is not null;

create policy if not exists "email_log_admin_select"
  on public.email_log for select to authenticated
  using (public.is_admin(auth.uid()));
```

`weekly-email` passa a também gravar `recipient_email` (linha nova de uma palavra no ficheiro existente) — nada mais muda para ele. `status default 'sent'` mantém o comportamento atual das linhas já existentes (inseridas depois do envio, nunca teve conceito de `pending`); só o funil novo usa o ciclo `pending → sent/failed/not_sent_no_provider`.

## 5. Consentimento (mesmo padrão de `special_consent`)

```sql
alter table public.quiz_responses
  add column if not exists rgpd_consent boolean not null default false,
  add column if not exists rgpd_consent_at timestamptz,
  add column if not exists rgpd_consent_version text,
  add column if not exists rgpd_consent_locale text,
  add column if not exists rgpd_consent_origin text not null default 'quiz',
  add column if not exists rgpd_consent_withdrawn_at timestamptz,
  add column if not exists email text,
  add column if not exists funnel_state text not null default 'captured'
    check (funnel_state in ('captured','nurturing','discount_offered','expired','converted','unsubscribed')),
  add column if not exists funnel_started_at timestamptz;

create unique index if not exists quiz_responses_funnel_email_key
  on public.quiz_responses (lower(email))
  where funnel_started_at is not null;

create index if not exists quiz_responses_funnel_eligible_idx
  on public.quiz_responses (completed, rgpd_consent)
  where funnel_started_at is null;

create index if not exists quiz_responses_funnel_active_idx
  on public.quiz_responses (funnel_state)
  where funnel_started_at is not null and funnel_state not in ('converted','unsubscribed','expired');
```

`/api/quiz/save` grava `rgpd_consent*` quando `rgpd = true` e ainda não havia consentimento (mesma lógica de "granting now" já usada para `special_consent` no mesmo ficheiro). Este registo é o gate obrigatório do cron — nunca o booleano solto. `rgpd_consent_withdrawn_at` só é escrito pelo unsubscribe, nunca pelo consentimento inicial — as duas datas coexistem, nenhuma apaga a outra.

## 6. Unsubscribe — token retrocompatível + supressão por email

```sql
alter table public.profiles
  add column if not exists marketing_consent_withdrawn_at timestamptz;

create table public.email_suppressions (
  email text primary key,
  suppressed_at timestamptz not null default now(),
  source text not null default 'email_link'
);
alter table public.email_suppressions enable row level security;
create policy "email_suppressions_admin_select" on public.email_suppressions
  for select to authenticated using (public.is_admin(auth.uid()));
```

Token HMAC passa a embrulhar `tipo:id` (`user:<uuid>` ou `lead:<quiz_response_id>`); `verifyUnsubscribeToken` aceita também o formato antigo sem prefixo (trata como `user:<id>`) — nenhum link já enviado deixa de funcionar. Qualquer unsubscribe grava em `email_suppressions` pelo email normalizado — é aí que o cron verifica antes de qualquer envio, cobrindo "nunca enviar a quem cancelou, mesmo que refaça o quiz" independentemente de quantas linhas existirem com esse email. Este registo nunca é apagado automaticamente, mesmo que o utilizador peça eliminação de dados noutro contexto — é a prova de que pediu para não ser contactado; apagá-lo abriria a porta a recontactá-lo por engano, o oposto do que a pessoa pediu.

## 7. Desconto — único por lead, persistido, inativo sem Stripe

```sql
create table public.funnel_discount_codes (
  id uuid primary key default gen_random_uuid(),
  quiz_response_id uuid not null unique references public.quiz_responses(id) on delete cascade,
  code text not null unique,
  percent smallint not null default 10,
  active boolean not null default false,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
alter table public.funnel_discount_codes enable row level security;
create policy "funnel_discount_codes_admin_select" on public.funnel_discount_codes
  for select to authenticated using (public.is_admin(auth.uid()));
```

Código único por lead (`randomBytes`, mesmo padrão de `generateWheelCode`). `active = false` até existir Stripe — o email nunca afirma que é resgatável hoje. `expires_at = funnel_started_at + 72h`, real e verificável mesmo sem checkout ligado. Antes de gerar, o cron verifica `wheel_spins` pelo `user_id` — se já tiver código da roleta, salta o passo de desconto (nunca acumula dois).

## 8. Sincronização quiz → conta

`associateQuizSession()` passa a copiar `rgpd_consent → profiles.marketing_consent` só se este ainda for `false`/nulo **e** o email não estiver em `email_suppressions` — nunca reativa quem já cancelou pela conta. O próprio `associateSession.ts` já garante hoje que uma conta nunca fica associada a duas linhas de `quiz_responses` (guarda "já tem uma linha própria → não faz nada"), por isso o funil nunca corre duas vezes para a mesma conta.

## 9. Rollback / fix-forward

Toda a migração é aditiva: colunas novas com default, tabelas novas, um `NOT NULL` relaxado (sempre seguro e reversível). Nada é apagado, renomeado nem muda de tipo. Consistente com a regra do projeto (migrações imutáveis depois de empurradas, corrige-se para a frente) — qualquer ajuste futuro é só mais uma migração aditiva.

## 10. Performance com milhares de leads

Os dois índices parciais do ponto 5 (`quiz_responses_funnel_eligible_idx`, `quiz_responses_funnel_active_idx`) mantêm o conjunto de trabalho de cada corrida do cron limitado aos leads ainda ativos, independentemente de quanto a tabela cresça historicamente — leads `converted`/`unsubscribed`/`expired` saem do índice. O limite de 200 por categoria (ponto 3.7) limita o tempo de execução e a taxa de envio. Envio sequencial (mesmo estilo dos crons existentes) é suficiente para a escala atual — paralelizar só se o volume real justificar.

## 11. Troca de provider no futuro

`sendEmail()` continua a ser o único ponto de contacto com o Resend. Único ajuste: em vez de deixar a chave em falta ser apanhada como exceção genérica, `sendEmail()` passa a verificar `RESEND_API_KEY` no início e devolver `{success:false, error:"no_provider"}` como resultado de primeira classe — o cron do funil mapeia isto para `status:'not_sent_no_provider'` sem nunca saber que o provedor é o Resend. Interface (`SendEmailInput`/`SendEmailResult`) não muda; chamadores existentes (`weekly-email`, `discountOffer`) continuam a funcionar sem alteração.

## 12. Simplicidade — o que foi deliberadamente deixado de fora

Sem lock distribuído entre corridas sobrepostas do cron (a correção vem só das constraints da BD). Sem fila de reenvio automático para falhas de envio (visível no admin, decisão manual). Sem trigger na BD a validar transições de estado (guarda só em código). Sem paralelização de envio. Cada um destes seria mais infraestrutura do que este produto, sem clientes reais ainda, precisa hoje.

---

**Estado final da revisão: ✅ APPROVED FOR IMPLEMENTATION.** Avanço agora para a Fase 3.

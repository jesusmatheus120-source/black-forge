-- Parte 12 — Funil de email (nutrição e recuperação de checkout).
-- Corre isto no SQL Editor do Supabase.
--
-- Constrói sobre quiz_responses (não profiles) porque o questionário não
-- tem passo de criação de conta — a maioria dos leads nunca terá linha em
-- profiles. Ver docs/2026-07-27-email-funnel-auditoria.md e
-- docs/2026-07-27-email-funnel-adr.md para o raciocínio completo.
--
-- Idempotente: todas as colunas usam "add column if not exists", tabelas
-- novas usam "create table if not exists", índices "if not exists".

-- ═══════════════════════════════════════════════════════════════════════
-- 1. quiz_responses — consentimento de marketing versionado (mesmo padrão
--    de special_consent), email promovido do jsonb para coluna própria, e
--    estado do funil.
-- ═══════════════════════════════════════════════════════════════════════
alter table public.quiz_responses
  add column if not exists email text,
  add column if not exists rgpd_consent boolean not null default false,
  add column if not exists rgpd_consent_at timestamptz,
  add column if not exists rgpd_consent_version text,
  add column if not exists rgpd_consent_locale text,
  add column if not exists rgpd_consent_origin text not null default 'quiz',
  add column if not exists rgpd_consent_withdrawn_at timestamptz,
  add column if not exists funnel_state text not null default 'captured',
  add column if not exists funnel_started_at timestamptz;

-- Nunca aceita um valor fora do vocabulário do funil.
alter table public.quiz_responses drop constraint if exists quiz_responses_funnel_state_check;
alter table public.quiz_responses add constraint quiz_responses_funnel_state_check
  check (funnel_state in ('captured', 'nurturing', 'discount_offered', 'expired', 'converted', 'unsubscribed'));

-- Impede que duas linhas (dois quiz feitos anonimamente, mesmo email) entrem
-- as duas no funil — a segunda reivindicação falha com 23505 e é ignorada.
-- lower() porque o email já é gravado normalizado por /api/quiz/save, mas o
-- índice fica explícito sobre isso em vez de confiar só na aplicação.
create unique index if not exists quiz_responses_funnel_email_key
  on public.quiz_responses (lower(email))
  where funnel_started_at is not null;

-- Mantém o conjunto de trabalho do cron pequeno mesmo com milhares de leads
-- históricos: só entra no índice quem ainda não foi reivindicado.
create index if not exists quiz_responses_funnel_eligible_idx
  on public.quiz_responses (completed, rgpd_consent)
  where funnel_started_at is null;

-- E aqui só quem ainda está ativo no funil — sai do índice assim que chega
-- a um estado terminal.
create index if not exists quiz_responses_funnel_active_idx
  on public.quiz_responses (funnel_state)
  where funnel_started_at is not null and funnel_state not in ('converted', 'unsubscribed', 'expired');

-- ═══════════════════════════════════════════════════════════════════════
-- 2. email_log — aceita leads sem conta (user_id passa a opcional), guarda
--    o resultado do envio (não só a intenção) e o email do destinatário.
-- ═══════════════════════════════════════════════════════════════════════
alter table public.email_log
  alter column user_id drop not null,
  add column if not exists quiz_response_id uuid references public.quiz_responses(id) on delete cascade,
  add column if not exists recipient_email text,
  add column if not exists status text not null default 'sent',
  add column if not exists error_message text;

alter table public.email_log drop constraint if exists email_log_status_check;
alter table public.email_log add constraint email_log_status_check
  check (status in ('pending', 'sent', 'failed', 'not_sent_no_provider'));

-- Toda linha tem de pertencer a alguém — uma conta, um lead anónimo, ou
-- ambos depois de associados. Nunca as duas em falta.
alter table public.email_log drop constraint if exists email_log_owner_check;
alter table public.email_log add constraint email_log_owner_check
  check (user_id is not null or quiz_response_id is not null);

-- Mesmo mecanismo de dedup do unique(user_id, email_type, cycle_key) já
-- existente (0002), agora também para o lado de quiz_response_id.
create unique index if not exists email_log_lead_unique
  on public.email_log (quiz_response_id, email_type, cycle_key)
  where quiz_response_id is not null;

-- email_log tinha RLS ativo sem NENHUMA policy — /admin/emails (que lê com
-- o client normal, sujeito a RLS, como todo o resto do admin) devolvia
-- sempre zero linhas. Mesmo padrão de quiz_responses_admin_select.
drop policy if exists "email_log_admin_select" on public.email_log;
create policy "email_log_admin_select"
  on public.email_log
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ═══════════════════════════════════════════════════════════════════════
-- 3. profiles — data de cancelamento separada da data de consentimento,
--    para o unsubscribe deixar de sobrescrever "quando aceitou" com
--    "quando cancelou" (bug identificado na Fase 1, corrigido aqui).
-- ═══════════════════════════════════════════════════════════════════════
alter table public.profiles
  add column if not exists marketing_consent_withdrawn_at timestamptz;

-- ═══════════════════════════════════════════════════════════════════════
-- 4. email_suppressions — lista de "nunca mais contactar", por email, para
--    sobreviver a um lead que refaz o quiz noutra sessão depois de cancelar.
-- ═══════════════════════════════════════════════════════════════════════
create table if not exists public.email_suppressions (
  email text primary key,
  suppressed_at timestamptz not null default now(),
  source text not null default 'email_link'
);

alter table public.email_suppressions enable row level security;

drop policy if exists "email_suppressions_admin_select" on public.email_suppressions;
create policy "email_suppressions_admin_select"
  on public.email_suppressions
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ═══════════════════════════════════════════════════════════════════════
-- 5. funnel_discount_codes — código único por lead, com validade real.
--    active = false até o Stripe existir; nenhum email pode prometer um
--    desconto resgatável hoje.
-- ═══════════════════════════════════════════════════════════════════════
create table if not exists public.funnel_discount_codes (
  id uuid primary key default gen_random_uuid(),
  quiz_response_id uuid not null unique references public.quiz_responses(id) on delete cascade,
  code text not null unique,
  percent smallint not null default 10,
  active boolean not null default false,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table public.funnel_discount_codes enable row level security;

drop policy if exists "funnel_discount_codes_admin_select" on public.funnel_discount_codes;
create policy "funnel_discount_codes_admin_select"
  on public.funnel_discount_codes
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

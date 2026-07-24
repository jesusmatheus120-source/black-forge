-- Parte 9 — Reconciliação: leva a base de dados real ao estado que o
-- código já assume. Corre isto no SQL Editor do Supabase.
--
-- CONTEXTO (auditoria feita em 2026-07-24): comparando 0001-0006 com o
-- estado real confirmado no Supabase, ficou claro que a maioria destas
-- migrações nunca foi corrida contra a base de dados de produção:
--
--   - profiles, quiz_responses, site_settings, subscriptions já existiam
--     (criadas por fora destas migrações, provavelmente à mão no Studio).
--   - wheel_spins (0004) e admin_audit_log (0006) — tabelas totalmente em
--     falta. As suas migrações nunca foram executadas.
--   - email_log (0002) — também totalmente em falta (não fazia parte da
--     lista de tabelas confirmadas: profiles, quiz_responses,
--     site_settings, subscriptions). weekly-email e abandoned-funnel
--     escrevem aqui — ambos os crons falham a gravar o log de envio.
--   - quiz_responses (0005) já existia com um esquema DIFERENTE do que a
--     migração assumia: colunas reais confirmadas são
--       id uuid, user_id uuid NULL, session_id text NOT NULL,
--       completed boolean, current_step integer, answers jsonb,
--       started_at timestamptz NOT NULL, completed_at timestamptz NULL
--     Como a tabela já existia, o "create table if not exists" da 0005
--     saltou em silêncio — nenhuma das colunas novas (sensitive_answers,
--     special_consent*, created_at, updated_at) foi alguma vez criada.
--
--     ISTO É CRÍTICO: src/app/api/quiz/save/route.ts grava sempre
--     "sensitive_answers" e "updated_at" em todo insert/update, mesmo
--     sem consentimento especial (sensitive_answers fica só vazio "{}").
--     Sem estas colunas, TODO pedido a /api/quiz/save falha agora mesmo
--     em produção (Supabase devolve "column does not exist", apanhado por
--     logSupabaseError e devolvido como {error:"save_failed"} 500) — não
--     é só o consentimento de saúde que está partido, é a gravação do
--     questionário inteira. O painel de admin (getQuizResponsesPage,
--     getQuizResponseDetail, getAllFilteredQuizResponses) e o
--     associateQuizSession (liga sessão anónima à conta no login) também
--     falham pela mesma razão.
--
--   - profiles: as colunas de 0001/0002/0003 (marketing_consent,
--     marketing_consent_at, locale, has_active_subscription,
--     discount_offer_sent_at) e a função/policies de 0006 não puderam ser
--     confirmadas diretamente (só foi dado o schema exato de
--     quiz_responses) — repetidas aqui de forma idempotente por segurança.
--   - profiles.role: assumido já existente (usado pelas funções is_admin/
--     is_super_admin e pelo painel de admin, que já está construído e em
--     commit). NÃO criado por nenhuma migração — se a criação das funções
--     abaixo falhar com "column role does not exist", isso confirma que
--     falta e precisa de decisão manual (fora do âmbito desta reconciliação).
--
-- Este ficheiro é idempotente: todas as colunas usam
-- "add column if not exists", todas as tabelas novas usam
-- "create table if not exists", todos os índices "if not exists", todas
-- as policies "drop policy if exists" + create, e as funções
-- "create or replace". Corrê-lo repetidamente, ou depois de qualquer
-- subconjunto de 0001-0006 já ter corrido, não faz mal.

-- ═══════════════════════════════════════════════════════════════════════
-- 1. profiles — colunas de 0001, 0002, 0003
-- ═══════════════════════════════════════════════════════════════════════
alter table public.profiles
  add column if not exists marketing_consent boolean not null default false,
  add column if not exists marketing_consent_at timestamptz,
  add column if not exists locale text not null default 'pt',
  add column if not exists has_active_subscription boolean not null default false,
  add column if not exists discount_offer_sent_at timestamptz;

drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ═══════════════════════════════════════════════════════════════════════
-- 2. funções security-definer de verificação de role (0006) — precisam de
--    profiles.role já existir (ver nota acima).
-- ═══════════════════════════════════════════════════════════════════════
create or replace function public.is_admin(check_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = check_id and role in ('admin', 'super_admin')
  );
$$;

create or replace function public.is_super_admin(check_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = check_id and role = 'super_admin'
  );
$$;

revoke all on function public.is_admin(uuid) from public;
revoke all on function public.is_super_admin(uuid) from public;
grant execute on function public.is_admin(uuid) to authenticated;
grant execute on function public.is_super_admin(uuid) to authenticated;

-- políticas de admin em profiles (0006)
drop policy if exists "profiles_delete_admin" on public.profiles;
create policy "profiles_delete_admin"
  on public.profiles
  for delete
  to authenticated
  using (public.is_admin(auth.uid()) and id <> auth.uid());

drop policy if exists "profiles_update_admin" on public.profiles;
create policy "profiles_update_admin"
  on public.profiles
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

drop policy if exists "profiles_select_admin" on public.profiles;
create policy "profiles_select_admin"
  on public.profiles
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ═══════════════════════════════════════════════════════════════════════
-- 3. quiz_responses — a tabela JÁ EXISTE com esquema diferente do
--    assumido por 0005. Só acrescenta o que falta, nunca recria a tabela.
-- ═══════════════════════════════════════════════════════════════════════
alter table public.quiz_responses
  add column if not exists sensitive_answers jsonb not null default '{}'::jsonb,
  add column if not exists special_consent boolean not null default false,
  add column if not exists special_consent_at timestamptz,
  add column if not exists special_consent_version text,
  add column if not exists special_consent_locale text,
  add column if not exists special_consent_origin text not null default 'quiz',
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

-- Nota: session_id real é "text", não "uuid" como a 0005 assumia. Não
-- convertido aqui (risco de quebrar dados existentes e de mexer em tipo de
-- coluna não é "adicionar coluna em falta") — o código só passa strings,
-- por isso "text" funciona igual. Um índice único (não uma constraint de
-- coluna) dá o mesmo efeito de "uma sessão só pode ter uma linha" que
-- save/route.ts espera para apanhar 23505 em corridas simultâneas.
create unique index if not exists quiz_responses_session_id_key
  on public.quiz_responses (session_id);

create unique index if not exists quiz_responses_user_id_key
  on public.quiz_responses (user_id)
  where user_id is not null;

alter table public.quiz_responses enable row level security;

drop policy if exists "quiz_responses_anon_insert" on public.quiz_responses;
create policy "quiz_responses_anon_insert"
  on public.quiz_responses
  for insert
  to anon
  with check (user_id is null);

drop policy if exists "quiz_responses_anon_update" on public.quiz_responses;
create policy "quiz_responses_anon_update"
  on public.quiz_responses
  for update
  to anon
  using (user_id is null)
  with check (user_id is null);

drop policy if exists "quiz_responses_self_select" on public.quiz_responses;
create policy "quiz_responses_self_select"
  on public.quiz_responses
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "quiz_responses_self_update" on public.quiz_responses;
create policy "quiz_responses_self_update"
  on public.quiz_responses
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "quiz_responses_self_insert" on public.quiz_responses;
create policy "quiz_responses_self_insert"
  on public.quiz_responses
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "quiz_responses_admin_select" on public.quiz_responses;
create policy "quiz_responses_admin_select"
  on public.quiz_responses
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ═══════════════════════════════════════════════════════════════════════
-- 4. email_log — tabela em falta (0002). weekly-email e abandoned-funnel
--    escrevem aqui; sem ela, os inserts falham (não travam o envio de
--    email, mas o log/dedup deixa de funcionar).
-- ═══════════════════════════════════════════════════════════════════════
create table if not exists public.email_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  email_type text not null,
  cycle_key text not null,
  sent_at timestamptz not null default now(),
  unique (user_id, email_type, cycle_key)
);

alter table public.email_log enable row level security;

-- ═══════════════════════════════════════════════════════════════════════
-- 5. wheel_spins — tabela em falta (0004). Sem ela, POST /api/wheel/spin
--    devolve sempre {error:"spin_failed"} (PGRST205).
-- ═══════════════════════════════════════════════════════════════════════
create table if not exists public.wheel_spins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  result_percent smallint not null check (result_percent in (5, 10, 15)),
  code text not null,
  spun_at timestamptz not null default now()
);

alter table public.wheel_spins enable row level security;

drop policy if exists "wheel_spins_self_select" on public.wheel_spins;
create policy "wheel_spins_self_select"
  on public.wheel_spins
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Em falta desde sempre (getDashboardMetrics/getUserDetail em
-- src/features/admin/lib/queries.ts leem com o client normal, sujeito a RLS).
drop policy if exists "wheel_spins_admin_select" on public.wheel_spins;
create policy "wheel_spins_admin_select"
  on public.wheel_spins
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ═══════════════════════════════════════════════════════════════════════
-- 6. site_settings — já existe; só faltam as policies (0006).
-- ═══════════════════════════════════════════════════════════════════════
alter table if exists public.site_settings enable row level security;

drop policy if exists "site_settings_select_all" on public.site_settings;
create policy "site_settings_select_all"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "site_settings_update_admin" on public.site_settings;
create policy "site_settings_update_admin"
  on public.site_settings
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

-- ═══════════════════════════════════════════════════════════════════════
-- 7. admin_audit_log — tabela em falta (0006).
-- ═══════════════════════════════════════════════════════════════════════
create table if not exists public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_email text not null,
  action text not null,
  target_type text not null,
  target_id text,
  target_label text,
  before jsonb,
  after jsonb,
  success boolean not null default true,
  error_message text,
  created_at timestamptz not null default now()
);

create index if not exists admin_audit_log_created_at_idx
  on public.admin_audit_log (created_at desc);
create index if not exists admin_audit_log_actor_id_idx
  on public.admin_audit_log (actor_id);
create index if not exists admin_audit_log_target_idx
  on public.admin_audit_log (target_type, target_id);

alter table public.admin_audit_log enable row level security;

drop policy if exists "admin_audit_log_select_admin" on public.admin_audit_log;
create policy "admin_audit_log_select_admin"
  on public.admin_audit_log
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ═══════════════════════════════════════════════════════════════════════
-- 8. Bootstrap dos dois primeiros administradores (0006) — idempotente,
--    um UPDATE não faz mal repetir.
-- ═══════════════════════════════════════════════════════════════════════
update public.profiles
  set role = 'super_admin'
  where email in ('rafaelferreira2811@gmail.com', 'jesusmatheus120@gmail.com');

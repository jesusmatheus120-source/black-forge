-- Parte 7 — Segurança do painel de admin: funções de verificação de role,
-- políticas RLS em falta, e tabela de log de auditoria.
-- Corre isto no SQL Editor do Supabase.

-- ─────────────────────────────────────────────────────────────────────────
-- 1. Funções security-definer de verificação de role
-- ─────────────────────────────────────────────────────────────────────────
-- Policies de RLS não podem consultar "profiles" a partir de dentro de uma
-- policy da própria tabela "profiles" sem risco de recursão. A solução
-- padrão do Supabase é uma função security-definer, que corre com os
-- privilégios de quem a criou (bypassa RLS só para esta verificação
-- pontual, nunca para mais nada).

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

-- ─────────────────────────────────────────────────────────────────────────
-- 2. profiles — políticas em falta para o admin poder gerir outros
--    utilizadores (suspender, reativar, mudar role, apagar)
-- ─────────────────────────────────────────────────────────────────────────
-- D-8: esta é a policy que o código de removeUser já assumia existir, sem
-- confirmação. Um admin nunca pode apagar a própria conta.
drop policy if exists "profiles_delete_admin" on public.profiles;
create policy "profiles_delete_admin"
  on public.profiles
  for delete
  to authenticated
  using (public.is_admin(auth.uid()) and id <> auth.uid());

-- Sem esta, suspendUser/reactivateUser/updateUserRole/promoteUser/
-- revokeAdminAccess (que usam o client normal, não o admin) falhavam
-- silenciosamente contra a linha de outro utilizador — só existia
-- "profiles_self_update" (migração 0001), que só cobre auth.uid() = id.
drop policy if exists "profiles_update_admin" on public.profiles;
create policy "profiles_update_admin"
  on public.profiles
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

-- Admin lê todos os perfis (necessário para a secção Utilizadores).
drop policy if exists "profiles_select_admin" on public.profiles;
create policy "profiles_select_admin"
  on public.profiles
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ─────────────────────────────────────────────────────────────────────────
-- 3. quiz_responses — leitura para admin (secção Quiz)
-- ─────────────────────────────────────────────────────────────────────────
drop policy if exists "quiz_responses_admin_select" on public.quiz_responses;
create policy "quiz_responses_admin_select"
  on public.quiz_responses
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ─────────────────────────────────────────────────────────────────────────
-- 4. site_settings — leitura pública (para proxy.ts/rotas lerem os
--    toggles) e escrita só por admin
-- ─────────────────────────────────────────────────────────────────────────
-- site_settings não tem PII nenhuma (só chave/valor de configuração), por
-- isso leitura pode ser aberta a qualquer pedido autenticado ou anónimo —
-- é isso que permite ao proxy.ts e às rotas do quiz/roleta lerem
-- maintenance_mode/quiz_active/wheel_active sem precisar do client admin
-- em cada pedido.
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

-- ─────────────────────────────────────────────────────────────────────────
-- 5. admin_audit_log — nova tabela, só escrita via client admin (service
--    role, dentro das próprias server actions do painel — nunca com a
--    chave publishable), só leitura via RLS para admins.
-- ─────────────────────────────────────────────────────────────────────────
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

-- Só leitura, só para admins. Sem policy de insert/update/delete — as
-- escritas passam sempre pelo client admin (service role) dentro das
-- server actions, nunca pela chave publishable. Isto torna o log
-- resistente a um admin tentar apagar o próprio rasto através da app.
drop policy if exists "admin_audit_log_select_admin" on public.admin_audit_log;
create policy "admin_audit_log_select_admin"
  on public.admin_audit_log
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- ─────────────────────────────────────────────────────────────────────────
-- 6. Bootstrap manual dos dois primeiros administradores
-- ─────────────────────────────────────────────────────────────────────────
-- Ação única, feita aqui e não em código (nunca hardcodar emails de admin
-- na aplicação — a fonte de verdade é sempre profiles.role). Depois deste
-- primeiro bootstrap, novos admins são geridos pela secção Permissões do
-- painel (promoteUser/updateUserRole), nunca por SQL manual.
-- Ambos ficam super_admin porque são os únicos dois administradores no
-- arranque — sem pelo menos um super_admin, ninguém consegue promover mais
-- ninguém pela UI (só super_admin pode usar a secção Permissões).
update public.profiles
  set role = 'super_admin'
  where email in ('rafaelferreira2811@gmail.com', 'jesusmatheus120@gmail.com');

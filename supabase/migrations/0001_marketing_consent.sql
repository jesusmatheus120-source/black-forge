-- Parte 1 — Consentimento de marketing (RGPD/ePrivacy).
-- Corre isto no SQL Editor do Supabase.

alter table public.profiles
  add column if not exists marketing_consent boolean not null default false,
  add column if not exists marketing_consent_at timestamptz;

-- Permite que um utilizador autenticado atualize a própria linha em
-- "profiles" (necessário para o toggle de consentimento em /conta e para
-- gravar o consentimento assim que o email é verificado no registo).
-- Não mexe em nenhuma policy existente — só adiciona esta.
drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

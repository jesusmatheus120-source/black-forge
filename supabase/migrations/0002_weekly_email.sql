-- Parte 3 — Email semanal recorrente.
-- Corre isto no SQL Editor do Supabase.

-- Locale guardado do utilizador, para os emails automáticos usarem o
-- mesmo idioma do site em vez de assumirem sempre português.
alter table public.profiles
  add column if not exists locale text not null default 'pt';

-- Log de envios — evita duplicados se o cron correr duas vezes na mesma
-- semana e serve de histórico de auditoria. Só o service role (cron jobs)
-- lê/escreve aqui, por isso RLS fica ativo sem nenhuma policy.
create table if not exists public.email_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  email_type text not null,
  cycle_key text not null,
  sent_at timestamptz not null default now(),
  unique (user_id, email_type, cycle_key)
);

alter table public.email_log enable row level security;

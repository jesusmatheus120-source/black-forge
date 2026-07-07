-- Parte 5 — Roleta de desconto (spin-the-wheel).
-- Corre isto no SQL Editor do Supabase.

-- Um utilizador só pode rodar uma vez — o "unique" em user_id garante isso
-- ao nível da base de dados, não só na aplicação.
create table if not exists public.wheel_spins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  result_percent smallint not null check (result_percent in (5, 10, 15)),
  code text not null,
  spun_at timestamptz not null default now()
);

alter table public.wheel_spins enable row level security;

-- O utilizador pode ler o próprio resultado (para a UI mostrar o código já
-- ganho em vez de deixar rodar outra vez). Escrita só pelo service role.
drop policy if exists "wheel_spins_self_select" on public.wheel_spins;
create policy "wheel_spins_self_select"
  on public.wheel_spins
  for select
  using (auth.uid() = user_id);

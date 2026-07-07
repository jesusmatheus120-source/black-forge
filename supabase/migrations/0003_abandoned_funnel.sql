-- Parte 4 — Funil abandonado (oferta de 10%).
-- Corre isto no SQL Editor do Supabase.

-- has_active_subscription é um placeholder [CONFIRMAR quando Stripe existir]:
-- por agora fica sempre false e tem de ser atualizado manualmente ou pelo
-- painel de admin. Quando o Stripe existir, isto passa a ser mantido pelo
-- webhook de subscrições em vez de um valor solto.
alter table public.profiles
  add column if not exists has_active_subscription boolean not null default false,
  add column if not exists discount_offer_sent_at timestamptz;

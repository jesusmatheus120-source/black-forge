-- Parte 12 — Administração de planos: arquivo (soft delete).
-- Corre isto no SQL Editor do Supabase.
--
-- CONTEXTO: o painel de administração precisa de retirar um plano de
-- circulação. A decisão de arquitetura da 0008 continua a valer:
--
--     "Nunca se apaga nem se sobrescreve um plano."
--
-- Por isso NÃO existe aqui nenhum DELETE nem nenhuma policy de DELETE. O
-- que existe é `archived_at`: a linha permanece na base de dados, sai das
-- listagens por omissão, e pode ser restaurada. A UI do admin diz
-- "Arquivar" e nunca "Apagar" — não se mente ao administrador sobre o que
-- o botão faz.
--
-- ÍNDICES: os dois índices únicos parciais criados na 0008 garantiam "um
-- plano ativo por sessão/utilizador" com a condição `superseded_at is
-- null`. Arquivar tem de libertar esse lugar — caso contrário, arquivar o
-- plano ativo deixaria o utilizador sem plano E sem conseguir gerar outro,
-- porque o índice continuaria a considerar o arquivado como ativo.
-- Por isso são recriados com a condição `archived_at is null` também.
--
-- ESCRITA: continua a ser feita exclusivamente pelo admin client no
-- servidor, com a autorização em requireAdminContext(). Não se acrescenta
-- nenhuma policy de INSERT/UPDATE/DELETE — nem para authenticated nem para
-- anon — pela mesma razão da 0008.
--
-- Idempotente.

alter table public.training_plans
  add column if not exists archived_at timestamptz;

-- Recria os índices únicos para que um plano arquivado deixe de ocupar o
-- lugar de "ativo".
drop index if exists public.training_plans_active_session_key;
create unique index if not exists training_plans_active_session_key
  on public.training_plans (session_id)
  where superseded_at is null and archived_at is null;

drop index if exists public.training_plans_active_user_key;
create unique index if not exists training_plans_active_user_key
  on public.training_plans (user_id)
  where superseded_at is null and archived_at is null and user_id is not null;

-- Listagens do admin filtram por arquivado com muita frequência.
create index if not exists training_plans_archived_at_idx
  on public.training_plans (archived_at);

-- Ordenação do histórico por dono (a listagem mostra sempre as versões
-- ordenadas da mais recente para a mais antiga).
create index if not exists training_plans_user_version_idx
  on public.training_plans (user_id, plan_version desc);

-- NOTA: as policies da 0008 mantêm-se inalteradas e continuam suficientes:
--
--   training_plans_self_select    authenticated  -> o próprio lê os seus
--   training_plans_admin_select   authenticated  -> admin lê todos
--
-- O utilizador normal continua sem qualquer forma de escrever nesta tabela,
-- e um plano arquivado continua invisível para ele porque as queries de
-- /conta filtram por `archived_at is null`.

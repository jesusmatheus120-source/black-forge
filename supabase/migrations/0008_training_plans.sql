-- Parte 10 — training_plans: persistência dos planos de treino gerados.
-- Corre isto no SQL Editor do Supabase.
--
-- CONTEXTO: até aqui não existia nenhum sítio para guardar um plano. As
-- respostas do questionário (quiz_responses) são INPUT imutável; o plano é
-- OUTPUT regenerável. Ciclos de vida diferentes, tabelas diferentes — nunca
-- guardar o plano dentro de quiz_responses nem de profiles.
--
-- DECISÕES DE ARQUITETURA REFLETIDAS AQUI:
--
--   1. Um plano pode nascer ANÓNIMO. O visitante faz o quiz sem conta, o
--      plano é gerado e guardado com session_id (o mesmo cookie bf_quiz_sid
--      usado por quiz_responses). Fica "locked" até existir conta.
--
--   2. locked é uma COLUNA GERADA a partir de user_id. Não é um booleano
--      que alguém possa esquecer-se de atualizar — se user_id é null, o
--      plano está bloqueado, por construção. Impossível ficar dessincronizado.
--
--   3. Nunca se apaga nem se sobrescreve um plano. Regenerar cria uma linha
--      nova com plan_version incrementado e marca a anterior com
--      superseded_at. O plano ativo é sempre o mais recente não-superseded.
--
--   4. Os índices únicos PARCIAIS (where superseded_at is null) são a
--      garantia REAL de "um plano ativo por sessão/utilizador" — ao nível da
--      base de dados, não da aplicação. Mesmo com várias instâncias
--      serverless em paralelo, nunca há dois planos ativos. É o mesmo
--      raciocínio já usado em wheel_spins e quiz_responses.
--
--   5. RLS: SELECT apenas para o próprio dono autenticado e para admins.
--      NENHUMA policy para o role anon — toda a escrita passa pelo admin
--      client no servidor, e o conteúdo de um plano locked nunca pode ser
--      lido pelo cliente. (Ver também a migração 0009, que remove policies
--      anon desnecessárias de quiz_responses pela mesma razão.)

create table if not exists public.training_plans (
  id uuid primary key default gen_random_uuid(),

  -- Dono. NULL enquanto o plano for anónimo (ainda sem conta criada).
  user_id uuid references public.profiles(id) on delete cascade,

  -- Sessão anónima que originou o plano — mesmo cookie que quiz_responses.
  -- Mantém-se preenchido mesmo depois de associado, para rastreabilidade.
  session_id text not null,

  -- De que respostas saiu este plano. on delete set null: apagar o
  -- questionário nunca destrói o histórico de planos.
  quiz_response_id uuid references public.quiz_responses(id) on delete set null,

  -- Incrementa a cada regeneração para o mesmo dono/sessão.
  plan_version integer not null default 1,

  status text not null default 'generating'
    check (status in ('generating', 'ready', 'failed')),

  -- Coluna gerada: bloqueado enquanto não houver conta associada.
  locked boolean generated always as (user_id is null) stored,

  -- O plano em si, estruturado. NUNCA HTML, NUNCA Markdown, NUNCA texto
  -- corrido: só ids/enums e números, para a UI renderizar com os
  -- componentes de marca e as traduções pt/en/es.
  plan jsonb,

  -- Que implementação de PlanGenerator produziu isto. Permite comparar
  -- gerações quando existir um AnthropicPlanGenerator ao lado do
  -- RuleBasedPlanGenerator.
  generator text not null default 'rule_based_v1',

  -- Preenchido só quando status = 'failed'.
  error text,

  generated_at timestamptz,
  superseded_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Um plano ATIVO por sessão anónima.
create unique index if not exists training_plans_active_session_key
  on public.training_plans (session_id)
  where superseded_at is null;

-- Um plano ATIVO por utilizador autenticado.
create unique index if not exists training_plans_active_user_key
  on public.training_plans (user_id)
  where superseded_at is null and user_id is not null;

-- Leituras por dono (histórico incluído).
create index if not exists training_plans_user_id_idx
  on public.training_plans (user_id);

create index if not exists training_plans_session_id_idx
  on public.training_plans (session_id);

alter table public.training_plans enable row level security;

-- O utilizador autenticado lê apenas os seus próprios planos.
drop policy if exists "training_plans_self_select" on public.training_plans;
create policy "training_plans_self_select"
  on public.training_plans
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Admins leem tudo (painel de administração).
drop policy if exists "training_plans_admin_select" on public.training_plans;
create policy "training_plans_admin_select"
  on public.training_plans
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

-- NOTA DELIBERADA: não existe nenhuma policy de INSERT/UPDATE/DELETE, nem
-- para authenticated nem para anon. Toda a escrita é feita no servidor com
-- o admin client (que ignora RLS). Assim, um plano locked nunca pode ser
-- lido nem alterado a partir do browser, em nenhuma circunstância.

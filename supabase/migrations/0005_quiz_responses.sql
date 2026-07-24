-- Parte 6 — Persistência do questionário (quiz_responses).
-- Corre isto no SQL Editor do Supabase.
--
-- Reutiliza o nome de tabela e as colunas `completed`/`current_step` já
-- esperadas por src/lib/admin/queries.ts (getDashboardStats/getQuizStats),
-- que já lê de public.quiz_responses mesmo sem esta migração alguma vez
-- ter existido (ver D-7 em AUDITORIA.md). Não inventa uma tabela paralela.

create table if not exists public.quiz_responses (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null unique,
  user_id uuid references public.profiles(id) on delete cascade,
  current_step smallint not null default 1,
  completed boolean not null default false,
  -- Campos "normais" do questionário (sexo, idade, local de treino, etc.).
  answers jsonb not null default '{}'::jsonb,
  -- Campos potencialmente enquadráveis no Artigo 9.º RGPD (objetivo físico,
  -- tipo de corpo atual/desejado, limitações físicas, obstáculo — que inclui
  -- "dor/lesão"). Só são escritos aqui quando special_consent = true;
  -- ver src/app/api/quiz/save/route.ts.
  sensitive_answers jsonb not null default '{}'::jsonb,
  special_consent boolean not null default false,
  special_consent_at timestamptz,
  special_consent_version text,
  special_consent_locale text,
  special_consent_origin text not null default 'quiz',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Um utilizador autenticado só pode ter uma linha de quiz associada — impede
-- duplicados quando a Tarefa 3 (ligação quiz → conta) associa a sessão
-- anónima ao user_id. NULLs (sessões ainda anónimas) ficam fora da
-- constraint, porque um índice único ignora NULLs por definição.
create unique index if not exists quiz_responses_user_id_key
  on public.quiz_responses (user_id)
  where user_id is not null;

alter table public.quiz_responses enable row level security;

-- Visitante anónimo (chave publishable, sem sessão Supabase): pode escrever
-- a própria sessão, mas nunca pode ler nenhuma linha — nem a própria. A
-- leitura anónima não é necessária: o cliente já guarda as respostas em
-- Zustand/localStorage; a escrita no servidor é só para não perder o
-- progresso se o visitante abandonar antes de criar conta.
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

-- Utilizador autenticado: só pode ler/atualizar a própria linha (depois de
-- associada, ver Tarefa 3). Nunca dados de outro utilizador.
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

-- Nota de arquitetura (não é SQL, fica em comentário para quem ler a
-- migração): a aplicação nunca escreve nesta tabela com a chave
-- anon/publishable — usa sempre o client admin (service role, que ignora
-- RLS) dentro de src/app/api/quiz/save/route.ts, à semelhança de
-- src/app/api/wheel/spin/route.ts. As policies acima são defesa em
-- profundidade contra um pedido direto à API REST do Supabase com a chave
-- publishable — não são o mecanismo principal de autorização. A posse do
-- session_id (UUID de 122 bits de entropia, entregue só via cookie
-- HttpOnly Secure, nunca lido por JavaScript) é o que autoriza a escrita
-- anónima, no mesmo espírito do token HMAC já usado em
-- src/lib/email/unsubscribeToken.ts. Nenhuma policy de DELETE foi criada —
-- eliminação de respostas fica só disponível via client admin, para já.

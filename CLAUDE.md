# Black Forge — Contexto do Projeto

> **Documentos de referência operacional:**
> - `BF-EOS.md` (Engineering Operating System) — modos de trabalho, vocabulário
>   de estados, disciplina de git e quality gates. Governa **como se constrói**.
> - `BFPD.md` (Product Director) — é um **modo**, não um ambiente permanente.
>   Ativa-se para trabalho de produto (auditorias, UX, copy, conversão,
>   roadmap). Define **o que merece ser construído**. Nunca sobrepõe as regras
>   de segurança, acessibilidade ou integridade de dados do BF-EOS.
>
> Este ficheiro define **o que o projeto é**. Em caso de conflito, ganha o
> repositório, depois `AGENTS.md`, depois `AUDITORIA.md`, depois o BF-EOS,
> depois o BFPD.

## O que é

Black Forge é uma plataforma web de fitness focada em treino de calistenia e
estilo militar, com acompanhamento por IA. Público principal: homens 30+, mas
aberto a todas as idades e a mulheres. Mercado-alvo: Portugal e países
lusófonos. A interface é toda em Português europeu (tratamento por "tu").

O utilizador responde a um questionário, recebe um preview do plano, e paga uma
mensalidade para desbloquear o plano completo mais acompanhamento contínuo
por IA.

## Estado atual (verificado a 2026-07-26)

**O que existe e funciona:** funil de captação de leads completo — landing,
questionário de 18 passos com persistência no servidor, autenticação
(email/password, OTP, Google OAuth, recuperação de password), área de conta,
roleta de desconto, emails automáticos (semanal e funil abandonado), centro
legal PT/EN/ES, e um painel de administração com autorização em camadas e log
de auditoria.

**O que NÃO existe** (não fingir o contrário):

- **Integração de IA** — `buildAIPayload()` monta os dados mas nunca é chamada.
  Zero ocorrências de `anthropic` em `src/`. O ecrã de "análise" é uma animação
  com temporizador; o "resultado personalizado" é interpolação de strings.
- **Stripe / pagamentos** — SDK não instalado. O checkout mostra um toast.
- **Resend** — o código existe, falta a chave de API. Os crons registam em
  `email_log` mas não enviam.
- **Apple OAuth** — não configurado.
- **Suite de testes automatizados** — nenhuma. Até existir, qualquer afirmação
  de correção assenta em build + typecheck + checklist manual.

Foco do MVP: **só site web**. NÃO construir app mobile.

## Stack técnico (usar exatamente isto)

- **Frontend:** Next.js 16 (App Router, Turbopack), React 19, TypeScript strict
  (zero `any` em todo o repo — manter assim), Tailwind CSS v4, Framer Motion.
- **i18n:** next-intl, três locales `pt`/`en`/`es`, `localePrefix: "always"`.
  Português é a fonte de verdade; nenhuma chave nova entra sem os três idiomas.
- **Backend:** API routes e Server Actions do próprio Next.js. Sem servidor
  Express separado.
- **Base de dados, autenticação e storage:** Supabase (PostgreSQL, West Europe).
- **IA:** API da Anthropic (Claude) — ainda por integrar. A chave fica sempre em
  variável de ambiente, nunca no código.
- **Pagamentos:** Stripe, em modo de teste primeiro — ainda por integrar.
- **Deploy:** Vercel.

## Convenções do projeto (atuais — não usar as antigas)

- **`proxy.ts` na raiz**, NÃO o `middleware.ts` descontinuado.
- **Chaves Supabase `publishable` / `secret`**, não `anon` / `service_role`.
  A variável de ambiente mantém o nome legado `SUPABASE_SERVICE_ROLE_KEY` —
  não lhe mexer.
- **Estrutura por feature** em `src/features/{quiz,auth,conta,wheel,admin,landing,legal}/`,
  cada uma com `components/` e `lib/` (o quiz tem também `store/`).
  Partilhado: `src/components/ui`, `src/components/layout`, `src/lib/{email,supabase}`.
- **Três clientes Supabase distintos:** `client.ts` (browser), `server.ts`
  (Server Components/Actions), `admin.ts` (secret key, ignora RLS — só crons e
  rotas sem sessão). NUNCA importar `admin.ts` num Client Component.
- **Autorização de admin:** `requireAdminContext()` em
  `src/features/admin/lib/auth.ts` é o **único** ponto de verificação de role.
  Não criar um segundo. Esconder na UI não é segurança.
- **Sessões anónimas do questionário:** cookie HttpOnly + `quiz_responses.session_id`.
- **Dados sensíveis do questionário** (candidatos a Artigo 9.º RGPD — objetivo,
  limitações, motivação, tipo de corpo) vivem em `sensitive_answers` jsonb e só
  são gravados com `special_consent = true`. Nunca alargar o que é recolhido
  sem aprovação explícita.
- **Erros:** `console.error` no servidor com o objeto de erro completo do
  Supabase. Nunca engolir erros em silêncio, nunca mostrar `error.message` cru
  ao utilizador — usar o mapeamento de `lib/auth/errors.ts`.

## Base de dados

Sete tabelas em `public`: `profiles`, `quiz_responses`, `site_settings`,
`subscriptions`, `wheel_spins`, `email_log`, `admin_audit_log`.

Migrações em `supabase/migrations/`. São aplicadas **manualmente pelo dono** no
SQL Editor do Supabase — nenhum agente as pode aplicar. Um ficheiro por número:
antes de criar, listar a pasta e usar max+1. Ficheiros de migração são imutáveis
depois de empurrados — corrige-se para a frente com um ficheiro novo.

`profiles.role` aceita: `user`, `admin`, `super_admin`, `suporte` (constraint na BD).

## Fluxo do produto (ecrãs)

1. Landing page: marca, proposta de valor, botão "Começar".
2. Questionário: uma pergunta por ecrã, com barra de progresso.
3. Criar conta: email e password via Supabase Auth.
4. Preview do plano: a IA gera e mostra a primeira semana; o resto bloqueado.
5. Pagamento: Stripe (mensal e anual).
6. Dashboard: treino de hoje, chat de IA, resumo do progresso.
7. Treino: plano da semana, exercícios com explicação, marcar como concluído.
8. Chat IA 24/7: acompanhamento, ajustar o treino, tirar dúvidas.
9. Progresso: peso, fotos, medidas, gráficos de evolução.

Ecrãs 4 a 9 dependem das integrações que ainda não existem.

## Marca

- **Nome:** Black Forge.
- **Cores:** Ónix `#0E0E10` (base/fundos), Brasa `#D62828` (botões e ação),
  Dourado fundido `#D4A12A` (premium e acentos), Branco cinza `#F4F2EC`
  (texto), Aço `#4A4A4D` (texto secundário).
- **Tipografia:** Barlow Condensed.
- **Estética:** escura, forte, militar e de disciplina. Metal fundido sobre
  fundo escuro.
- **Tom de voz:** direto, exigente, disciplinado, mas do lado do utilizador.
  Sem linguagem fofa. Exemplo: "Hoje treinas. Sem desculpas."

## Regras de desenvolvimento

- Escreve código limpo e com comentários simples. O dono é estudante e ainda
  está a aprender. Explica em português o que vais fazer antes de mudanças
  grandes, e espera confirmação.
- **Nunca fazer push para `main`.** Branch por intervenção; o dono faz merge.
  Nunca commitar sem ser pedido e sem anunciar antes exatamente o quê.
- Não instales dependências desnecessárias. Mantém o projeto simples.
- Nunca metas chaves de API ou segredos no código. Usa `.env.local`
  (está no `.gitignore` — verifica, não assumas).
- Faz commits pequenos e frequentes, com mensagens claras em inglês.
- **NÃO inventes dados**: métricas, testemunhos, certificações, garantias ou
  prova social. Este produto já teve de remover testemunhos fabricados uma vez —
  nunca podem voltar.
- NÃO construas a app mobile nesta fase.
- NÃO adiciones funcionalidades que não foram pedidas. Pergunta primeiro.
- Toda a interface é em Português europeu.
- **Há outro programador neste repositório.** Refactors largos e movimentação de
  ficheiros exigem aviso explícito no relatório final, para handover.

## Vocabulário de estados (obrigatório)

O modo de falha recorrente deste projeto foi dar trabalho como "resolvido"
quando nunca tinha sido executado. Usar sempre:

| Estado | Significado |
|---|---|
| `WRITTEN` | o código/SQL existe no repositório, nunca foi executado |
| `APPLIED` | executado contra o ambiente real (migração corrida, variável definida) |
| `VERIFIED` | observado a funcionar ponta a ponta |
| `BLOCKED(on X)` | não avança; X é uma ação de dono, com nome |

Uma migração escrita é `WRITTEN`, não "feita". Ver `BF-EOS.md` para o resto do
processo.

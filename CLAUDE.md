# Black Forge — Contexto do Projeto

> **Documentos de referência operacional:**
> - **`docs/DIRECAO-MESTRA-BLACK-FORGE-WEBSITE.md` — a fonte de verdade
>   sobre o WEBSITE PÚBLICO.** Posicionamento, o que pode e não pode
>   aparecer ao visitante, benchmark de experiência, tipografia, média,
>   motion e arquitetura de cada página. **Em qualquer conflito sobre o
>   website, ganha este documento — incluindo contra este ficheiro.**
>   Ver também `docs/ESTADO-RECONSTRUCAO-WEBSITE.md` (ponto de retoma).
> - `BF-EOS.md` (Engineering Operating System) — modos de trabalho, vocabulário
>   de estados, disciplina de git e quality gates. Governa **como se constrói**.
> - `BFPD.md` (Product Director) — é um **modo**, não um ambiente permanente.
>   Ativa-se para trabalho de produto (auditorias, UX, copy, conversão,
>   roadmap). Define **o que merece ser construído**. Nunca sobrepõe as regras
>   de segurança, acessibilidade ou integridade de dados do BF-EOS.
>
> Este ficheiro define **o que o projeto é**. Em caso de conflito, ganha o
> repositório, depois a **Direção Mestra** (em matéria de website), depois
> `AGENTS.md`, depois `AUDITORIA.md`, depois o BF-EOS, depois o BFPD.

---

## ⚠️ REGRA DE OURO DO WEBSITE PÚBLICO (2026-09-25)

**O website e o BFApp lançam JUNTOS.** O website não é um protótipo do
produto nem uma apresentação de uma visão futura: é a ferramenta comercial
que vende e explica um BFApp que, no dia do lançamento, já existe.

**O teste, antes de qualquer coisa entrar no site público:**

> *"Isto existe realmente no BFApp que será disponibilizado quando o
> website for lançado?"*
> SIM → pode entrar. NÃO → não entra. Fica na documentação interna.

**Não existe uma terceira categoria de "funcionalidade futura mostrada ao
visitante".** Fica proibido no site público:

- `.selo-futuro` e `.bloco-futuro` — **as duas classes deixam de ser usadas
  em superfícies públicas de marketing**
- "em desenvolvimento" · "ainda não existe" · "próxima evolução" ·
  "em breve" · "a caminho antes do lançamento" · "condição de lançamento"
- roadmap, visão, ou qualquer explicação do desenvolvimento interno
- conceitos apresentados como funcionalidades reais

**Durante o desenvolvimento**, UI conceptual e espaços reservados são
permitidos para construir a arquitetura — desde que marcados como tal (ver
`UIConceptualBFApp.tsx` e `ImagemEmFalta.tsx`) e **substituídos por
capturas e assets reais antes do lançamento**.

**🔴 CONSEQUÊNCIA:** a copy do site assume hoje um produto completo.
**O site não pode ir a público enquanto `IN_DEVELOPMENT_FEATURES`
(`src/lib/pricing.ts`) não estiver vazia.** Um deploy público antes disso é
uma afirmação falsa.

Isto **não** afasta o vocabulário de estados nem a regra de não inventar
dados — afasta-as do texto dirigido ao visitante, não da engenharia. O que
está por construir continua a dizer-se por inteiro **neste ficheiro** e nos
documentos internos, e é o que a secção "O que NÃO existe" faz.

## O que é

Black Forge é uma plataforma web de treino com acompanhamento. O produto
define-se pelo benefício — **deixar de decidir o que treinar** — e não pela
modalidade. O hero pode usar fotografia de treino/fitness ou outro visual de
produto quando isso reforçar a narrativa e a experiência — mas a imagem
**nunca pode definir o produto por uma modalidade específica** (nunca ler
como calistenia, militar ou boxe), nem ser excessivamente masculina. Comunica
a pessoa, o esforço, o progresso ou o sistema — nunca a modalidade. Calistenia
e treino de estilo militar continuam a ser o que o catálogo contém, e é aí
que se descrevem: nunca nas taglines nem nos metadados.

> **Regra atualizada a 2026-09-14.** Antes dizia "nunca [nenhuma fotografia
> de treino] no hero, nas taglines nem nos metadados" — herdada da remoção do
> `atleta.png` (vendia um corpo masculino e fechava metade do público à
> entrada). O redesenho da landing, feito a partir de investigação direta do
> WHOOP WEBSITE, mostrou que a proibição total no hero era mais larga do que
> o problema original exigia: o problema nunca foi "há uma foto de treino no
> hero", foi "a foto define o produto por uma modalidade específica e por um
> corpo masculino". A regra fica mais precisa, não mais permissiva — continua
> proibido tudo o que causou o problema original.

**Público:** geral — homens e mulheres, dos **25 aos 50 anos**. O perfil
típico não é quem já treina há dez anos: é quem já tentou sozinho várias vezes
e desistiu. Pode ter família, horários irregulares, pouco tempo ou uma lesão
antiga. Não quer que lhe gritem.

> Alterado a 2026-09-12. Antes dizia "homens 30+". Toda a estética de
> quartel, o vocabulário de sargento e a fotografia de torso masculino saem
> por causa disto — fechavam metade do público à entrada.
>
> Houve um 18–50 escrito por engano no mesmo dia e corrigido para 25–50 pelo
> dono, alinhado com a §3.6 do documento de visão. **Não há divergência.**

Mercado-alvo: Portugal e países lusófonos. A interface é toda em Português
europeu (tratamento por "tu").

O utilizador responde ao questionário, vê um resumo do plano que saiu das
respostas dele, e paga uma mensalidade para desbloquear o plano completo.
Depois entra no BFApp: coach, treino, alimentação, progresso e histórico —
o loop descrito na Direção Mestra.

O acompanhamento conversacional **ainda não está construído** — ver "O que
NÃO existe". Isso é estado de engenharia e vive aqui; **não se diz ao
visitante**, porque o site só vai a público quando o BFApp existir (ver a
Regra de Ouro acima).

## Estado atual (verificado a 2026-07-26)

**O que existe e funciona:** funil de captação de leads completo — landing,
questionário de 17 passos com persistência no servidor, autenticação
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

> **Regra de copy atualizada a 2026-09-25.** Antes dizia que os ecrãs 6 a 9
> eram condição de lançamento e que qualquer copy sobre eles ia "em futuro
> ou condicional, com marca visual (`.selo-futuro` / `.bloco-futuro`) e sem
> CTA". **Essa regra está revogada para o website público** — vinha de um
> tempo em que se admitia lançar o site antes da app, e a Direção Mestra
> fechou essa porta: os dois lançam juntos.
>
> O que continua a valer, e é o essencial: **os ecrãs 6 a 9 ainda não estão
> construídos** (ver "O que NÃO existe"). Isso é estado de engenharia, e
> nenhum agente pode dar por feito o que não executou. O que mudou é só
> quem ouve: diz-se aqui e nos documentos internos, **não ao visitante**.

1. Landing page: marca, proposta de valor, botão "Começar".
2. Questionário: 17 ecrãs, uma pergunta de cada vez, com barra de progresso.
3. Criar conta: email e password via Supabase Auth.
4. Preview do plano: a IA gera e mostra a primeira semana; o resto bloqueado.
5. Pagamento: Stripe (mensal e anual).
6. Dashboard: treino de hoje, chat de IA, resumo do progresso.
7. Treino: plano da semana, exercícios com explicação, marcar como concluído.
8. Chat IA 24/7: acompanhamento, ajustar o treino, tirar dúvidas.
9. Progresso: peso, fotos, medidas, gráficos de evolução.

Os ecrãs 4 a 9 dependem de integrações por construir (IA, Stripe). São
condição de lançamento: **o site só abre ao público quando existirem.**

> **A arquitetura interna do ecrã 1 (landing) foi reconstruída a 2026-09-14**,
> a partir de investigação e análise direta (vídeo real, não artigos de
> terceiros) do **WHOOP WEBSITE** — usado como molde de arquitetura, ritmo,
> composição e uso de imagem, nunca como identidade a copiar. Sequência
> aprovada: Nav (CTA persistente, adaptado por viewport) → Hero → Como
> funciona (absorve "O método") → O sistema (grelha de 4, foto+dado
> sobreposto) → Planos (compacto, cartão claro elevado) → BFApp (revelação do
> produto) → Porquê o Black Forge (claim+prova+diferenciação+benefício,
> tabs) → Planos (completo, com transparência "Agora → Próxima evolução") →
> Histórias → FAQ → Rodapé. Canvas de design aprovado (desktop + mobile) em
> `docs/2026-09-14-arquitetura-final-homepage-desktop-mobile.md` e
> `docs/2026-09-14-whoop-website-analise-direta-video.md`; espaços de
> imagem/vídeo/animação por localização em
> `docs/2026-09-14-levantamento-por-localizacao-assets-animacoes.md`.
> **Nada disto está implementado em código** — só canvas e documentação.

## Marca

- **Nome:** Black Forge.
- **BFApp:** o nome do produto digital dentro da marca — a mesma relação que
  "iPhone" tem com "Apple". Aparece só de forma concentrada: na secção "O
  sistema", na revelação do produto e no pricing da landing. Nunca no
  header, no hero nem nos metadados, para não competir com "Black Forge"
  como identidade primária. Decisão de 2026-09-14 — ver
  `docs/2026-09-14-fase0-investigacao-bfapp-whoop.md`, secções S e R-C.
- **Cores:** a paleta vive em `src/app/globals.css` e é a fonte de verdade.
  Quinze tokens; nenhuma cor nova entra em `src/` como hex literal.
  Fundo `#0A0A0C`, superfície `#121216`, superfície alta `#1B1B21`
  (o teto — um degrau acima e o texto de erro reprova AA), brasa `#D62828`
  (ação), dourado `#D4A12A` (**só recompensa**: roleta, código, desbloqueio),
  branco cinza `#F4F2EC`, aço `#8A8A8F`, verde `#22C55E`.
  `node scripts/contraste.mjs` falha se alguma regredir.

  > O Ónix `#0E0E10` e o Aço `#4A4A4D` que aqui estavam até 2026-09-12 já não
  > existem. O Aço reprovava WCAG AA a 2.31:1 e foi corrigido a 2026-09-04.

  > **Desde 2026-09-14**, o branco cinza `#F4F2EC` também funciona como
  > **cartão claro elevado** — uma segunda superfície, além das três escuras,
  > reservada a momentos transacionais/de conversão (pricing, CTA de
  > destaque). O fundo escuro continua a regra por defeito em todo o resto;
  > o claro nunca conta a história do produto, só a decisão de comprar. Ver
  > `docs/2026-09-14-whoop-website-analise-direta-video.md`, secção 1.

- **Tipografia:** Barlow para o produto (corpo, botões, labels, formulários);
  Barlow Condensed **só para a marca** — wordmark, títulos de secção,
  números grandes, eyebrows.
- **Estética:** escura, séria e moderna. Profundidade faz-se com superfícies,
  não com brilho. Nada anima em repouso. Sem estética de quartel, sem metal
  fundido, sem cartaz de boxe.
- **Tom de voz:** direto e adulto, do lado do utilizador. Vende **alívio de
  carga**, não exigência. Sem linguagem fofa, sem emojis, sem gritar.
  Exemplo: "Deixa de decidir o que treinar."

  > O exemplo anterior era "Hoje treinas. Sem desculpas." Essa linha e o
  > resto do vocabulário de sargento saíram do produto a 2026-09-11
  > (Fase C do redesenho).

## Regras de desenvolvimento

- Escreve código limpo e com comentários simples. O dono é estudante e ainda
  está a aprender. Explica em português o que vais fazer antes de mudanças
  grandes, e espera confirmação.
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

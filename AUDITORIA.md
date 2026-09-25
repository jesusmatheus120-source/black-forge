# Black Forge — Auditoria Completa de Engenharia

**Data:** 2026-07-18
**Âmbito:** Repositório completo (`app/`, `components/`, `lib/`, `store/`, `messages/`, `supabase/migrations/`, configuração de build, `proxy.ts`, `AGENTS.md`).
**Método:** Leitura completa de todos os ficheiros de código-fonte, dois sub-auditores especializados (secção admin; fluxo do questionário + páginas de marketing + formulários de auth restantes) mais verificação direta de configuração, segurança, base de dados, emails/crons e traduções. Nenhum ficheiro de código foi modificado — esta é uma auditoria só de leitura.

`AGENTS.md` não contém convenções específicas do projeto (só um aviso genérico sobre a versão do Next.js) — não há conflito com este relatório.

---

## Estado Verificado — 2026-07-26 (autoritativo)

**Esta é a secção de referência. As secções datadas abaixo são registo
histórico e não foram apagadas.**

Todos os estados deste documento passaram a usar o vocabulário do `BF-EOS.md`:

| Estado | Significado |
|---|---|
| `WRITTEN` | o código/SQL existe no repositório, nunca foi executado |
| `APPLIED` | executado contra o ambiente real |
| `VERIFIED` | observado a funcionar ponta a ponta |
| `NOT VERIFIED` | nunca observado — pode estar partido sem ninguém saber |
| `BLOCKED(on X)` | não avança; X é uma ação de dono, com nome |

O antigo marcador "Resolvido" foi removido do documento inteiro (14 ocorrências).
Era ambíguo e foi a causa direta do modo de falha que este projeto teve: código
dado como resolvido enquanto a migração de que dependia nunca tinha corrido.

### Base de dados

| Item | Estado | Evidência |
|---|---|---|
| Migração `0007_reconciliation.sql` | **APPLIED** (2026-07-26) | Confirmado pelo dono no SQL Editor do Supabase |
| As 7 tabelas em `public` | **VERIFIED** (2026-07-26) | `profiles`, `quiz_responses`, `site_settings`, `subscriptions`, `wheel_spins`, `email_log`, `admin_audit_log` confirmadas no Table Editor |
| Migrações `0002`, `0004`, `0005`, `0006` | **WRITTEN** — nunca executadas | Substituídas funcionalmente pela `0007`; ficam no repositório porque ficheiros de migração são imutáveis |
| Contas `super_admin` | **VERIFIED** (2026-07-26) | `rafaelferreira2811@gmail.com` e `jesusmatheus120@gmail.com` confirmados no Table Editor |

### Funcionalidades

| Item | Estado | Evidência |
|---|---|---|
| Roleta de desconto | **VERIFIED** (2026-07-26) | Testada ponta a ponta pelo dono |
| Fluxo do questionário (anónimo → conta) | **NOT VERIFIED** | Código escrito, dependência de BD resolvida, nunca percorrido |
| Painel de admin + log de auditoria | **NOT VERIFIED** | Idem |
| Crons de email (`weekly-email`, `abandoned-funnel`) | **NOT VERIFIED** | Escrevem em `email_log` (já existe), mas sem chave Resend não há envio real |
| Google OAuth | **NOT VERIFIED** | Configurado tarde; confirmar antes de assumir |

### Gates de qualidade (2026-07-26)

| Gate | Resultado |
|---|---|
| `npm run build` | **PASS** |
| `npx tsc --noEmit` | **PASS** |
| `npm run lint` | **FAIL** — 13 erros, todos pré-existentes, delta 0. Correção adiada por decisão do dono até existir suite de testes |
| Paridade de traduções pt/en/es | **PASS** — 1177 chaves em cada |

### Notas de navegação

- **Caminhos:** todos os caminhos deste documento foram atualizados para a
  estrutura `src/features/` introduzida no commit `ec7c216`. Os comandos `grep`
  citados como evidência histórica foram corridos contra a estrutura antiga —
  o resultado mantém-se válido, só a localização dos ficheiros mudou.
- **Graphify:** grafo reconstruído a 2026-07-26 (1036 nós, 2373 arestas,
  62 comunidades). **Não cobre** os ficheiros `.sql` das migrações nem os
  `messages/*.json` — para esses, usar sempre grep.

---

## Verificação de Estado — 2026-07-24

**Método:** re-verificação de cada finding contra o código atual (grep + leitura direta dos ficheiros/linhas citados originalmente, mais `git log` para findings onde houve commits desde 18/07). Nenhum finding antigo foi apagado — só o estado foi atualizado. Esta verificação não modificou código; as correções mecânicas aplicadas a seguir (ver secção "Correções Aplicadas — 2026-07-24" no final do documento) são tratadas à parte.

| Finding | Estado Atual | Evidência | Ação |
|---|---|---|---|
| D-1 Zero integração de IA | Continua por resolver | `grep -rn "anthropic\|ANTHROPIC_API_KEY" src/` → 0 resultados; `buildAIPayload` (`src/features/quiz/lib/buildPayload.ts:3`) nunca chamada | Nenhuma mudança |
| D-2 Respostas/email do quiz nunca guardados no servidor | Continua por resolver | 0 chamadas a `supabase`/`fetch` em `src/features/quiz/store/useQuizStore.ts`, `src/features/quiz/components/`, `src/features/quiz/lib/` | Nenhuma mudança |
| D-3 Quiz desligado da criação de conta | Continua por resolver | 0 refs a `useQuizStore`/`quiz` em `RegistoForm.tsx`/`auth/actions.ts` | Nenhuma mudança |
| D-4 Sliders inacessíveis por teclado | Continua por resolver | 0 ocorrências de `tabIndex`/`onKeyDown`/`role="slider"`/`aria-valuenow` em `src/features/quiz/components/shared/` | Nenhuma mudança |
| D-5 Testemunhos fabricados | Continua por resolver | `TestimonialsCarousel.tsx:6` mantém "Perdi 12kg em 4 meses..." / "João M." sem rótulo de exemplo | Nenhuma mudança |
| D-6 Toggles de admin sem efeito real | Continua por resolver | `proxy.ts` não lê `maintenance_mode`/`quiz_active`/`plans_page_public`; `site_settings` só referenciado em `src/features/admin/lib/*` | Nenhuma mudança |
| D-7 Schema não versionado | Continua por resolver | Só 4 migrações (`0001`–`0004`); `profiles` (base), `quiz_responses`, `subscriptions`, `site_settings` sem `CREATE TABLE` | Nenhuma mudança |
| D-8 `removeUser` depende de policy RLS não confirmada | Continua por resolver (deteção de erro já corrigida antes da auditoria original) | `src/features/admin/lib/actions.ts:64-91` idêntico; nenhuma migração cria `profiles_delete_admin` | Código de deteção de 0-linhas é pré-existente à auditoria; policy em si continua por confirmar/criar |
| D-9 Zero integração Stripe | Continua por resolver | `package.json` sem `stripe`; `Step18Paywall.tsx` `handleCheckout` só mostra toast | Nenhuma mudança |
| E-1 `queries.ts` do admin sem guarda de role | Continua por resolver | Nenhuma das 6 funções em `src/features/admin/lib/queries.ts` chama `requireAdmin()` | Nenhuma mudança |
| E-2 `promoteUser` sucesso falso | Continua por resolver | `actions.ts:152-171` sem `.select()`/verificação de linhas | Nenhuma mudança |
| E-3 Mudança de role sem confirmação | Continua por resolver | `PermissionsSection.tsx:158` `<select onChange>` dispara direto, sem `ConfirmDialog` | Nenhuma mudança |
| E-4 `getUsers`/`getSubscriptions` limitados a 200 | Continua por resolver | `.limit(200)` em `queries.ts:101,155`, sem paginação/aviso | Nenhuma mudança |
| E-5 Contador de urgência falso | Continua por resolver | `UrgencyBanner.tsx` reinicia para `START_SECONDS` sempre que chega a 0 | Nenhuma mudança |
| E-6 Páginas legais placeholder | **WRITTEN — NOT VERIFIED** | Commit `9d5b912` ("Legal Center — Termos, Privacidade e Cookies PT/EN/ES") substituiu os placeholders por conteúdo real, 950 chaves com paridade pt/en/es confirmada | Dados concretos do negócio (NIF/morada) continuam `[A PREENCHER]` em `src/features/legal/lib/business.ts`, por decisão deliberada registada no commit — não é um esquecimento |
| E-7 Links sem destino no "Método" | **APPLIED (2026-09-05)** — merged em `main` via PR #11 | Os 4 cartões-pilar passaram de `<a href="#">` a `<div>`; hover e cursor removidos | Escolhida a opção "cartão informativo" em vez de criar âncoras — criar secções por pilar exigiria conteúdo novo em 3 idiomas. Ver `docs/2026-09-05-metodo-links-mortos.md` |
| E-8 `LanguageSwitcher` duplicado em `MobileNav` | Continua por resolver | `MobileNav.tsx` mantém `FlagPT/FlagUK/FlagES` e `switchLocale` próprios | Nenhuma mudança |
| F-1 Classe Tailwind dinâmica no skeleton | Continua por resolver | `SkeletonCard.tsx:24` mantém `` `w-${w}` `` interpolado | Nenhuma mudança |
| F-2 6 datasets do admin eagerly | Continua por resolver | `admin/page.tsx:36-43` mantém `Promise.all` com as 6 queries | Nenhuma mudança |
| F-3 `ROLE_LABELS`/`formatDate` duplicados | Continua por resolver | 3 implementações de `formatDate` confirmadas | Nenhuma mudança |
| F-4 Locale `pt` fixo nos redirects do admin | Continua por resolver | `admin/page.tsx:19` `redirect('/pt/login')`; `AccessDenied.tsx:33` `href="/pt/conta"` | Nenhuma mudança |
| F-5 `BigOptionCard` sem `aria-pressed` | Continua por resolver | 0 ocorrências de `aria-pressed`/`aria-checked`/`role=` | Nenhuma mudança |
| F-6 Sem gestão de foco entre passos do quiz | Continua por resolver | 0 ocorrências de `.focus()`/`tabIndex` em `QuizShell.tsx`/`SlideWrapper.tsx` | Nenhuma mudança |
| F-7 `trackEvent` é stub | Continua por resolver | `src/features/quiz/lib/analytics.ts:12-16` só `console.debug` | Nenhuma mudança |
| F-8 Checkout Step18 é só toast | Continua por resolver | Mesma evidência de D-9 | Depende de D-9 |
| F-9 Unsubscribe muda dados num GET | Continua por resolver | `unsubscribe/page.tsx:26-32` mutação direta no render da página | Nenhuma mudança |
| F-10 Animações sem `prefers-reduced-motion` | Continua por resolver | 0 ocorrências em `globals.css` | Nenhuma mudança |
| F-11 Fonte base do body não é a de marca | Continua por resolver | `globals.css:20` `body { font-family: Arial, Helvetica, sans-serif; }` | Nenhuma mudança |
| F-12 Metadata mínima (sem SEO/OG/robots/sitemap) | Continua por resolver | Sem `alternates`/`openGraph`; sem `robots.ts`/`sitemap.ts`/`manifest.json` | Nenhuma mudança |
| G-1 Falta `role="table"`/`scope="col"` | Continua por resolver | Só `UsersSection.tsx:192` tem `role="table"`; 0 `scope="col"` | Nenhuma mudança |
| G-2 `ToggleSwitch` não desativa irmãos durante save | Continua por resolver | `pending` continua estado local só do próprio toggle | Nenhuma mudança |
| G-3 Partículas do hero sem `prefers-reduced-motion` | Continua por resolver | 0 ocorrências em `HeroParticles.tsx` | Nenhuma mudança |
| G-4 Hex de dourado inconsistente em estilo inline | Continua por resolver (âmbito real é maior do que o estimado: hex exato da paleta usado inline em 100+ locais adicionais, além dos ~28 `#D4A017`/`#D4A012` já contados) | Ver secção "Não Corrigido" do relatório final | Avaliado nesta sessão e propositadamente não corrigido — risco de regressão visual num refactor de larga escala sem verificação visual página a página |
| G-5 Comparação do segredo do cron sem `timingSafeEqual` | Continua por resolver | `abandoned-funnel/route.ts:13`, `weekly-email/route.ts:25` ainda usam `!==` direto | Nenhuma mudança |
| G-6 Vulnerabilidades `npm audit` | **Parcialmente diferente — piorou por fator externo** | `npm audit --omit=dev` agora reporta **3 vulnerabilidades HIGH** (não "2 moderate"): `next` (inclui advisory novo "Middleware/Proxy bypass ... using Turbopack and single locale"), `postcss` (herdado do Next), e novo: `sharp`. Mudança se deve a CVEs divulgadas depois de 18/07, não a alterações de código | NÃO CONFIRMADO se o advisory "Middleware/Proxy bypass... single locale" afeta especificamente o `proxy.ts` deste projeto (usa routing de locale único) — recomenda-se revisão dedicada de segurança antes do próximo deploy |

---

## A. Sumário Executivo

Black Forge tem uma fundação técnica **sólida e acima da média** nas partes que já foram construídas: autenticação (email/password, OAuth Google/Apple, OTP, recuperação de password), o sistema de conta, a roleta de desconto e a automação de emails são bem estruturados, com boas práticas de segurança (HMAC + `timingSafeEqual` no unsubscribe, RLS na maioria das tabelas, nunca expõe segredos ao cliente, zero uso de `any` em todo o TypeScript). O trabalho de sessões anteriores já corrigiu o bug crítico da roleta e redesenhou `/conta`.

Mas esta auditoria descobriu que **os dois pilares centrais do produto, tal como descritos no `CLAUDE.md`, simplesmente não existem ainda**:

1. **Não há nenhuma integração de IA.** `buildAIPayload()` monta os dados do questionário mas nunca é chamado — zero ocorrências de `anthropic`/`ANTHROPIC_API_KEY` em todo o `src/`. O ecrã de "análise" (Step16) é uma animação com temporizador fixo; o "resultado personalizado" (Step17) é interpolação de strings de tradução, não uma chamada a um modelo.
2. **Não há nenhuma integração de pagamentos.** O SDK do Stripe não está instalado; o botão de checkout (Step18) mostra um toast "brevemente"; `has_active_subscription` é um booleano manual; `cancelSubscription` no admin só escreve na base de dados, nunca chama a Stripe.

Ou seja: hoje, Black Forge é um **funil de captação de leads com questionário, conta e automação de emails** — não ainda a plataforma de treino com IA que o produto promete. Isto não é necessariamente errado para esta fase ("arranque do projeto" per `CLAUDE.md`), mas é crítico que seja tratado como facto conhecido e não como surpresa mais tarde.

Além disso, foram encontrados problemas sérios e independentes destes dois gaps:

- **Fuga de leads:** respostas do questionário e o email captado no Step15 nunca são guardados no servidor — só em `localStorage`. Um visitante que completa o questionário mas não cria conta desaparece sem deixar rasto, e mesmo quem cria conta não leva as respostas do questionário consigo (não há ligação entre o `useQuizStore` e `registar()`).
- **Acessibilidade crítica:** os sliders customizados do questionário (peso, altura, frequência, duração) não são operáveis por teclado nem por leitor de ecrã — zero `tabIndex`/`onKeyDown`/`role="slider"` em 13 componentes partilhados. Um utilizador que não usa rato fica bloqueado a meio do questionário.
- **Risco legal:** testemunhos de clientes com nome e resultados específicos ("Perdi 12kg em 4 meses") aparecem em duas páginas, mas o projeto está pré-lançamento — se não correspondem a clientes reais, isto é uma prática de marketing enganosa sob a legislação de proteção do consumidor da UE.
- **Controlos de admin que não fazem nada:** os toggles "Modo de manutenção", "Questionário ativo" e "Registos abertos" no painel de admin escrevem na base de dados mas nenhuma rota da aplicação alguma vez os lê — são um falso "kill switch".
- **Schema não versionado:** as tabelas `profiles` (base), `quiz_responses`, `subscriptions` e `site_settings`, e os triggers de criação de conta, existem só no painel do Supabase — não há nenhuma migração no repositório que as recrie. Se o projeto Supabase for perdido ou for preciso montar um segundo ambiente, não há como reconstruir o schema a partir deste código.

Nada disto bloqueia o desenvolvimento continuar, mas a ordem de prioridades deve refletir isto: antes de mais contas reais serem criadas, corrigir a fuga de leads e a acessibilidade dos sliders; antes do site correr tráfego real, remover/corrigir os testemunhos e o temporizador de urgência falso; e a integração de IA + Stripe são, sem surpresa, o trabalho maior e mais importante que falta.

---

## B. Visão Geral da Arquitetura

**Stack confirmada:** Next.js 16.2.9 (App Router, Turbopack), React 19.2.4, TypeScript strict (zero `any` em todo o repo — um sinal de qualidade acima da média), Tailwind v4, Framer Motion 12, next-intl 4 (pt/en/es, `localePrefix: "always"`), Supabase (`@supabase/ssr` + `@supabase/supabase-js`), Resend para email, Zustand para o estado do questionário.

**Routing:** `proxy.ts` (não `middleware.ts`, conforme a convenção do projeto) faz três coisas: (1) na raiz `/`, decide entre a página de escolha de idioma e um redirect por cookie; (2) para `/admin`, salta o `intlMiddleware` e só refresca a sessão; (3) para todas as rotas com locale, aplica `next-intl` e protege `/conta` (exige sessão) e `/login`+`/registo` (exige ausência de sessão).

**Autenticação:** Supabase Auth com `getClaims()` (validação local do JWT) no servidor — nunca `getSession()`, conforme o comentário no próprio código. Suporta email/password, Google/Apple OAuth, verificação por código OTP de 6 dígitos, e recuperação de password. Mapeamento de erros do Supabase para chaves de tradução centralizado em `src/features/auth/lib/errors.ts` — nunca mostra `error.message` cru.

**Camada de dados:** três clientes Supabase distintos e bem separados — `client.ts` (browser), `server.ts` (Server Components/Actions, com cookies), `admin.ts` (service role, ignora RLS, só para crons/rotas sem sessão). Fronteira client/server está limpa: nenhum componente `"use client"` importa segredos de servidor.

**Fluxo do produto real hoje:** Landing → Questionário (18 passos, Zustand + localStorage) → Registo/Login (Supabase Auth) → `/conta` (perfil, roleta de desconto, preferências, placeholder de progresso) → emails automáticos (semanal, funil abandonado, resultado da roleta). **Não existe** ainda: geração de plano por IA, pagamento real, dashboard de treino, chat de IA, ecrã de progresso com dados reais — todos mencionados no `CLAUDE.md` como parte do produto.

**Admin:** painel próprio em `/admin` (fora do `[locale]`), com secções de dashboard, utilizadores, subscrições, questionário, permissões e definições. Autorização feita por `requireAdmin()`/`requireSuperAdmin()` dentro de cada Server Action, mas **não** dentro das queries de leitura (ver D-4).

---

## C. Mapa de Dependências

Agrupado pelos termos pedidos, com onde cada conceito vive no código:

| Conceito | Onde vive |
|---|---|
| **auth** | `src/features/auth/lib/{actions,actionState,errors,password,useCooldown}.ts`, `src/features/auth/components/*`, `app/[locale]/{login,registo,recuperar-password,redefinir-password,verificar-email}/*`, `app/auth/callback/route.ts`, `proxy.ts` |
| **account** | `app/[locale]/conta/page.tsx`, `src/features/conta/components/*`, `src/features/conta/lib/actions.ts` |
| **admin** | `app/admin/*`, `src/features/admin/components/*`, `src/features/admin/lib/{actions,queries,types}.ts` |
| **profile** | tabela `profiles` (não versionada), lida/escrita em `auth/actions.ts`, `account/actions.ts`, `admin/*`, `wheel/spin/route.ts`, `Navbar.tsx`, todos os crons |
| **wheel / spin / roulette** | `src/features/wheel/components/*`, `src/features/wheel/lib/{config,pickOutcome,code,rateLimit,queries}.ts`, `app/api/wheel/spin/route.ts`, migração `0004_wheel_spins.sql` |
| **discount / coupon / voucher** | `wheel_spins.code`, `discountOffer.ts` (`ABANDONED_FUNNEL_PROMO_CODE` fixo — `[CONFIRMAR quando Stripe existir]`), `profiles.discount_offer_sent_at` |
| **gdpr / marketing / consent** | migração `0001_marketing_consent.sql`, `src/features/conta/components/ConsentimentoToggle.tsx`, `src/features/conta/lib/actions.ts`, `app/[locale]/unsubscribe/page.tsx`, `src/lib/email/unsubscribeToken.ts` |
| **stripe** | **não instalado.** Só comentários `[CONFIRMAR quando Stripe existir]` em 3 ficheiros e `profiles.has_active_subscription` (booleano manual) |
| **resend** | `src/lib/email/client.ts` (wrapper único `sendEmail()`), `src/lib/email/templates/*`, `api/cron/*` |
| **google / oauth** | `src/features/auth/lib/actions.ts` (`iniciarOAuth`), `src/features/auth/lib/oauth.ts` (`isOAuthOnlyUser`), `src/features/auth/components/SocialAuthButtons.tsx` |
| **otp** | `verificarCodigoEmail`/`verificarCodigoRecuperacao` em `auth/actions.ts`, `src/features/auth/components/OtpCodeInput.tsx` |
| **server action** | `"use server"` em `lib/{auth,account,admin}/actions.ts` |
| **supabase** | `src/lib/supabase/{client,server,admin,proxy}.ts`; migrações em `supabase/migrations/0001`–`0004` |

**Descoberta relevante ao mapa:** `buildAIPayload()` (em `src/features/quiz/lib/buildPayload.ts`) e a tabela `quiz_responses` (usada pelo cron do funil abandonado) são os dois únicos pontos onde "IA" e "questionário completo" deviam encontrar-se — e não encontram. Não há nenhuma rota `/api/plan` ou equivalente.

---

## D. Problemas Críticos

### D-1. Zero integração de IA — o produto central não existe
**Severity:** Critical · **Priority:** P0 · **Category:** Architecture
**File:** `src/features/quiz/lib/buildPayload.ts` (função `buildAIPayload`, nunca chamada); `src/features/quiz/components/steps/Step16Analise.tsx:1-117`; `src/features/quiz/components/steps/Step17Resultado.tsx:1-291`
**Description:** `buildAIPayload()` monta os dados do questionário num formato pronto para um LLM, mas grep completo ao repositório por `buildAIPayload`, `anthropic`, `ANTHROPIC_API_KEY` só encontra a própria definição da função — nunca é invocada. Step16 ("A preparar…") é um temporizador fixo de 5200ms com uma lista de mensagens (`ITEM_DELAYS`), sem nenhuma chamada de rede. Step17 ("resultado") calcula um "score de prontidão" com uma fórmula aritmética local (`commitmentScore*0.5 + frequencyScore*0.5`) e preenche texto a partir de chaves de tradução por resposta — não é gerado por IA.
**Impact:** A funcionalidade central do produto, tal como definida no `CLAUDE.md` ("IA que gera planos de treino personalizados"), não existe. Todo o funil de vendas promete algo que o produto ainda não entrega.
**Recommended solution:** Construir a rota `/api/plan` (ou similar) que chama a API da Anthropic com `AIPayload`, e ligar o resultado real a Step16/Step17 antes de expor a qualquer utilizador real.
**Estimated effort:** L (vários dias)

### D-2. Respostas do questionário e email nunca são guardados no servidor
**Severity:** Critical · **Priority:** P0 · **Category:** Bug / Architecture
**File:** `src/features/quiz/store/useQuizStore.ts` (todo o ficheiro); `src/features/quiz/components/steps/Step15Email.tsx:22-40`
**Description:** `useQuizStore` persiste só em `localStorage` (confirmado — nenhuma chamada a `supabase`/`fetch` em todo `store/`, `src/features/quiz/components/`, `src/features/quiz/lib/`). Step15 captura o email do lead e chama `trackEvent('email_submitted', ...)`, que é `console.debug` (ver D-15) — não há inserção na base de dados.
**Impact:** Qualquer visitante que complete o questionário (mesmo até ao paywall) mas não crie conta é um **lead completamente perdido** — sem email, sem respostas, sem histórico. Isto também significa que o cron do funil abandonado (que só atua sobre `profiles` com conta) nunca alcança estes visitantes.
**Recommended solution:** Persistir as respostas + email assim que o Step15 é submetido, numa tabela nova (ex: `quiz_leads`), independente de haver conta.
**Estimated effort:** M

### D-3. Respostas do questionário desligadas da criação de conta
**Severity:** Critical · **Priority:** P0 · **Category:** Architecture
**File:** `src/app/[locale]/registo/RegistoForm.tsx` (todo o ficheiro); `src/features/auth/lib/actions.ts` (`registar()`)
**Description:** `RegistoForm` nunca lê `useQuizStore`; `registar()` nunca recebe nem grava nenhuma resposta do questionário. Não há campo oculto, nem parâmetro de server action, nada a ligar a sessão do questionário à conta criada.
**Impact:** Um utilizador que faz o questionário completo, vê um "resultado personalizado", e depois regista-se, fica com uma conta **sem plano e sem respostas guardadas** — o funil promete algo que a camada de conta nunca entrega.
**Recommended solution:** No checkout do Step18 (ou na criação de conta), submeter o payload completo das respostas ligado ao `user.id` recém-criado.
**Estimated effort:** M

### D-4. Sliders do questionário são 100% inacessíveis por teclado/leitor de ecrã
**Severity:** Critical · **Priority:** P0 · **Category:** Accessibility
**File:** `src/features/quiz/components/shared/ContinuousSlider.tsx:70-87` (e por extensão `DiscreteSlider.tsx`, `ScaleSelector.tsx` — mesmo padrão)
**Description:** A track do slider é uma `<div>` simples controlada só por `onPointerDown`/`onPointerMove`. Sem `tabIndex`, `onKeyDown`, `role="slider"`, ou `aria-valuenow/min/max/label`. Grep a todos os 13 componentes partilhados do questionário por `tabIndex|onKeyDown|role="slider"|aria-valuenow` devolve **zero ocorrências**.
**Impact:** Um utilizador que só usa teclado ou leitor de ecrã não consegue definir peso/altura/frequência/duração — fica bloqueado a meio do questionário. Falha total de WCAG 2.1 SC 2.1.1 (Keyboard) e 4.1.2 (Name, Role, Value).
**Recommended solution:** Reconstruir como `<input type="range">` nativo estilizado para bater certo com o design, ou adicionar o padrão ARIA completo de slider com handlers de teclado (setas, Home/End, PageUp/Down).
**Estimated effort:** M

### D-5. Testemunhos de clientes fabricados apresentados como reais
**Severity:** Critical · **Priority:** P0 · **Category:** Business/Legal risk
**File:** `components/landing/TestimonialsCarousel.tsx:5-27`; `components/landing/PlanosPage.tsx` (chaves `t1`/`t2`/`t3`); `messages/*.json`
**Description:** Segundo o `CLAUDE.md`, o projeto está em "arranque". `TestimonialsCarousel` e a página de planos atribuem resultados específicos em primeira pessoa ("Perdi 12kg em 4 meses…") a pessoas nomeadas ("João M.") com 5 estrelas, sem qualquer aviso de "exemplo ilustrativo".
**Impact:** Se não correspondem a clientes reais, isto cai nas práticas comerciais desleais listadas na Diretiva de Práticas Comerciais Desleais da UE (testemunhos falsos são uma prática "sempre proibida" — não depende de intenção). Risco legal real assim que o site tiver tráfego público, não só uma questão de UX.
**Recommended solution:** Substituir por testemunhos reais assim que existirem, ou rotular claramente como exemplo/ilustrativo até lá.
**Estimated effort:** S (decisão de conteúdo, não de código)

### D-6. Toggles do admin ("modo de manutenção", "questionário ativo", etc.) não têm nenhum efeito real
**Severity:** Critical · **Priority:** P0 · **Category:** Bug / Architecture
**File:** `src/features/admin/components/sections/{DashboardSection,SettingsSection}.tsx`; `proxy.ts` (todo o ficheiro, para confirmar ausência)
**Description:** `banner_active`, `quiz_active`, `plans_page_public`, `maintenance_mode`, `new_registrations` só são referenciados dentro de `src/features/admin/lib/*` e das duas secções de admin (confirmado por grep a `site_settings` em todo o `src/`). Ativar "Modo de manutenção" no painel atualiza a base de dados e mostra um toast de sucesso, mas não tem qualquer efeito — `proxy.ts` nunca verifica `maintenance_mode`, `/questionario` nunca verifica `quiz_active`, `/planos` nunca verifica `plans_page_public`.
**Impact:** O admin acredita que tem um "kill switch" de emergência e não tem. Numa situação real (precisar de ativar modo de manutenção às pressas) este controlo não faz nada.
**Recommended solution:** Ligar estes valores ao `proxy.ts` (com uma camada de cache em memória/edge, para não consultar a base de dados em cada pedido), ou remover/relabelizar os toggles como "ainda não ligados" até serem implementados.
**Estimated effort:** M (meio dia, incluindo a camada de cache necessária)

### D-7. Schema não versionado: `profiles` (base), `quiz_responses`, `subscriptions`, `site_settings`
**Severity:** Critical · **Priority:** P0 · **Category:** Architecture / Technical Debt
**File:** `supabase/migrations/` (ficheiros em falta); referenciado em `src/features/admin/lib/*`, `api/cron/abandoned-funnel/route.ts`
**Description:** Só existem 4 migrações no repositório (`0001` a `0004`), cobrindo apenas colunas adicionadas a `profiles` (consentimento, locale, funil) e as tabelas `wheel_spins`/`email_log`. A tabela `profiles` em si (incluindo colunas `role`, `status`, `avatar_url`, `email`, `full_name` e o trigger `handle_new_user` que a povoa no signup), e as tabelas `quiz_responses` e `subscriptions` e `site_settings`, foram criadas diretamente no painel do Supabase e não têm nenhum ficheiro de migração correspondente.
**Impact:** Este repositório não pode, sozinho, recriar um segundo ambiente (staging, nova máquina de developer, ou recuperação de desastre). Não há como rever as políticas de RLS destas tabelas só pelo código.
**Recommended solution:** Extrair o schema atual diretamente do Supabase (`supabase db dump` ou exportação manual do SQL Editor) e committar como uma migração de baseline `0000_baseline.sql`. **Não** reconstruir este SQL só por inferência do código (ver secção K) — arrisca omitir constraints/índices/triggers reais que já existem em produção.
**Estimated effort:** M (2-4h, sobretudo dump + limpeza)

### D-8. `removeUser` depende de uma política de RLS que o próprio código admite não estar confirmada
**Severity:** Critical · **Priority:** P0 · **Category:** Security / Bug
**File:** `src/features/admin/lib/actions.ts:64-91`
**Description:** O comentário no código diz literalmente que a remoção depende de uma política `profiles_delete_admin` cuja existência não está confirmada. A correção de uma sessão anterior já faz o código rebentar corretamente quando 0 linhas são apagadas (em vez de reportar sucesso falso), mas isto significa que a funcionalidade "Remover utilizador" pode estar **atualmente não-funcional em produção** se essa política nunca foi criada no Supabase.
**Impact:** Admin tenta remover um utilizador e recebe um erro visível (comportamento correto agora), mas a funcionalidade continua bloqueada até a política ser confirmada/criada.
**Recommended solution:** Confirmar/criar a política `profiles_delete_admin` (usando verificação de role via função security-definer, já que policies de RLS não podem chamar o admin client) na migração de baseline do D-7.
**Estimated effort:** S (escrever + aplicar 1 política, verificar)

### D-9. Zero integração de pagamentos — Stripe não está instalado
**Severity:** Critical · **Priority:** P0 · **Category:** Architecture
**File:** `package.json` (sem `stripe` nas dependências); `src/features/quiz/components/steps/Step18Paywall.tsx:129-133,259-272`; `src/features/admin/lib/actions.ts` (`cancelSubscription`, ~L137-150)
**Description:** Não existe nenhum pacote Stripe instalado, nenhuma variável `STRIPE_SECRET_KEY` usada em código, nenhuma rota de checkout ou webhook. O botão de checkout no Step18 mostra um toast "pagamentos em breve" durante 3.5s. No admin, `cancelSubscription` só atualiza uma linha na base de dados — nunca chama a API da Stripe.
**Impact:** Não existe nenhum caminho real de questionário → pagamento → subscrição ativa. `has_active_subscription` é hoje um booleano gerido manualmente, sem nenhuma fonte de verdade automática.
**Recommended solution:** Instalar o SDK da Stripe, criar Checkout Session no Step18, webhook para atualizar `has_active_subscription`/`subscriptions`, e reescrever `cancelSubscription` para chamar a API da Stripe (o webhook deve ser a fonte de verdade, não a escrita direta na BD).
**Estimated effort:** L (vários dias)

---

## E. Problemas de Alta Prioridade

### E-1. `queries.ts` do admin nunca verifica o role — depende só de convenção
**Severity:** High · **Priority:** P1 · **Category:** Security
**File:** `src/features/admin/lib/queries.ts` (todas as funções, L35-273)
**Description:** Todas as funções em `actions.ts` chamam `requireAdmin()`/`requireSuperAdmin()` antes de tocar em dados. Nenhuma função de leitura em `queries.ts` (`getUsers`, `getSubscriptions`, `getSiteSettings`, `getQuizStats`, `getAdminUsers`, `getDashboardStats`) o faz — dependem inteiramente de quem as chama (`app/admin/page.tsx`) já ter verificado o role.
**Impact:** Se uma futura rota/action importar estas funções sem repetir a verificação (erro fácil de cometer — parecem queries genéricas seguras), expõe email, nome, valor de subscrição e respostas do questionário de todos os utilizadores a um não-admin.
**Recommended solution:** Adicionar a mesma guarda `requireAdmin()` no início de cada função de `queries.ts`, replicando o padrão de `actions.ts`.
**Estimated effort:** S (1-2h)

### E-2. `promoteUser` reporta sucesso falso quando o email não corresponde a nenhuma linha
**Severity:** High · **Priority:** P1 · **Category:** Bug
**File:** `src/features/admin/lib/actions.ts:152-171`
**Description:** `.update({role}).eq('email', ...)` com zero linhas correspondentes não gera erro — ao contrário de `removeUser` (L70-78), não há aqui `.select()` + verificação de 0 linhas.
**Impact:** Um super admin que promove um email com erro de escrita (typo) ou que ainda não tem conta recebe um toast verde de sucesso, mas nada mudou na base de dados — confusão de suporte mais tarde ("mas eu promovi-o!").
**Recommended solution:** Aplicar o mesmo padrão `.select('id')` + verificação de tamanho usado em `removeUser`.
**Estimated effort:** S (30 min)

### E-3. Mudança de role sem confirmação, ao contrário de todas as outras ações destrutivas
**Severity:** High · **Priority:** P1 · **Category:** UX / Security
**File:** `src/features/admin/components/sections/PermissionsSection.tsx:155-166`
**Description:** Suspender, remover e revogar passam todos por `ConfirmDialog`. Mudar o role de um utilizador via `<select onChange={...}>` dispara imediatamente sem confirmação nenhuma.
**Impact:** Um clique errado num trackpad concede/revoga instantaneamente `admin`/`super_admin`, sem nenhum passo de anulação visível (só um toast).
**Recommended solution:** Passar a mudança do select por `ConfirmDialog` antes de chamar `updateUserRole`, consistente com o resto da secção.
**Estimated effort:** S (1h)

### E-4. `getUsers`/`getSubscriptions` limitados a 200 linhas sem indicação de que há mais
**Severity:** High · **Priority:** P1 · **Category:** Bug / Architecture
**File:** `src/features/admin/lib/queries.ts:100-101,155`; consumido por `UsersSection.tsx`, `SubscriptionsSection.tsx`
**Description:** A pesquisa/filtro no lado do cliente em `UsersSection` opera só sobre as 200 linhas já truncadas pelo servidor. Passado esse limite, um admin a procurar um utilizador específico recebe "não encontrado" sem indicação de que a lista está incompleta.
**Impact:** Bug silencioso de dados escondidos que piora à medida que a base de utilizadores cresce — diretamente relevante já que este é um produto cujo objetivo é crescer utilizadores.
**Recommended solution:** Mover a pesquisa/filtro para o servidor (query paginada com `ilike` no email/nome) em vez de trazer 200 e filtrar no cliente.
**Estimated effort:** M (meio dia)

### E-5. Contador de urgência falso que nunca expira (dark pattern)
**Severity:** High · **Priority:** P1 · **Category:** UX
**File:** `components/landing/UrgencyBanner.tsx:67-76`
**Description:** `START_SECONDS = 15*60`; o handler do intervalo faz `prev <= 0 ? START_SECONDS : prev - 1` — o contador reinicia silenciosamente para 15:00 para sempre, para todos os visitantes, sempre.
**Impact:** Padrão de urgência manipulador clássico; se um utilizador reparar (atualiza a página, o contador volta a 15:00), destrói a confiança — o tipo de dark pattern cada vez mais sinalizado por reguladores.
**Recommended solution:** Implementar um contador real (com âmbito de sessão ou de conta) ligado a uma oferta que expira de facto, ou remover.
**Estimated effort:** S

### E-6. Páginas legais são placeholders enquanto o site já recolhe consentimento/PII
**Severity:** High · **Priority:** P1 · **Category:** Technical Debt / Legal
**File:** `src/app/[locale]/termos/page.tsx:8-25`, `privacidade/page.tsx:8-25`
**Description:** Ambas as páginas mostram literalmente "Esta página está em preparação...". O registo já exige aceitação destes Termos/Política via checkbox obrigatório (`RegistoForm.tsx:73-80`).
**Impact:** O fluxo de registo vincula legalmente o utilizador a conteúdo que ainda não existe.
**Recommended solution:** Conteúdo legal real antes de permitir registos reais.
**Estimated effort:** M (conteúdo, não só código)

### E-7. Links sem destino na secção "Método" da landing page
**Severity:** High · **Priority:** P2 · **Category:** Bug
**File:** `src/app/[locale]/page.tsx:598-601`
**Description:** Os 4 cartões-pilar do método (`calistenia.jpg`, `forca.jpg`, etc.) são `<a href="#">` — não vão a lado nenhum.
**Impact:** Utilizador clica num cartão aparentemente interativo e volta ao topo da mesma página sem feedback — parece quebrado.
**Recommended solution:** Ligar a secções âncora reais, ou remover a interatividade/hover se de facto não há destino ainda.
**Estimated effort:** S
**Estado (2026-09-05): `APPLIED`.** Resolvido pela segunda via — os cartões
deixaram de ser links e passaram a cartões informativos estáticos. Merged em
`main` no PR #11 (commit `4bd6a76`). Verificação visual da landing feita pelo
dono a 2026-09-05. Ver `docs/2026-09-05-metodo-links-mortos.md`.

### E-8. `LanguageSwitcher` duplicado byte-a-byte em `MobileNav`
**Severity:** High · **Priority:** P2 · **Category:** Refactor / Technical Debt
**File:** `components/landing/MobileNav.tsx:7-48,222-254`
**Description:** `MobileNav` reimplementa `FlagPT`/`FlagUK`/`FlagES` e a lógica de `switchLocale`/cookie palavra por palavra em vez de reutilizar `src/components/ui/LanguageSwitcher.tsx` (mesmas flags, mesma lógica).
**Impact:** Duas fontes de verdade para troca de idioma; uma mudança futura (adicionar um idioma) tem de ser feita duas vezes ou diverge silenciosamente.
**Recommended solution:** Extrair um componente/hook partilhado `LocaleOptions`, agnóstico de layout, usado por ambos.
**Estimated effort:** S

---

## F. Problemas de Prioridade Média

### F-1. Classe Tailwind dinâmica nunca gera CSS real — skeleton perde as barras de largura
**Severity:** Medium · **Priority:** P2 · **Category:** Bug
**File:** `src/features/admin/components/SkeletonCard.tsx:23-25`
**Description:** `` className={`h-3 w-${w} rounded ...`} `` — o compilador do Tailwind escaneia tokens literais; uma classe interpolada por template literal nunca é detetada, por isso `w-40`/`w-24`/`w-20`/`w-16` nunca são geradas no CSS final.
**Impact:** Cosmético (skeleton de loading), mas um bug de correção real e fácil de corrigir.
**Recommended solution:** Substituir por um mapa de classes literais ou 4 `<div>`s explícitas.
**Estimated effort:** S (15 min)

### F-2. Todos os 6 datasets do admin são pedidos eagerly em cada load de `/admin`
**Severity:** Medium · **Priority:** P2 · **Category:** Performance
**File:** `src/app/admin/page.tsx:37-45`
**Description:** `AdminDashboard` só mostra uma secção de início, mas `page.tsx` busca utilizadores, subscrições, estatísticas do questionário, definições e admins antecipadamente via um `Promise.all` grande; `activeSection` é `useState` local, não um parâmetro de URL.
**Impact:** Cada load do admin paga o custo total das 6 secções; vai piorar com o crescimento de `subscriptions`/`profiles`. Também não há deep-link para uma secção específica.
**Recommended solution:** Buscar por secção sob pedido, ou pelo menos mover `activeSection` para a URL (`?tab=users`).
**Estimated effort:** M (meio dia a 1 dia)

### F-3. Constantes e helpers duplicados no admin
**Severity:** Medium · **Priority:** P2 · **Category:** Technical Debt / Refactor
**File:** `ROLE_LABELS` em `AdminSidebar.tsx:72-77` e `AdminTopBar.tsx:12-17`; `formatDate` em `UserModal.tsx:20-25`, `UsersSection.tsx:21-28` e reimplementado ligeiramente diferente em `SubscriptionsSection.tsx:16-21`
**Description:** Três sítios a atualizar se um label de role ou formato de data mudar; já há divergência visível.
**Impact:** Risco de inconsistência a crescer.
**Recommended solution:** Extrair `ROLE_LABELS` para `src/features/admin/lib/types.ts` (ou novo `constants.ts`) e `formatDate` para `src/features/admin/lib/format.ts`.
**Estimated effort:** S (1h)

### F-4. Locale `pt` fixo nos redirects do admin, ignorando o sistema de i18n
**Severity:** Medium · **Priority:** P2 · **Category:** UX / Bug
**File:** `src/app/admin/page.tsx:20` (`redirect('/pt/login')`); `src/features/admin/components/AccessDenied.tsx:33` (`href="/pt/conta"`)
**Description:** Toda a restante rota protegida (`proxy.ts`, `conta/page.tsx`) redireciona usando o locale atual; o admin força sempre português.
**Impact:** Um admin EN/ES sem acesso ou com sessão terminada acaba numa página em português.
**Recommended solution:** Ler o cookie `NEXT_LOCALE` (mesmo padrão do tratamento da raiz em `proxy.ts`); usar `next/link` em vez de `<a>` (também resolve o erro de ESLint `no-html-link-for-pages` já existente nessa linha).
**Estimated effort:** S (1h)

### F-5. Seleção do `BigOptionCard` não é exposta a tecnologia assistiva
**Severity:** Medium · **Priority:** P2 · **Category:** Accessibility
**File:** `src/features/quiz/components/shared/BigOptionCard.tsx:16-29`
**Description:** A seleção só é transmitida por cor de borda/fundo + um `<span>` de visto dentro do botão; sem `aria-pressed` ou `aria-checked`.
**Impact:** Utilizadores de leitor de ecrã a navegar por Tab não conseguem saber qual opção está atualmente selecionada.
**Recommended solution:** Adicionar `aria-pressed={selected}` (ou converter o grupo para `role="radiogroup"`/`radio` se só uma opção pode ser selecionada).
**Estimated effort:** S

### F-6. Sem gestão de foco nas transições entre passos do questionário
**Severity:** Medium · **Priority:** P2 · **Category:** Accessibility
**File:** `src/features/quiz/components/QuizShell.tsx`; `src/features/quiz/components/shared/SlideWrapper.tsx`
**Description:** Nenhum dos dois move o foco para o título/primeiro controlo do novo passo depois de `nextStep()`/`prevStep()`. O foco fica onde estava (muitas vezes um botão agora invisível).
**Impact:** Utilizadores de leitor de ecrã e teclado não recebem nenhum anúncio de que o "ecrã" mudou dentro deste fluxo tipo SPA.
**Recommended solution:** Ao mudar de passo, focar programaticamente o `<h1>`/título do passo (`tabIndex={-1}` + `.focus()`).
**Estimated effort:** S

### F-7. `trackEvent` é um stub — zero analytics real em todo o funil
**Severity:** Medium · **Priority:** P2 · **Category:** Technical Debt
**File:** `src/features/quiz/lib/analytics.ts:12-16`
**Description:** Toda chamada `trackEvent(...)` em todos os 18 passos faz só `console.debug`.
**Impact:** Sem visibilidade sobre onde os utilizadores abandonam o questionário, nem taxa de conversão — a instrumentação mais importante para um produto de funil está totalmente ausente.
**Recommended solution:** Ligar a um provedor real (o próprio comentário já sugere Vercel Analytics ou PostHog) antes do lançamento.
**Estimated effort:** S-M

### F-8. Popup de "checkout" no Step18 é só um toast (gap já documentado, mas por acompanhar)
**Severity:** Medium · **Priority:** P2 · **Category:** Incomplete Feature
**File:** `src/features/quiz/components/steps/Step18Paywall.tsx:129-133,259-272`
**Description:** `handleCheckout` mostra um toast "pagamentos em breve" durante 3.5s. Consistente com o Stripe não estar ligado (ver D-9) — sinalizado aqui para não ser esquecido como item de acompanhamento isolado.
**Impact:** Não há caminho de conclusão do questionário até pagamento/subscrição real.
**Recommended solution:** Ligar ao Checkout real da Stripe assim que o D-9 for implementado.
**Estimated effort:** L (depende do trabalho de Stripe)

### F-9. Link de unsubscribe faz a alteração num pedido GET (renderização de página)
**Severity:** Medium · **Priority:** P2 · **Category:** Bug
**File:** `src/app/[locale]/unsubscribe/page.tsx:27-34`
**Description:** A página, ao ser renderizada (um simples `GET` de navegação), já faz `update({ marketing_consent: false })` diretamente — não há um passo de confirmação nem um método diferente de `GET`.
**Impact:** Scanners de segurança de email corporativo, pré-carregamento de links do Outlook Safe Links, ou alguns clientes de email que pré-buscam links podem desativar o consentimento de marketing de um utilizador só por "visitarem" o link para o escanear, sem o utilizador nunca ter clicado de facto.
**Recommended solution:** Mostrar um ecrã de confirmação com um botão (ação que só executa a mutação num `POST`/Server Action acionado por clique), em vez de executar a mutação no render da página.
**Estimated effort:** S

### F-10. Nenhuma animação em `globals.css` respeita `prefers-reduced-motion`
**Severity:** Medium · **Priority:** P2 · **Category:** Accessibility
**File:** `src/app/globals.css` (todas as `@keyframes`, incl. `forge-title-glow`, `forge-stat-pulse`, `forge-scroll-bounce` — todas com `infinite`)
**Description:** Nenhuma das animações CSS globais (usadas na landing page: brilho do título, pulsar de estatísticas, indicador de scroll) tem uma media query `@media (prefers-reduced-motion: reduce)` a desativá-las ou pará-las.
**Impact:** Utilizadores com sensibilidade a movimento não têm as suas preferências do sistema respeitadas; várias destas animações correm `infinite` sem controlo de pausa, o que também toca no requisito WCAG 2.2.2 (Pause, Stop, Hide) para conteúdo que se atualiza automaticamente por mais de 5 segundos.
**Recommended solution:** Adicionar um bloco `@media (prefers-reduced-motion: reduce) { animation: none !important; }` cobrindo estas classes.
**Estimated effort:** S

### F-11. Fonte base do body não é a tipografia de marca definida
**Severity:** Medium · **Priority:** P2 · **Category:** UI
**File:** `src/app/globals.css:17-21` (`body { font-family: Arial, Helvetica, sans-serif; }`)
**Description:** O `CLAUDE.md`/identidade de marca define "Barlow Condensed" como tipografia. As variáveis de fonte (`--font-barlow-condensed`, `--font-barlow`) estão carregadas em `layout.tsx` mas só são aplicadas seletivamente via `style` inline nalguns componentes (Navbar, títulos específicos) — nunca como fonte base do `body`.
**Impact:** A maior parte do texto no site usa Arial/Helvetica por omissão, não a tipografia de marca — inconsistência visual espalhada.
**Recommended solution:** Aplicar `var(--font-barlow), sans-serif` (ou `--font-barlow-condensed` para títulos) como fonte base no `body`, em vez de depender de overrides inline pontuais.
**Estimated effort:** S-M (mudança simples, mas requer verificar visualmente todas as páginas depois)

### F-12. Metadata mínima — sem SEO multi-idioma, OG tags, robots.txt ou sitemap
**Severity:** Medium · **Priority:** P2 · **Category:** UX (SEO)
**File:** `src/app/layout.tsx:17-20`; `public/` (ficheiros em falta)
**Description:** `metadata` só define `title`/`description` genéricos, sem `alternates.languages` (hreflang para pt/en/es), sem `openGraph`/`twitter`, sem `metadataBase`. Não existe `robots.txt`, `sitemap.xml`, nem `manifest.json` em `public/`.
**Impact:** Motores de busca não recebem sinais de idioma alternativo (risco de conteúdo duplicado entre `/pt`, `/en`, `/es`); partilhas em redes sociais não têm preview; sem sitemap, indexação inicial é mais lenta.
**Recommended solution:** Adicionar `alternates.languages`, Open Graph/Twitter cards, gerar `sitemap.xml`/`robots.txt` via `app/sitemap.ts`/`app/robots.ts` do Next.js.
**Estimated effort:** S-M

---

## G. Problemas de Baixa Prioridade

### G-1. Falta `role="table"` consistente e `scope="col"` nas tabelas do admin
**Severity:** Low · **Priority:** P3 · **Category:** Accessibility
**File:** `src/features/admin/components/sections/SubscriptionsSection.tsx`, `UsersSection.tsx`
**Description:** `role="table"` presente só numa das duas; nenhum `<th>` tem `scope="col"`.
**Recommended solution:** Uniformizar `role="table"` e adicionar `scope="col"` em todos os cabeçalhos.
**Estimated effort:** S

### G-2. `ToggleSwitch` não desativa toggles irmãos durante um save pendente
**Severity:** Low · **Priority:** P3 · **Category:** UX
**File:** `src/features/admin/components/ToggleSwitch.tsx`
**Description:** Risco baixo de race condition se um admin clicar rapidamente em dois toggles.
**Recommended solution:** Desativar os restantes toggles da secção enquanto um pedido está pendente.
**Estimated effort:** S

### G-3. Camadas de partículas sempre ativas no hero, sem `prefers-reduced-motion`
**Severity:** Low · **Priority:** P3 · **Category:** Performance
**File:** `components/landing/HeroParticles.tsx`
**Description:** 30 elementos animados individualmente (10 faíscas + 6 poeira + 4 brasas), várias com animações CSS infinitas, renderizados incondicionalmente em todo o load da landing page.
**Impact:** Trabalho contínuo de composição em telemóveis fracos; consome bateria.
**Recommended solution:** Respeitar `prefers-reduced-motion`; considerar reduzir a contagem de partículas em ecrãs estreitos.
**Estimated effort:** S

### G-4. Estilo inline repetido em todas as páginas de marketing, com hex de dourado inconsistente
**Severity:** Low · **Priority:** P3 · **Category:** Refactor
**File:** `PlanosPage.tsx`, `StoriesPage.tsx`, `FAQPage.tsx`, `HowItWorksPage.tsx`
**Description:** Cores/gradientes/fontes hardcoded como `style={{ color: '#D4A017', ... }}` em quase todos os elementos em vez dos tokens Tailwind já existentes (`text-dourado`). Além disso, estas páginas usam `#D4A017`/`#D4A012`, ligeiramente diferentes do token real `#D4A12A` (`--color-dourado` em `globals.css`).
**Impact:** Um ajuste de cor de marca exige find-and-replace em milhares de estilos inline em vez de uma variável CSS; os hex quase-iguais são eles próprios uma inconsistência subtil.
**Recommended solution:** Migrar estas páginas para os tokens Tailwind do tema.
**Estimated effort:** L (refactor mecânico grande, baixa urgência)

### G-5. Comparação do segredo do cron sem `timingSafeEqual`
**Severity:** Low · **Priority:** P3 · **Category:** Security
**File:** `src/app/api/cron/abandoned-funnel/route.ts:13`, `weekly-email/route.ts:25`
**Description:** `authHeader !== \`Bearer ${process.env.CRON_SECRET}\`` é uma comparação de string normal, não constant-time.
**Impact:** Teoricamente suscetível a um ataque de timing, mas de exploração impraticável dado o comprimento/entropia do segredo gerado (`openssl rand -hex 32`). Risco muito baixo, mas o padrão `timingSafeEqual` já existe no próprio repo (`unsubscribeToken.ts`) e seria consistente reutilizá-lo aqui.
**Recommended solution:** Usar `crypto.timingSafeEqual` (mesmo padrão de `verifyUnsubscribeToken`).
**Estimated effort:** S

### G-6. Duas vulnerabilidades moderadas do `npm audit` (PostCSS, via dependência interna do Next)
**Severity:** Low · **Priority:** P3 · **Category:** Technical Debt
**File:** `package-lock.json` (`node_modules/next/node_modules/postcss` < 8.5.10)
**Description:** `npm audit --omit=dev` reporta XSS via `</style>` não escapado no PostCSS interno usado pelo próprio Next.js (não o `postcss`/`tailwindcss` de nível superior do projeto). Corrigir exigiria downgrade do Next para uma versão canary muito antiga (`next@9.3.3` sugerido pelo `--force`) — não é uma correção sensata agora.
**Impact:** Muito baixo — é uma dependência de build interna do Next, não código exposto a input de utilizador diretamente.
**Recommended solution:** Monitorizar; resolve-se sozinho em atualizações futuras do Next. Não fazer downgrade manual.
**Estimated effort:** Nenhum agora — revisitar a cada atualização do Next.

---

## H. Dívida Técnica

- **Schema de base de dados não versionado** (D-7) é a peça de dívida técnica mais importante — bloqueia recuperação de desastre e onboarding de um segundo developer.
- **Autorização por convenção, não por guarda explícita** em `src/features/admin/lib/queries.ts` (E-1) — funciona hoje, mas é frágil a longo prazo.
- **Duplicação de `LanguageSwitcher`** (E-8) e de **constantes/helpers do admin** (F-3) — nenhuma é urgente, mas ambas vão divergir silenciosamente se não forem unificadas.
- **`trackEvent` como stub** (F-7) — falta de instrumentação vai dificultar qualquer decisão de produto sobre o funil.
- **Estilo inline disperso nas páginas de marketing** (G-4) — não é urgente, mas vai ficar mais caro de corrigir quanto mais crescer.
- **Nomenclatura `NEXT_PUBLIC_SUPABASE_ANON_KEY`/`SUPABASE_SERVICE_ROLE_KEY`** — os valores já são chaves novas (`sb_publishable_`/`sb_secret_`), só os nomes das variáveis são da nomenclatura antiga. Cosmético, sem risco funcional.
- **`ABANDONED_FUNNEL_PROMO_CODE` fixo** (`discountOffer.ts`) — cupão de texto local, não ligado a nenhum cupão real da Stripe (marcado no próprio código como `[CONFIRMAR quando Stripe existir]`).

---

## I. Riscos Futuros

**Quando a Stripe for integrada:**
- `cancelSubscription` no admin (D-9) tem de deixar de escrever diretamente na BD — o webhook da Stripe deve ser a fonte de verdade, ou o estado dessincroniza (BD diz "cancelado", Stripe continua a cobrar).
- Os preços/IDs de plano estão hardcoded no cliente em `src/features/quiz/lib/constants.ts` (`PLAN_PRICES`) — vão precisar de ficar sincronizados manualmente com os Price IDs reais da Stripe; não há hoje uma única fonte de verdade.
- O desenho do payload de IA (D-1) e o schema de resposta têm de ser revistos em conjunto com o que o Step17 já promete ao utilizador (score, áreas de foco, método) — desenhar o prompt sem rever a cópia existente arrisca um desfasamento entre o que o marketing promete e o que o modelo realmente devolve.

**Quando o Resend for expandido:** nada de crítico encontrado além do já auditado (assinatura HMAC + `timingSafeEqual` no unsubscribe já está bem feito).

**Quando os planos premium forem lançados:**
- A tabela `subscriptions` não está versionada (D-7) — qualquer trabalho de faturação vai precisar do schema real primeiro.
- `has_active_subscription` como booleano manual não escala para múltiplos planos/tiers — vai precisar de um campo de tier real.

**Quando a app mobile for desenvolvida:**
- `useQuizStore` só em `localStorage` (D-2) vai ter de se tornar uma sessão com backend de qualquer forma para a app mobile partilhar progresso do questionário com a web — vale a pena corrigir agora e não duas vezes.
- `src/features/admin/lib/*` (queries/actions/types) já está bem separado da UI e reutilizável tal como está, se uma superfície de admin mobile for alguma vez precisa.

**Quando mais administradores forem adicionados:**
- `PermissionsSection` já suporta bem os tiers `admin`/`super_admin`/`suporte`, mas `promoteUser` exige que o alvo já tenha conta (correspondência por email) — sem fluxo de convite. Está bem para escala pequena, vai precisar de um fluxo de convite por email a crescer a equipa.

---

## J. Ficheiros que Precisam de Alteração

Lista consolidada (agrupada por prioridade), sem incluir alterações já feitas em sessões anteriores (roleta, `/conta`):

**P0:**
`src/features/quiz/lib/buildPayload.ts` (D-1), `src/features/quiz/store/useQuizStore.ts` + `Step15Email.tsx` (D-2), `RegistoForm.tsx` + `auth/actions.ts` (D-3), `ContinuousSlider.tsx`/`DiscreteSlider.tsx`/`ScaleSelector.tsx` (D-4), `TestimonialsCarousel.tsx` + `PlanosPage.tsx` (D-5), `DashboardSection.tsx`/`SettingsSection.tsx` + `proxy.ts` (D-6), migração de baseline nova (D-7), `src/features/admin/lib/actions.ts` (D-8), integração Stripe nova (D-9).

**P1:**
`src/features/admin/lib/queries.ts` (E-1), `src/features/admin/lib/actions.ts` (E-2), `PermissionsSection.tsx` (E-3), `src/features/admin/lib/queries.ts` + `UsersSection.tsx`/`SubscriptionsSection.tsx` (E-4), `UrgencyBanner.tsx` (E-5), `termos/page.tsx` + `privacidade/page.tsx` (E-6).

**P2:**
`page.tsx` landing (E-7), `MobileNav.tsx` (E-8), `SkeletonCard.tsx` (F-1), `app/admin/page.tsx` (F-2, F-4), `AdminSidebar.tsx`/`AdminTopBar.tsx`/`UserModal.tsx`/`UsersSection.tsx`/`SubscriptionsSection.tsx` (F-3), `AccessDenied.tsx` (F-4), `BigOptionCard.tsx` (F-5), `QuizShell.tsx`/`SlideWrapper.tsx` (F-6), `src/features/quiz/lib/analytics.ts` (F-7), `unsubscribe/page.tsx` (F-9), `globals.css` (F-10, F-11), `layout.tsx` raiz + novos `sitemap.ts`/`robots.ts` (F-12).

---

## K. SQL Necessário

**Nenhum SQL novo é prescrito por esta auditoria** — é uma auditoria só de leitura e, mais importante, **não tenho visibilidade completa e fiável do schema real** de `profiles` (base), `quiz_responses`, `subscriptions` e `site_settings`, porque nunca foram versionados (D-7). Escrever `CREATE TABLE` a partir só da inferência do código arrisca omitir colunas, constraints, índices ou triggers que já existem em produção — seria pior do que não ter nada.

**Ação recomendada, não SQL fabricado:**
1. No painel do Supabase, correr `supabase db dump --schema public` (ou exportar manualmente via SQL Editor: `Settings → Database → Backups`, ou `pg_dump` com as credenciais do projeto).
2. Limpar o dump (remover dados, manter só DDL) e committar como `supabase/migrations/0000_baseline.sql`.
3. Só depois disso — com o schema real à vista — escrever a política `profiles_delete_admin` em falta (D-8) e quaisquer índices/constraints adicionais que a auditoria de performance venha a recomendar.

---

## L. Configurações de Dashboard Necessárias

- **`SUPABASE_SERVICE_ROLE_KEY`** — confirmado que continua vazio em `.env.local` (`SUPABASE_SERVICE_ROLE_KEY=` sem valor). Sem isto, a roleta de desconto continua a falhar (já com log claro, ver sessão anterior). Copiar de Supabase → Settings → API → chave "secret".
- **`RESEND_API_KEY`** — continua comentado/em falta em `.env.local`. Sem isto, nenhum email automático (semanal, funil abandonado, resultado da roleta) é enviado — falha silenciosamente com `sendEmail()` a devolver `success: false` e um `console.error`.
- **Domínio verificado no Resend (SPF/DKIM)** — necessário antes de produção, ou os emails caem em spam/são rejeitados (já assinalado no comentário do próprio `.env.local.example`).
- **Política RLS `profiles_delete_admin`** — confirmar se existe no Supabase; se não existir, "Remover utilizador" no admin está atualmente não-funcional (D-8).
- **Vercel Cron + `CRON_SECRET`** — confirmar que a mesma variável está definida nas Project Settings da Vercel (o `vercel.json` já agenda os dois crons; sem o segredo alinhado, os crons recebem sempre 401).
- **`STRIPE_SECRET_KEY`/`STRIPE_WEBHOOK_SECRET`/`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`** — nenhuma ainda configurada; necessárias assim que a integração de pagamentos (D-9) começar.
- **`ANTHROPIC_API_KEY`** — nenhuma ainda configurada; necessária assim que a integração de IA (D-1) começar.

---

## M. Decisões de Negócio Necessárias

1. **Testemunhos (D-5):** são reais ou fabricados? Se fabricados, precisam de ser removidos ou claramente rotulados como exemplo antes de qualquer tráfego público real — isto é uma decisão que precisa de resposta antes de continuar a desenvolver a página de planos.
2. **Contador de urgência (E-5):** a intenção é ter uma oferta com prazo real (e nesse caso, qual prazo e ligado a quê), ou remover a urgência artificial da landing/paywall?
3. **Prioridade relativa IA vs. Stripe vs. correções de acessibilidade/fuga de leads:** dado que IA e Stripe são trabalho de várias semanas cada, e os problemas de fuga de leads (D-2, D-3) e acessibilidade (D-4) afetam utilizadores reais *hoje*, a decisão de negócio é: continuar a mandar tráfego para o questionário antes de resolver D-2/D-3/D-4, ou pausar aquisição até essas correções estarem prontas?
4. **Toggles do admin (D-6):** vale a pena o investimento de os ligar de verdade (meio dia, mais a camada de cache), ou é preferível removê-los da UI até haver necessidade real de um kill-switch?
5. **Cupão fixo do funil abandonado (`FORGE10`):** manter como cupão de texto simples (sem validação real na Stripe) até a integração de pagamentos existir, ou é aceitável o risco de um utilizador tentar usar o código antes de haver checkout?

---

## N. Roteiro Recomendado

**Fase 0 — Antes de mais tráfego real (dias, não semanas):**
1. D-5 (testemunhos) e E-5 (contador falso) — risco legal/reputacional, correção rápida.
2. D-2 + D-3 (persistir respostas e email do questionário, ligar à conta) — para de perder leads a partir de agora.
3. D-4 (sliders acessíveis) — desbloqueia o questionário para utilizadores de teclado/leitor de ecrã.
4. E-6 (conteúdo legal real) — antes de mais registos vinculados a Termos vazios.

**Fase 1 — Fundação para escalar (1-2 semanas):**
5. D-7 (dump do schema real para uma migração de baseline) + D-8 (confirmar/criar a política de RLS em falta) — desbloqueia qualquer trabalho de infraestrutura seguinte.
6. E-1 (guardas de autorização em `queries.ts`) e D-6 (ligar ou remover os toggles do admin) — fecha os dois maiores riscos de segurança/confiança do admin.
7. E-2, E-3, E-4 (correções pontuais do admin) — baixo esforço, alto valor de confiança operacional.

**Fase 2 — Os dois pilares do produto (semanas, trabalho maior):**
8. D-1 (integração de IA) — o valor central do produto.
9. D-9 (integração Stripe) — monetização real; pode arrancar em paralelo com D-1 já que são sistemas distintos.
10. F-8 (ligar o checkout do questionário ao Stripe real, depois de D-9).

**Fase 3 — Polish e performance (contínuo, não bloqueia lançamento):**
11. F-2 (performance do admin), F-6/F-5 (acessibilidade do questionário restante), F-10/F-11/F-12 (motion, tipografia, SEO), G-1 a G-6 (itens de baixo risco).

---

## Correções Aplicadas — 2026-07-24

Varredura funcional + correções mecânicas seguras (build/typecheck/lint reais + análise estática). Ver relatório completo entregue ao utilizador na mesma data para o detalhe de build/typecheck/lint e a análise de rotas/links/botões/BD/traduções/segurança. Resumo do que mudou no código:

**Corrigido (mecânico, sem alteração de comportamento):**
- `i18n/request.ts` — import `Locale` não usado removido (aviso ESLint).
- `src/features/admin/components/sections/QuizSection.tsx` — parâmetro `total` não usado removido de `StepBar`; `"use client"` removido (sem hooks/handlers próprios).
- `src/features/admin/components/sections/DashboardSection.tsx` — `"use client"` removido (sem hooks/handlers próprios).
- `src/features/admin/components/sections/SettingsSection.tsx` — `"use client"` removido (sem hooks/handlers próprios).

Nota sobre a remoção de `"use client"`: os três ficheiros só compõem outros Client Components (`MetricCard`, `ToggleSwitch`) e não têm hooks/handlers/APIs de browser próprios — mecanicamente seguro. Como o componente pai direto (`AdminDashboard.tsx`) já é `"use client"`, isto não reduz o bundle nesta árvore específica; é limpeza de diretiva redundante, não uma otimização de performance real (ver F-2, que continua por resolver).

**Avaliado e propositadamente não corrigido nesta sessão** (fora do âmbito mecânico/seguro definido, ou dependente de decisão de conteúdo/negócio):
- G-4 (hex da paleta fora dos tokens Tailwind) — âmbito real descoberto é muito maior que o estimado (100+ ocorrências adicionais em `style={{}}`, atributos SVG `stroke`/`fill`, e classes Tailwind arbitrárias `text-[#D4A12A]` em dezenas de ficheiros). Não é um "hex ligeiramente errado" isolado — é o padrão dominante do projeto. Convertê-lo em massa sem verificação visual página a página arrisca regressão; mantido como item de refactor dedicado (esforço L, conforme já estimado na auditoria original).
- ~~E-7 (cartões "Método" com `href="#"`)~~ — **`APPLIED` a 2026-09-05**, removendo a interatividade em vez de criar âncoras. Ver `docs/2026-09-05-metodo-links-mortos.md`.
- 15 erros de ESLint restantes (`react-hooks/immutability` em `document.cookie` × 3 ficheiros, `react/no-unescaped-entities` × 2 ficheiros, `react-hooks/set-state-in-effect` em `FAQPage.tsx`, `@next/next/no-html-link-for-pages` × 3 ficheiros) — nenhum destes cai nas categorias mecânicas autorizadas (não são chaves de tradução, imports/variáveis mortas, `use client`, alt/aria-label, `img`→`next/image`, links mortos ou hex de paleta). `npm run lint` continua a falhar (exit 1) por causa destes.

Ficheiros alterados nesta sessão: `i18n/request.ts`, `src/features/admin/components/sections/QuizSection.tsx`, `src/features/admin/components/sections/DashboardSection.tsx`, `src/features/admin/components/sections/SettingsSection.tsx`. Nenhuma migração, RLS, variável de ambiente, dependência, Termos/Privacidade/Cookies, copy de marketing ou lógica de autenticação/pagamento foi tocada, conforme instruído.

---

## Fase 0 — Tarefa 1 — 2026-07-24

**D-5 Testemunhos de clientes fabricados apresentados como reais → WRITTEN — NOT VERIFIED**
(remoção feita em código; falta confirmar visualmente que não sobrou nenhum testemunho em nenhuma página)
- Removido por completo `components/landing/TestimonialsCarousel.tsx` (5 testemunhos fabricados por locale, nomes fictícios "João M."/"Ricardo S."/etc., resultado fabricado "Perdi 12kg em 4 meses", 5 estrelas fixas). Substituído por `components/landing/MethodCarousel.tsx` — mesmo widget visual/animação, conteúdo agora são frases sobre o método (personalização, disciplina, calistenia, evolução, consistência), sem nomes, sem estrelas, sem resultados numéricos.
- Removida a secção "Atletas Reais. Resultados Reais." em `components/landing/PlanosPage.tsx` (badge/título + 3 testemunhos fabricados com nome/plano/estrelas: "Ricardo M.", "Ana S.", "Miguel F."). Substituída por secção "O Método" com 3 pilares (Personalização, Estrutura Semanal, Progressão Contínua), sem atribuição a clientes.
- Chaves `messages/{pt,en,es}.json` → `pricingPage.testimonials.*` substituídas por `pricingPage.methodPillars.*` (conteúdo honesto). Removidas chaves órfãs `cards.statsLabel`/`cards.statsRating` ("Atletas Transformados" / "Avaliação média 5.0") — não estavam a ser renderizadas em lado nenhum, mas eram um contador/rating fabricado morto no código.
- Evidência de que ficou limpo: `grep -rniE "★|garantid|aprovad|certificad|recomendad|líder|atletas reais|resultados reais" components/landing/ src/app/[locale]/page.tsx` → 0 resultados.

**E-5 Contador de urgência falso que nunca expira → WRITTEN — NOT VERIFIED**
- Removido `components/landing/UrgencyBanner.tsx` (contava 15:00 e reiniciava para sempre ao chegar a 0 — `prev <= 0 ? START_SECONDS : prev - 1`) e a sua utilização em `src/app/[locale]/planos/page.tsx`. `Navbar` voltou ao `topOffsetClassName` default (`top-0`), igual às restantes páginas.
- Removidas chaves órfãs `pricingPage.banner.label`/`.note` ("Oferta de Lançamento" / "Condições especiais atualmente disponíveis") de `messages/{pt,en,es}.json`, por ficarem sem consumidor após a remoção do banner.
- Decisão tomada: remoção total (não um "contador real"), porque não existe hoje uma oferta com prazo real definido a que ligar um temporizador verdadeiro — está alinhado com a recomendação da auditoria original ("implementar um contador real... ou remover").

**Build:** PASS · **TypeScript:** PASS (verificado após as alterações).

**Ficheiros alterados/criados/removidos:**
- Criado: `components/landing/MethodCarousel.tsx`
- Removidos: `components/landing/TestimonialsCarousel.tsx`, `components/landing/UrgencyBanner.tsx`
- Alterados: `src/app/[locale]/page.tsx`, `components/landing/PlanosPage.tsx`, `src/app/[locale]/planos/page.tsx`, `messages/pt.json`, `messages/en.json`, `messages/es.json`

**Observado mas não corrigido (fora do âmbito da Tarefa 1):**
- `PLANS` em `PlanosPage.tsx` mostra preços "riscados" (`monthlyOld`/`annualOld`, ex. "de €39,99 por €19,99") — não estava na lista de conteúdo a rever nesta tarefa e não é um testemunho/contador; é uma decisão de preços/negócio. Não alterado.
- Nav label `nav.testimonials` ("Depoimentos") continua a apontar para `/historias`, que já é conteúdo honesto (sem testemunhos fabricados, secção "Membros Fundadores" já assume explicitamente que a marca está a começar). Label mantido — não é conteúdo fabricado em si.

---

## Fase 0 — Tarefa 2 — 2026-07-24

**D-2 Respostas do questionário e email nunca guardados no servidor → WRITTEN — NOT VERIFIED**
(a dependência de base de dados deixou de bloquear: a migração `0007_reconciliation.sql` foi APPLIED a 2026-07-26 e criou as colunas que a `0005` nunca chegou a criar. Falta percorrer o fluxo do questionário ponta a ponta para passar a VERIFIED.)

- Nova tabela `public.quiz_responses` (migração `supabase/migrations/0005_quiz_responses.sql`) — reutiliza o nome/colunas (`completed`, `current_step`) já esperados por `src/features/admin/lib/queries.ts` (`getQuizStats`), que já lia desta tabela sem que ela alguma vez tivesse existido (D-7).
- Nova rota `POST /api/quiz/save` (`src/app/api/quiz/save/route.ts`) — guarda o progresso a cada passo concluído (chamada a partir de `nextStep()` em `useQuizStore.ts`) e quando `selectedPlan` muda em `Step18Paywall.tsx`. Funciona para visitantes anónimos (sessão identificada por cookie HttpOnly `bf_quiz_sid`, UUID gerado sempre no servidor) e para utilizadores autenticados (identificados por `user_id`).
- Estratégia escolhida: **A — guardar após cada passo** (não B — só no fim). Justificação: o próprio objetivo da tarefa ("nunca perder respostas de quem abandona antes do registo") só é cumprido se o progresso parcial for guardado incrementalmente; guardar só no fim não protege ninguém que abandone a meio, que é exactamente o cenário que esta tarefa existe para resolver.
- Campos enquadráveis no Artigo 9.º RGPD (`objetivo`, `tipoCorpoAtual`, `tipoCorpoDesejado`, `limitacoes`, `motivacao`) vão para uma coluna separada (`sensitive_answers`) e só são persistidos com consentimento explícito e separado (checkbox novo em `Step15Email.tsx`, distinto do checkbox de RGPD/comunicações já existente). Recusar esse checkbox não bloqueia o quiz — só significa que esses campos ficam só em localStorage, como já acontecia antes desta tarefa.
- Validação server-side completa em `src/features/quiz/lib/validate.ts` (tipos, enums, intervalos — reutiliza as constantes já existentes em `src/features/quiz/lib/constants.ts`, sem nova dependência).
- RLS: visitante anónimo pode escrever mas nunca ler; utilizador autenticado só lê/atualiza a própria linha. Ver comentário de arquitetura completo na própria migração.

**Build:** PASS · **TypeScript:** PASS.

**Pendente de ação do utilizador (não pode ser feito a partir daqui):**
1. Aplicar `supabase/migrations/0005_quiz_responses.sql` no SQL Editor do Supabase — sem isto, `/api/quiz/save` falha (tabela inexistente) até ser corrido.
2. Ver secção "Pontos para revisão jurídica" e o texto de consentimento no relatório entregue ao utilizador nesta sessão.

Ficheiros criados: `supabase/migrations/0005_quiz_responses.sql`, `src/app/api/quiz/save/route.ts`, `src/features/quiz/lib/validate.ts`, `src/features/quiz/lib/persist.ts`.
Ficheiros alterados: `src/features/quiz/store/useQuizStore.ts`, `src/features/quiz/components/steps/Step15Email.tsx`, `messages/pt.json`, `messages/en.json`, `messages/es.json`.

---

## Fase 0 — Tarefa 3 — 2026-07-24

**D-3 Respostas do questionário desligadas da criação de conta → WRITTEN — NOT VERIFIED**
(dependia da `0005`; hoje coberta pela `0007` APPLIED. Falta testar a associação anónimo→conta em login normal e em OAuth.)

- Nova função `associateQuizSession(userId)` (`src/features/quiz/lib/associateSession.ts`), chamada nos três pontos onde uma sessão passa a existir: `login()` e `verificarCodigoEmail()` em `src/features/auth/lib/actions.ts`, e `GET /auth/callback` — este último cobre Google/Apple OAuth e qualquer provider futuro, porque todos os fluxos de login social passam pelo mesmo callback.
- Idempotente por construção: procura sempre por uma linha anónima ainda não associada (`session_id = cookie AND user_id IS NULL`); na segunda chamada com o mesmo cookie, essa procura já não encontra nada e a função não faz nada. Nunca elimina a sessão anónima em caso de erro — permite nova tentativa no próximo login.
- **Utilizador com quiz existente**: se o `user_id` já tiver uma linha de `quiz_responses` (ex: já tinha feito o quiz autenticado antes), a associação da sessão anónima atual é **recusada silenciosamente** — não funde, não substitui, não apaga nada. Esta decisão (manter/substituir/fundir) fica explicitamente pendente de aprovação, conforme pedido na tarefa — ver "Questões pendentes" no relatório entregue nesta sessão.
- Nova secção "O teu perfil de treino" em `/conta` (`src/features/conta/components/QuizProfileCard.tsx`, lida via `getOwnQuizResponse` em `src/features/quiz/lib/queries.ts`, usando o client normal + a policy `quiz_responses_self_select` da migração 0005). Mostra objetivo, experiência, dias/tempo disponíveis, onde treina e limitações — reutiliza as mesmas chaves de tradução já usadas nos passos do quiz (`quiz.step03`, `.step06`, `.step07`, `.step08.unit`, `.step09.unit`, `.step11`), sem duplicar rótulos. Campos sensíveis (objetivo, limitações) só aparecem se `special_consent = true`; caso contrário mostra uma mensagem explícita em vez do valor.
- Botão "Refazer questionário" (`RefazerQuestionarioButton.tsx`) reutiliza o `reset()` já existente em `useQuizStore.ts` e navega para `/questionario` — nenhum fluxo paralelo.
- Estado vazio (nunca fez o quiz) e estado de erro (falha a ler a BD) tratados; não foi criado um skeleton de loading dedicado só para este cartão — a página `/conta` já busca todos os cartões num único `Promise.all` bloqueante, sem streaming/skeleton por cartão em nenhum dos existentes (`DiscountCard`, `ProfileCard`, `PreferencesCard`); um skeleton só para este cartão seria inconsistente com o resto da página e uma mudança de arquitetura maior do que o pedido desta tarefa.

**Build:** PASS · **TypeScript:** PASS.

Ficheiros criados: `src/features/quiz/lib/associateSession.ts`, `src/features/quiz/lib/queries.ts`, `src/features/conta/components/QuizProfileCard.tsx`, `src/features/conta/components/RefazerQuestionarioButton.tsx`.
Ficheiros alterados: `src/features/auth/lib/actions.ts`, `src/app/auth/callback/route.ts`, `src/app/[locale]/conta/page.tsx`, `messages/pt.json`, `messages/en.json`, `messages/es.json`.

---

## Fase 0 — Tarefa 4 — 2026-07-24

**D-4 Sliders do questionário inacessíveis por teclado/leitor de ecrã → WRITTEN — NOT VERIFIED**
(nunca testado com teclado nem com leitor de ecrã reais)

- Descoberta relevante da auditoria desta tarefa: dos 3 componentes partilhados, só `ContinuousSlider.tsx` (usado por Step08 dias/semana e Step09 tempo/sessão) era **totalmente** inoperável por teclado (era só uma `<div>` com `onPointerDown`/`onPointerMove`, zero elementos focáveis). `DiscreteSlider.tsx` (Step02 idade, Step12 água) e `ScaleSelector.tsx` (Step06 experiência) já usavam `<button>` reais por opção — já eram *parcialmente* operáveis por Tab+Enter/Espaço (semântica nativa do browser), só sem os atributos ARIA de valor/intervalo que o grep original da auditoria (por `tabIndex|onKeyDown|role="slider"|aria-valuenow`) não conseguia detetar por não procurar sinais de acessibilidade nativa.
- Corrigido só nos 3 componentes partilhados (`ContinuousSlider.tsx`, `DiscreteSlider.tsx`, `ScaleSelector.tsx`), nunca nos 18 passos individuais — os 5 passos que os usam (`Step02Idade`, `Step06Experiencia`, `Step08Frequencia`, `Step09Duracao`, `Step12Agua`) só ganharam uma prop nova (`ariaLabel={t('title')}`) para dar nome acessível ao slider.
- Padrão adotado: um único elemento com `role="slider"` + `tabIndex={0}` + `aria-valuemin/max/now/text` + `aria-label`, com teclado completo (setas, Home/End, Page Up/Down) via `src/features/quiz/components/shared/sliderKeyboard.ts` (novo, partilhado pelos 3 componentes — não duplicado). Nos sliders discretos, os antigos `<button>` por opção passaram a `<div>` só de rato/toque com `aria-hidden="true"` — a interação por teclado/leitor de ecrã passou a ser feita inteiramente pelo slider único, evitando N paragens de Tab redundantes para o mesmo controlo (o padrão ARIA APG de slider é um único ponto de foco, não N botões).
- Visual: zero alterações — mesmas classes Tailwind, mesmo Framer Motion, mesmos elementos decorativos. Só foi adicionado `focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-4` no track para foco visível, usando a mesma cor que os sliders já usavam para o estado ativo.

**Build:** PASS · **TypeScript:** PASS · **Lint:** FAIL (12 erros — todos pré-existentes e não relacionados; ver relatório final entregue ao utilizador nesta sessão).

**Teste manual "quiz completo só com teclado" — NÃO CONFIRMADO.** Este ambiente não tem uma ferramenta de automação de browser (Playwright ou equivalente) disponível, por isso não foi possível simular fisicamente Tab/setas/Enter num browser real. O que foi verificado: (1) o código dos 3 componentes foi revisto atributo a atributo contra o padrão ARIA APG "Slider"; (2) `npm run build`/`tsc` confirmam que o bundle compila sem erros com as novas props; (3) a ordem do DOM não foi alterada (só atributos adicionados aos elementos existentes), por isso a ordem de Tab através da página não deve ter mudado de forma inesperada. **Recomenda-se fortemente que o utilizador faça o teste manual descrito na tarefa (percorrer o quiz completo só com teclado) antes de considerar D-4 definitivamente fechado**, dado que a instrução original é explícita: nunca declarar sucesso sem conseguir terminar o teste.

Ficheiros criados: `src/features/quiz/components/shared/sliderKeyboard.ts`.
Ficheiros alterados: `src/features/quiz/components/shared/{ContinuousSlider,DiscreteSlider,ScaleSelector}.tsx`, `src/features/quiz/components/steps/{Step02Idade,Step06Experiencia,Step08Frequencia,Step09Duracao,Step12Agua}.tsx`.

---

## Painel de Administração Completo — 2026-07-24

Reconstrução do painel `/admin`: segurança em camadas, 6+ secções com dados reais, log de auditoria novo, toggles ligados a sério. Resolve D-6, D-8, E-1, E-2, E-3, E-4, F-2 e parte do F-3/F-4 da auditoria original.

**D-8 removeUser depende de policy RLS não confirmada → APPLIED — NOT VERIFIED.**
(a policy `profiles_delete_admin` foi criada na base de dados real pela `0007`, APPLIED a 2026-07-26; falta exercitar uma remoção real para passar a VERIFIED.) A policy `profiles_delete_admin` está agora escrita na migração `0006_admin_security.sql` (nunca confirmada como aplicada — ver SQL no relatório final). O código já reagia corretamente à ausência da policy (erro explícito, não silencioso) desde a sessão anterior; agora também regista a tentativa falhada no `admin_audit_log`. Adicionalmente corrigida uma falha nova encontrada: `removeUser` não impedia um admin de apagar a própria conta — agora bloqueado explicitamente antes de tocar na BD.

**E-1 queries.ts nunca verifica o role → WRITTEN — NOT VERIFIED.** Todas as funções em `src/features/admin/lib/queries.ts` chamam `requireAdminContext()` (novo helper único, `src/features/admin/lib/auth.ts`) no primeiro passo — nunca dependem só de quem as chama já ter verificado.

**E-2 promoteUser sucesso falso → WRITTEN — NOT VERIFIED.** Verifica `data.length === 0` e devolve erro explícito.

**E-3 Mudança de role sem confirmação → WRITTEN — NOT VERIFIED.** Passa por `ConfirmDialog` tal como suspender/remover/revogar.

**E-4 getUsers/getSubscriptions limitados a 200 sem paginação → WRITTEN — NOT VERIFIED (utilizadores).** `getUsersPage()` faz paginação/pesquisa/filtro/ordenação no Supabase (`.range()`, `.ilike()`, `.order()`), nunca carrega todos. Subscrições não foi paginada porque a secção foi substituída por um placeholder honesto (ver abaixo) — sem Stripe, a tabela `subscriptions` está sempre vazia.

**D-6 Toggles sem efeito real → WRITTEN — NOT VERIFIED para `maintenance_mode`, `quiz_active`, `wheel_active`, `plans_page_public`, `new_registrations`. `banner_active` removido** (controlava o `UrgencyBanner` já removido na Fase 0 — ficou órfão, decisão: remover, não religar).
- `maintenance_mode`: `proxy.ts` redireciona não-admins para `/{locale}/manutencao`; admins passam (verificação de role feita só quando o toggle está ativo, para não pagar o custo numa query extra em cada pedido).
- `quiz_active`: `/questionario` mostra mensagem em vez do `QuizShell`.
- `wheel_active`: `WheelAutoOpen` não monta o modal; `/api/wheel/spin` devolve 403.
- `plans_page_public`: `/planos` mostra mensagem em vez dos preços.
- `new_registrations`: `registar()` recusa e a página `/registo` mostra mensagem. **Limitação conhecida:** só cobre o registo por email/password — o registo por OAuth (Google/Apple) partilha o mesmo callback do login, e não há forma segura de distinguir "conta nova" de "sessão existente" antes da troca do código pela sessão sem infraestrutura adicional. Não implementado — documentado, não escondido.
- Leitura via `lib/siteSettings.ts`, cache de 30s em memória, falha aberta (nunca bloqueia o site por um erro de leitura de definições).

**F-2 Queries eager no arranque do admin → WRITTEN — NOT VERIFIED.** `/admin` deixou de ser um único Client Component SPA que buscava os 6 conjuntos de dados de uma vez (`Promise.all` em `page.tsx`) — agora são rotas reais (`/admin`, `/admin/utilizadores`, `/admin/questionario`, `/admin/definicoes`, `/admin/permissoes`, `/admin/auditoria`, `/admin/subscricoes`, `/admin/emails`, `/admin/ia`), cada uma busca só os seus próprios dados, com deep-link e URL partilhável por secção/filtro/página. Loading skeleton existente (`src/app/admin/loading.tsx`) aplica-se automaticamente a todas.

**F-4 Locale `pt` fixo nos redirects do admin → WRITTEN — NOT VERIFIED.** `requireAdminPage()` e `AccessDenied` leem o cookie `NEXT_LOCALE`, tal como o resto do site.

**Novo: log de auditoria (`admin_audit_log`).** Todas as ações de escrita do painel (suspender, reativar, remover, mudar role, promover, revogar, atualizar definição) passam por `logAdminAction()`, que escreve sempre via client admin (nunca a chave publishable) — a tabela só tem policy de SELECT para admins, nunca INSERT/UPDATE/DELETE via RLS, por isso um admin não consegue apagar o próprio rasto através da app.

**Novo: placeholders honestos.** `/admin/subscricoes`, `/admin/emails`, `/admin/ia` mostram "Brevemente" + a dependência real em falta (Stripe/painel próprio/Anthropic), sem dados simulados. `SubscriptionsSection.tsx` ficou sem uso (a secção antiga de subscrições foi substituída pelo placeholder) — **não apagado, fica pendente de decisão** (ver relatório final).

**Build:** PASS · **TypeScript:** PASS · **Lint:** FAIL (13 erros — 11 pré-existentes e não relacionados, 2 novos da mesma classe já tolerada no código antes desta sessão — `react-hooks/set-state-in-effect` no padrão "fetch ao abrir modal", igual ao já existente em `FAQPage.tsx:659`; ver relatório final).

**Pendente de ação do utilizador:**
1. Aplicar `supabase/migrations/0006_admin_security.sql` no Supabase — sem isto, `removeUser`/atualizações de outros perfis continuam bloqueadas por RLS, e o log de auditoria/leitura pública de `site_settings` não existem.
2. Confirmar se `rafaelferreira2811@gmail.com` e `jesusmatheus120@gmail.com` devem mesmo ser `super_admin` (decisão tomada por serem os únicos 2 admins no arranque — sem isso ninguém consegue promover mais ninguém pela UI).
3. Decidir se `SubscriptionsSection.tsx` deve ser apagado (ficou sem uso).

---

## Sessão 2026-08-28 — Reconciliação de copy

Branch `fix/reconciliacao-copy`. Origem: `docs/ANALISE-2026-08-28.md`.
Relatórios: `docs/2026-08-28-reconciliacao-fase1-levantamento.md`,
`docs/2026-08-28-reconciliacao-fase2-implementacao.md`,
`docs/2026-08-28-legal-antes-depois.md`.

**E-6 Páginas legais → parcialmente resolvido.** O conteúdo deixou de ser
falso: a Política de Privacidade descrevia as respostas do questionário
(incluindo limitações físicas, Art. 9.º RGPD) como "guardadas apenas no teu
navegador" — chegavam ao servidor desde a migração `0005` (24/07). Corrigido
nos três idiomas, com base legal real (consentimento explícito, Art. 9.º/2 a).
Política de Cookies passou a listar o `bf_quiz_sid`. Os campos
`[A PREENCHER]` deixaram de ser impressos no ecrã. **Continua `BLOCKED`** nos
9 campos de identificação da entidade — ver abaixo.

**E-7 Links sem destino no "Método" → `APPLIED` a 2026-09-05.** Os 4 cartões
deixaram de ser `<a href="#">` e passaram a `<div>` informativos, com o hover e
o cursor de link removidos. A alternativa (criar uma secção-âncora por pilar)
foi descartada por exigir conteúdo novo em três idiomas. Ver
`docs/2026-09-05-metodo-links-mortos.md`.

### Itens novos

**H-1 `subscriptions.plan` usa os escalões eliminados → `BLOCKED(on dono)`.**
`src/features/admin/lib/types.ts:3` define `Plan = 'recruta' | 'elite' | 'comando'`,
e `queries.ts:84-86` + `DashboardSection.tsx:71-73` contam e mostram
subscrições por esses escalões. Os escalões deixaram de existir como produto
a 28/08 — passou a haver **um produto com tudo incluído em três
periodicidades** (`src/lib/pricing.ts`). Hoje é inofensivo (zero subscrições,
sem Stripe), mas a coluna `subscriptions.plan` tem valores de escalão e
mudá-la exige migração, que nenhum agente pode aplicar.
**Tem de ser o PRIMEIRO item da sessão do Stripe, antes de existir qualquer
subscrição gravada** — depois disso passa a ser uma migração de dados, não de
schema. Agrava-se com o D-7: `subscriptions` continua sem `CREATE TABLE`
versionado, portanto o schema real desta tabela não é verificável a partir do
repositório.

**H-2 Identificação legal da entidade → `BLOCKED(on dono)`.** 9 dos 11 campos
de `src/features/legal/lib/business.ts` continuam vazios: `legalName`,
`legalStatus`, `vatNumber`, `address`, `generalEmail`, `privacyEmail`,
`applicableLaw`, `competentCourt`, `refundPolicy`. Preenchidos a 28/08:
`minimumAge` = "18" (coerente com o escalão mais baixo do questionário) e
`retentionPeriod` = 30 dias. Enquanto os 9 faltarem, as páginas legais
escondem as secções que dependem deles (Termos 16/19, Privacidade 13/16,
Cookies 6/7) e mostram um aviso no topo. **Não há endereço para onde um
titular de dados possa exercer os seus direitos** — é o bloqueador de
compliance mais alto que resta.

**H-3 Retenção de 30 dias declarada sem mecanismo que a garanta →
`WRITTEN — NOT VERIFIED`.** A Política de Privacidade passa a declarar 30
dias de retenção após eliminação da conta. Não existe nenhuma eliminação
automática nem self-service; o único caminho é o procedimento manual em
`docs/2026-08-28-procedimento-eliminacao-conta.md`, que nunca foi corrido.
Enquanto não for `VERIFIED` pelo menos uma vez, este prazo é uma promessa por
cumprir. Se deixar de ser praticável, muda-se o prazo — nunca o contrário.

---

## Sessão 2026-09-05 — Contraste WCAG AA + links mortos do "Método"

Merged em `main` pelo PR #11 (merge commit `9832020`), com autorização
explícita do dono. Branch `fix/contraste-tokens`, 6 commits.

### Tarefa #1 do levantamento de contraste → `APPLIED`

**Estado: `APPLIED` (2026-09-05).** Não é só `WRITTEN`: está merged em `main`,
e o dono **verificou visualmente a landing e o paywall a 2026-09-05 e
aprovou**. É essa verificação humana que fecha o item — a máquina de
desenvolvimento não tem browser instalado, portanto nenhum agente produziu
screenshot.

O token `--color-aco`, designado no `CLAUDE.md` como "texto secundário",
estava a `#4A4A4D` — **2.31:1**, cerca de metade do mínimo AA de 4.5:1, em 271
usos. À sua volta tinham derivado mais 19 cinzentos avulsos, entre 1.42:1 e
6.27:1.

| | Antes | Depois |
|---|---:|---:|
| Cores de texto a reprovar AA | 20 | **0** |
| Usos afetados | 379 | **0** |
| Cinzentos distintos na paleta | 20 | **2** |
| Pior rácio em texto de corpo | 1.42:1 | **4.62:1** |

Mudanças de paleta, para handover:

- `--color-aco` mudou de **valor**: `#4A4A4D` → `#8A8A8F`. Não é um rename —
  qualquer branch em curso que use `text-aco` vê a cor mudar sem erro de
  compilação a avisar.
- `--color-aco-claro` (`#9A9AA2`) é **novo**, para texto secundário que precisa
  de se destacar do restante texto secundário.
- `--color-brasa-texto` (`#EF4444`) é **novo**, e é agora a classe para texto de
  erro. `text-brasa` (`#D62828`) fica reservado a ícones, botões, bordas e
  texto ≥24px.
- **Não usar modificadores de opacidade em cores de texto** (`text-aco/70` e
  afins) — reprovam contraste mesmo com o token correto.

`scripts/contraste.mjs` (novo) recalcula o rácio de cada cor de texto contra os
três fundos reais e sai com código diferente de zero se alguma reprovar AA. Os
7 usos restantes abaixo de 4.5:1 são todos `#D62828` e estão verificados um a
um no output do script (texto grande, ou SVG `aria-hidden` decorativo, ou
ícone funcional sob o SC 1.4.11, que pede 3:1 e não 4.5:1).

Relatório: `docs/2026-09-04-contraste-correcao.md`.

### E-7 — links mortos nos cartões "Método" → `APPLIED`

Ver a ficha do E-7 na secção E. Resumo: os 4 cartões-pilar deixaram de ser
`<a href="#">` e passaram a `<div>` informativos, com hover e cursor de link
removidos, e o CSS órfão limpo (−48 linhas). A alternativa — criar uma
secção-âncora por pilar — foi descartada por exigir escrever conteúdo de
produto novo em pt/en/es.

Relatório: `docs/2026-09-05-metodo-links-mortos.md`.

### Item novo em aberto

**H-4 cores em hex literal fora da paleta → `APPLIED` a 2026-09-12.**

O diagnóstico original falava de 15 cores. O número real, medido, era **77 hex
distintos** em `src/` — o H-4 só tinha contado cores de *texto*, e as outras
eram fundos e bordas.

E fazia a pergunta errada. Dizia que convertê-las *"obrigaria a inventar tokens
para cores que a paleta não define"*. Não obrigou: a maioria não eram cores
novas, eram quase-duplicados dos tokens que já existiam — oito dourados, dezoito
quase-pretos, cinco vermelhos.

| | Antes | Depois |
|---|---:|---:|
| Hex distintos em `src/` | 77 | **15** (a própria paleta, em `globals.css`) |
| Hex fora da paleta em componentes | ~370 usos | **0** |
| Cores de texto distintas | 21 | **9** |
| Tokens de cor | 8 | **15** |

As únicas exceções, todas deliberadas:

| Onde | Quantos | Porquê |
|---|---:|---|
| `LanguageSwitcher.tsx`, `MobileNav.tsx` | 26 | Bandeiras nacionais. Cores de terceiros. |
| `SocialAuthButtons.tsx` | 4 | Logótipo da Google. |
| `src/lib/email/` | 21 | Nenhum cliente de email resolve `var(--color-*)`. É a única duplicação legítima da paleta, e está documentada no topo de `layout.ts`. |

**Achado durante a correção:** os templates de email ainda usavam `#4A4A4D`
como cor de texto — o cinzento a 2.18:1 que foi corrigido em `src/` a
2026-09-04. Tinham ficado de fora porque `scripts/contraste.mjs` não lia CSS
inline sem aspas. O script passou a lê-lo, e a cor foi corrigida.

O gate ganhou mais duas defesas na mesma sessão: os fundos passaram a ser lidos
dos tokens em vez de escritos à mão, e a lista de nomes de token é agora
derivada do `globals.css` — quando `--color-verde` entrou na paleta, os seus
usos estavam a passar sem medição.

Relatórios: `docs/2026-09-11-redesenho-fase-a.md` a
`docs/2026-09-12-redesenho-fase-e.md`.

### Gates no momento do merge

| Gate | Resultado |
|---|---|
| `npm run build` | ✅ compila |
| `npx tsc --noEmit` | ✅ limpo |
| `npm run lint` | ⚠️ 13 erros — **contagem idêntica em `main` antes do merge, delta 0** |
| `node scripts/contraste.mjs` | ✅ exit 0, zero reprovações |
| `grep -rn 'href="#"' src/` | ✅ zero |

Os 13 erros de ESLint são pré-existentes e continuam fora do âmbito, conforme
já registado. Não há suite de testes automatizados no projeto, portanto estes
gates mais a verificação visual do dono são toda a cobertura que existe.

### Nota de processo

O `CLAUDE.md` e o `BF-EOS.md` (linha 115) proíbem push para `main` — o merge é
do dono. Nesta sessão o dono autorizou explicitamente, por escrito e duas
vezes, que o agente abrisse o PR e fizesse o merge. A regra mantém-se em vigor
para sessões futuras; esta foi uma exceção autorizada caso a caso, não uma
mudança de política.

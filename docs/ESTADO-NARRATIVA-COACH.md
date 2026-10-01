# ESTADO — RECONSTRUÇÃO DA NARRATIVA (BFApp = coach pessoal com IA)

> **Ponto de retoma desta fase.** Numa sessão nova, dizer
> **"continua a narrativa do coach"** e ler este ficheiro do topo.

**Branch:** `feat/narrativa-coach-bfapp` — **NÃO fazer merge para `main`.**
**Pedido do dono (2026-10-01):** deixar o website narrativa/estrutura final,
quase final visualmente, com UI conceptual marcada "Conceito" onde o BFApp
ainda não existe. Ler antes: `docs/2026-10-01-auditoria-mestra-bfapp.md`.

## Decisões tomadas pelo dono
- **Caminho A**: o site conta o BFApp como coach pessoal com IA. A copy está
  no presente; o que ainda não existe está em `src/lib/launchGate.ts` e
  **bloqueia o deploy público**.
- Ideia central: "Deixas de decidir o que fazer. Continuas a ser tu a fazer."
- Adaptação: **um só mecanismo** — questionário = primeiro contexto; depois
  diz-se ao coach.
- Treino: casa / parque / ginásio. Nunca calistenia/militar como definição.
- Não mexer: preços, 17 passos do questionário, logo.
- Exceção consciente à regra "BFApp nunca no hero" (CLAUDE.md 2026-09-14):
  o dono pediu a natureza do produto na primeira dobra. **CLAUDE.md por
  atualizar pelo dono.**

## Feito (WRITTEN — ainda não compilado nem verificado no browser)
- `src/lib/assets.ts` — novos espaços (HOME_COACH, TREINO_LOCAIS,
  HOME_ALIMENTACAO, PLANOS_CONTEXTO, SITUACOES_HISTORIAS, AUTH_PAINEL) e o
  registo `ECRAS_BFAPP` (14 capturas, uma por variante de UI-01…UI-06)
- `src/lib/launchGate.ts` — L1…L11
- `src/components/ui/MediaEspaco.tsx` — média em fluxo lida do registo
- `src/features/landing/components/bfapp/EcraBFApp.tsx` (moldura 9:16 +
  selo "Conceito") e `EcrasBFApp.tsx` (UICoach, UITreino, UIAlimentacao,
  UIProgresso, UIDashTreino, UIDashAlimentacao) — namespace `bfapp`
- Homepage nova (`src/app/[locale]/page.tsx`): Hero → Pausa → Contexto →
  Coach → Treino (pills) → Alimentação → Registo (folha clara, BlocoMedia)
  → Progresso → Adaptação (interativo) → Ciclo → Planos (folha clara) →
  Perguntas → Fecho. Namespaces `home`, `planos`, `perguntas`, `bfapp`.
- Partilhados: `landing/components/planos/CartoesPreco.tsx`, `IncluiGrupos.tsx`
- Apagados: ContrasteSection, MomentosSection, PersonasSection,
  PorqueBlackForge*, PlanoSection, UIConceptualBFApp

## Por fazer, por ordem
1. **Copy PT/EN/ES** dos namespaces `home`, `bfapp`, `planos`, `perguntas`,
   `comoFunciona`, `historias` (+ `footer.tagline`, `nav.comecar`,
   `auth.login/registo.tagline/quote`, `auth.conta.progresso*`) — script de
   merge para os três `messages/*.json`
2. `/como-funciona` — "Um dia com o BFApp" (BlocoMedia por horas), o
   questionário como primeiro contexto (PlanoExemplo real), folha clara
   "o que o coach faz / não faz", perguntas, fecho
3. `/planos` — hero, pausa, folha clara (CartoesPreco + IncluiGrupos),
   comparação BFApp vs plano genérico, perguntas, fecho; namespace `planos`
   (incl. `planos.indisponivel` para `planos/page.tsx`)
4. `/historias` — 6 situações editoriais (pouco tempo, casa, ginásio,
   parque, rotina que muda, voltar), sem cartões nem testemunhos;
   "o que as pessoas procuram" tipográfico; fecho
5. `/perguntas` — namespace `perguntas` (categorias bfapp, coach, treino,
   alimentacao, progresso, planos, comecar), mitos, hábito, fecho; JSON-LD
   em `perguntas/page.tsx`
6. Nav: CTA "Começar" → questionário (em vez de Registar). Login/registo:
   painel com `AUTH_PAINEL`. Conta: Navbar + cabeçalho editorial +
   ProgressCard sem "em desenvolvimento"
7. Apagar namespaces antigos não usados (`how`, `method`?, `sistema`,
   `planosTeaser`, `bfappReveal`, `porqueBlackForge`, `contraste`,
   `planosCompleto`, `momentos`, `personas`, `howItWorks`, `pricingPage`,
   `faqPage`, `hero` exceto se usado) — **`method` é usado pelo passo 16**;
   preservar `stories.profiles` (9 perfis, Direção Mestra §27)
8. QA: `npx tsc --noEmit`, `npx eslint` (baseline 12 erros em ficheiros não
   tocados), `npm run build`, `node scripts/contraste.mjs`, browser
   1440×900 e 390×844 (método Chromium em ESTADO-RECONSTRUCAO-WEBSITE §1)
9. Relatório final em `docs/2026-10-01-relatorio-narrativa-coach.md` +
   asset list atualizada

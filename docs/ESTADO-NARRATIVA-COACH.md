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

## Feito — APPLIED (código commitado; typecheck 0, build OK, lint sem erros novos, contraste OK)
- Registo de média + `ECRAS_BFAPP` (14 capturas) em `src/lib/assets.ts`;
  `src/lib/launchGate.ts` (L1…L11 — bloqueiam deploy público)
- Ecrãs conceptuais UI-01…UI-06: `landing/components/bfapp/` (selo "Conceito")
- `src/components/ui/MediaEspaco.tsx`
- Homepage nova (13 capítulos) — `src/app/[locale]/page.tsx` + `homepage/*`
- `/como-funciona` (um dia com o BFApp), `/planos`, `/historias` (6 situações),
  `/perguntas` (categorias novas + JSON-LD) — todos reescritos
- Nav: CTA "Começar" → questionário (desktop e mobile)
- Login/registo: `AuthLayout` com painel de média `AUTH_PAINEL`; `AuthHeader` editorial
- Conta: Navbar + cabeçalho editorial; ProgressCard sem "em desenvolvimento"
- Copy PT/EN/ES: fontes em `scripts/copy-narrativa/*.json`, aplicar com
  `python3 scripts/copy-narrativa/merge.py` (paridade 1177 chaves nas 3 línguas)
- Namespaces antigos removidos com `scripts/copy-narrativa/limpar.py`
  (preservados: `stories.profiles`, `method`)
- Perfil de exemplo do plano: experiência `never` (evita "Shadow boxing")

## QA e fecho — 2026-10-02 (VERIFIED no browser, dev; build ✓)
QA completo em 7 páginas × PT/EN/ES × 390/1440: scroll horizontal 0,
consola 0, links 0 partidos. 11 problemas encontrados e corrigidos
(commits `084c432`, `bb4f0f5`, `37b14c1`, `87484d4`) — os mais graves:
menu mobile sem links, homepage a abrir a meio em mobile, e **EN/ES com
nav e metade do texto em português** (`setRequestLocale` em todas as
páginas `[locale]`). Detalhe em `docs/2026-10-01-relatorio-narrativa-coach.md`.
Asset list reescrita a partir do código: `docs/ASSET-LIST-WEBSITE.md`.

**`/conta` com sessão: BLOCKED(on conta de teste do dono).**

## FASE FECHADA — 2026-10-02
QA aprovado pelo dono (11/11 correções aceites). Relatório final e
verificação de consistência: `docs/2026-10-01-relatorio-narrativa-coach.md`
(§7 e §11). Asset list por categoria (A já produzível · B depende do BFApp ·
C conceito · D não produzir): `docs/ASSET-LIST-WEBSITE.md`.

## Próximo passo
**À espera de confirmação do dono — não avançar sem ela.** Recomendado:
1. Arrancar a produção dos assets da categoria A (23: 3 vídeos, 14 fotos, 6 logos).
2. Decisões do dono sobre os conflitos abaixo + L12 (BFApp web/trilingue) no `launchGate`.
3. Limpeza pequena: remover `PROCESSO_COMO_FUNCIONA` (40–42) de `assets.ts`.
4. Conta de teste para verificar `/conta` com sessão.

## Fora do âmbito — reportar ao dono (não mexer sem decisão)
- Questionário: passo 3 "Estética militar", passo 16 `method.p0`
  "Calistenia" e badge "BLACK FORGE ANALYSIS", passo 17 "Em
  desenvolvimento"/"Ainda não é possível pagar" (verdade enquanto não há Stripe)
- Termos (`legal.terms.sections.6`) dizem "calistenia e estilo militar";
  Privacidade diz IA/Stripe "planeado" — atualizar quando L1/L9 existirem
- Emails/roleta: "pagamentos ainda não estão ligados"
- `CLAUDE.md` ainda diz "BFApp nunca no hero" e cita `.selo-futuro` — o dono
  tem de o atualizar

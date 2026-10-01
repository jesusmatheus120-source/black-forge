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

## Por fazer, por ordem
1. **QA no browser** (servidor: `npm run dev`; método Chromium em
   `docs/ESTADO-RECONSTRUCAO-WEBSITE.md` §1; script de capturas
   reutilizável = ver abaixo). Páginas: `/pt`, `/pt/como-funciona`,
   `/pt/planos`, `/pt/historias`, `/pt/perguntas`, `/pt/login`,
   `/pt/registo` (+ `/pt/conta` precisa de sessão). A 1440×900 e 390×844:
   scroll horizontal = 0, consola = 0 erros, ordem mobile, sticky, CTA
   flutuante, pills (Treino e Adaptação), acordeões. Ver também `/en` e `/es`.
   - Já verificado no browser (antes do resto): homepage desktop OK; corrigido
     o choque do eyebrow do capítulo Coach com a ficha do espaço reservado.
2. Corrigir o que o QA encontrar
3. Relatório final curto em `docs/2026-10-01-relatorio-narrativa-coach.md`
   (o que mudou, páginas, componentes, contradições eliminadas, o que
   continua conceptual, o que depende do BFApp = launchGate L1–L11,
   problemas, QA, lista de assets da estrutura FINAL)
4. Atualizar `docs/ASSET-LIST-WEBSITE.md` com os espaços novos (24–27, 22,
   17, 50–55, 60, 101–103, 6 + capturas UI-01…UI-06 por variante)

## Fora do âmbito — reportar ao dono (não mexer sem decisão)
- Questionário: passo 3 "Estética militar", passo 16 `method.p0`
  "Calistenia" e badge "BLACK FORGE ANALYSIS", passo 17 "Em
  desenvolvimento"/"Ainda não é possível pagar" (verdade enquanto não há Stripe)
- Termos (`legal.terms.sections.6`) dizem "calistenia e estilo militar";
  Privacidade diz IA/Stripe "planeado" — atualizar quando L1/L9 existirem
- Emails/roleta: "pagamentos ainda não estão ligados"
- `CLAUDE.md` ainda diz "BFApp nunca no hero" e cita `.selo-futuro` — o dono
  tem de o atualizar

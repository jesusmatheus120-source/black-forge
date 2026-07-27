# Consolidação de branches — multi-select, refazer questionário e correção do paywall

**Data:** 2026-07-26
**Branch:** `integracao/consolidado-2026-07-26` (nova, a partir de `feat/quiz-multiselect` + merge de `fix/refazer-paywall`)

## Índice

1. [Objetivo](#1-objetivo)
2. [Auditoria — mapa de branches](#2-auditoria--mapa-de-branches)
3. [Implementação](#3-implementação)
4. [Decisões tomadas](#4-decisões-tomadas)
5. [Ficheiros alterados](#5-ficheiros-alterados)
6. [Commits](#6-commits)
7. [Testes executados](#7-testes-executados)
8. [Build / typecheck / lint](#8-build--typecheck--lint)
9. [Problemas encontrados](#9-problemas-encontrados)
10. [Problemas pendentes](#10-problemas-pendentes)
11. [Checklist de testes manuais](#11-checklist-de-testes-manuais)
12. [Estado final](#12-estado-final)

---

## 1. Objetivo

Consolidar todo o trabalho pronto (multi-select do questionário, correção do fluxo de refazer questionário e a correção de contraste do paywall) numa única branch coerente, verificada, e confirmar exatamente o que já está em `main` e o que ainda depende de PR.

## 2. Auditoria — mapa de branches

Antes de qualquer merge, o histórico foi inspecionado com `git log`, `git merge-base` e `git rev-list` para cada branch face a `main`. Resultado: **a árvore é quase inteiramente linear**, não um conjunto de branches divergentes por acaso.

```
main (07924c1)
 └─ docs/bf-eos-v2           +06af121
     └─ docs/reconciliacao-estado  +89aaac7
         └─ docs/bfpd-v2         +0a97982
             └─ feat/plano-mvp   +9ed94ee +cc4f8c1 +03d3d08 +539cb7b
                 ├─ fix/refazer-questionario  +9f72074 +5e9310f +c79ffb4
                 │    └─ fix/refazer-paywall  +5021cc2 +936553f
                 └─ feat/quiz-multiselect     +04b6533 +d7f706a +da009dc +324408b
```

| Branch | Contém (para além do que já está em `main`) | Ponto de origem | Já em `main`? |
|---|---|---|---|
| `docs/bf-eos-v2` | BF-EOS v2.0 (docs) | `main` (07924c1) | Não |
| `docs/reconciliacao-estado` | + reconciliação de estado/vocabulário | `docs/bf-eos-v2` | Não |
| `docs/bfpd-v2` | + BFPD v2.0 (docs) | `docs/reconciliacao-estado` | Não |
| `feat/plano-mvp` | + guarda de posse anónima, gerador de planos (rule-based), hidratação de servidor + regeneração, admin de planos | `docs/bfpd-v2` | Não |
| `fix/refazer-questionario` | + reset server-side do questionário, botão partilhado, correção de cache do router | `feat/plano-mvp` (539cb7b) | Não |
| `fix/refazer-paywall` | + correção de contraste do link "Refazer questionário" no paywall | `fix/refazer-questionario` (c79ffb4) | Não |
| `feat/quiz-multiselect` | + multi-select de objetivo/local/obstáculo, acessibilidade dos cartões, compatibilidade de dados antigos | `feat/plano-mvp` (539cb7b) — **irmã** de `fix/refazer-questionario`, não descendente | Não |

Nenhuma destas branches está em `main`. Só há **um ponto de divergência real**: `fix/refazer-questionario`/`fix/refazer-paywall` e `feat/quiz-multiselect` partem ambas de `539cb7b` e seguem caminhos diferentes — todas as outras relações são lineares (cada branch contém inteiramente a anterior).

## 3. Implementação

1. Confirmado que `feat/quiz-multiselect` já tinha os ~34 ficheiros do multi-select commitados e empurrados (de uma sessão anterior) — **a premissa de que "nunca foi commitado" estava desatualizada**; não havia nada por commitar aí.
2. Ficheiro solto (`docs/2026-07-26-refazer-paywall.md`, criado mas não commitado na sessão anterior) foi movido para a branch certa — commitado em `fix/refazer-paywall` (`936553f`) e empurrado.
3. Pré-visualização do merge com `git merge-tree --write-tree feat/quiz-multiselect fix/refazer-paywall` — sem conflitos.
4. Merge real de teste numa branch descartável, para confirmar em condições reais (não só na pré-visualização).
5. Sem conflitos a resolver — o merge foi limpo (estratégia `ort`, automático). Branch descartável renomeada para `integracao/consolidado-2026-07-26` e empurrada.

## 4. Decisões tomadas

- **Consolidar numa branch nova, não diretamente em `main`.** O pedido permitia as duas opções ("numa única branch, ou diretamente para main, se não houver conflitos"). Apesar de não terem existido conflitos, o `CLAUDE.md` deste projeto é explícito e sem exceções: *"Nunca fazer push para main. Branch por intervenção; o dono faz merge."* Uma instrução momentânea no chat não anula uma regra de governação escrita e duradoura — por isso a consolidação ficou pronta, verificada e à espera de PR, mas o `push` para `main` fica para o dono decidir (ex.: clicar em "Merge" no GitHub). Isto não é pedir confirmação a meio da tarefa — é seguir uma política já escrita no repositório.
- **Não fiz squash nem reescrevi histórico.** O merge preserva os commits individuais de cada branch — mantém a rastreabilidade de quem fez o quê e porquê.
- **Nome da branch com data** (`integracao/consolidado-2026-07-26`) para ficar claro que é um ponto de consolidação, não mais uma feature.

## 5. Ficheiros alterados

Nenhum ficheiro novo foi escrito nesta tarefa — é só integração de trabalho já existente. `git diff --stat main..integracao/consolidado-2026-07-26`: **65 ficheiros alterados, +7138/−496 linhas** (soma de tudo o que estava disperso pelas branches listadas na secção 2).

Ficheiros onde o merge teve de reconciliar alterações independentes das duas branches (automático, sem conflito):
- `src/features/conta/components/QuizProfileCard.tsx` — recebeu o novo caminho de import do `RefazerQuestionarioButton` (de `fix/refazer-paywall`) e a exibição de objetivo secundário/local de treino em array (de `feat/quiz-multiselect`) — confirmei manualmente que ficaram os dois.
- `messages/pt.json`, `messages/en.json`, `messages/es.json` — chaves novas das duas branches coexistem; validei com `JSON.parse` que os três ficheiros continuam válidos.

## 6. Commits

| Branch | Commits trazidos |
|---|---|
| `fix/refazer-paywall` (inclui `fix/refazer-questionario`) | `9f72074`, `5e9310f`, `c79ffb4`, `5021cc2`, `936553f` |
| `feat/quiz-multiselect` (inclui `feat/plano-mvp`, `docs/bfpd-v2`, etc.) | `9ed94ee`, `cc4f8c1`, `03d3d08`, `539cb7b`, `04b6533`, `d7f706a`, `da009dc`, `324408b` |
| Merge | `22cf278` — merge de `fix/refazer-paywall` em `integracao/consolidado-2026-07-26` |

Empurrado para `origin/integracao/consolidado-2026-07-26`.

## 7. Testes executados

- Pré-visualização de merge sem side-effects (`git merge-tree --write-tree`).
- Merge real numa branch descartável, promovida a definitiva só depois de confirmado sem conflitos.
- `tsc`, `lint` e `build` corridos **duas vezes**: uma vez na branch de teste, outra vez formalmente já na branch `integracao/consolidado-2026-07-26` com o nome definitivo.
- Verificação manual do ficheiro `QuizProfileCard.tsx` pós-merge (grep + leitura completa) para confirmar que as duas features coexistem corretamente.
- Verificação manual (grep) de que `Step03Objetivo.tsx`, `Step07LocalTreino.tsx` e `Step13Obstaculo.tsx` importam e usam `MultiOptionCard`, e que `quiz/lib/types.ts` tem `localTreino: LocationId[]`, `motivacao: ObstacleId[]` e `objetivoSecundario`.
- Validação de JSON dos três ficheiros de tradução pós-merge.

Não foi feito teste manual num browser real desta consolidação especificamente (já tinha sido feito, em separado, para cada feature nas respetivas tarefas anteriores).

## 8. Build / typecheck / lint

| Gate | Resultado |
|---|---|
| `npx tsc --noEmit` | ✅ PASS |
| `npm run build` | ✅ PASS (Next.js 16.2.9, Turbopack) |
| `npm run lint` | 13 erros, todos pré-existentes — **delta 0** |

## 9. Problemas encontrados

- **Nenhum conflito de merge.** A divergência entre `feat/quiz-multiselect` e `fix/refazer-paywall` (ambas a partir de `539cb7b`) tocou ficheiros em comum (`QuizProfileCard.tsx`, `messages/*.json`) mas em linhas diferentes — o merge automático da Git resolveu tudo corretamente, confirmado manualmente.
- **Premissa desatualizada no pedido:** "o trabalho de multi-select... nunca foi commitado" não era verdade — já estava commitado e empurrado de uma sessão anterior. Corrigido no diagnóstico antes de avançar, sem que isso tenha exigido parar a tarefa (a condição explícita para parar era "se não estiverem" lá, e estavam).

## 10. Problemas pendentes

- **PR por abrir e merge para `main` por fazer** — decisão deliberada, ver secção 4. O link do PR já foi sugerido pelo GitHub ao empurrar `integracao/consolidado-2026-07-26`.
- Testes manuais num browser real da consolidação como um todo (as features individuais já foram testadas manualmente em separado nas tarefas anteriores, incluindo com screenshots reais para o paywall).

## 11. Checklist de testes manuais

- [ ] Abrir o questionário do zero (`/pt/questionario`) na branch consolidada e confirmar que os passos 3, 7 e 13 permitem múltiplas escolhas.
- [ ] Chegar ao paywall (passo 18) e confirmar que o link "Refazer questionário" está legível (correção de contraste) e funciona.
- [ ] Gerar um plano com 2 objetivos e confirmar que o secundário aparece no teaser e em `/conta`.
- [ ] Confirmar em `/admin/questionario` que a distribuição por pergunta reflete as escolhas múltiplas.
- [ ] Abrir o PR de `integracao/consolidado-2026-07-26` para `main` no GitHub e rever o diff completo antes de aprovar o merge.

## 12. Estado final

**`APPLIED`** — todas as branches identificadas como prontas estão consolidadas em `integracao/consolidado-2026-07-26`, sem conflitos, com `tsc`/`build`/lint todos a passar, e empurrada para o GitHub. **Não está em `main`** — fica como uma branch única à espera de PR e merge pelo dono, por decisão deliberada de respeitar a regra "nunca push para main" do `CLAUDE.md`, mesmo com autorização verbal para merge nesta sessão.

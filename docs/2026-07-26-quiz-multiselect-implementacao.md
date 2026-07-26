# Seleção múltipla no questionário — objetivo, local de treino e obstáculo

**Data:** 2026-07-26
**Branch:** `feat/quiz-multiselect`

## Índice

1. [Objetivo](#1-objetivo)
2. [Auditoria](#2-auditoria)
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

Três perguntas do questionário só permitiam escolher uma opção quando, na prática, várias pessoas têm mais do que uma resposta válida em simultâneo: objetivo (ex. perder gordura *e* ganhar massa), local de treino (ex. ginásio *e* casa) e obstáculo (ex. falta de tempo *e* falta de motivação). Esta tarefa implementa multi-select nos três casos, com decisões de produto já fechadas pelo dono (sem alternativas a devolver), mantendo total compatibilidade com respostas e planos já gravados no formato antigo.

## 2. Auditoria

A auditoria completa (Fase 1) já tinha sido feita, apresentada e aprovada numa tarefa anterior — ver `docs/2026-07-26-quiz-multiselect-auditoria.md`. Resumo do que importa para esta implementação:

- **Objetivo** indexa `GOAL_PRESCRIPTION` (reps, tempo, descanso, condicionamento) — é a espinha dorsal do plano. Nunca pode haver dois objetivos com peso igual sem o plano perder foco.
- **Local de treino** só entrava como filtro rígido em `isAllowed()` — impacto médio, sem tocar em tabelas de prescrição.
- **Obstáculo** só alimenta `HABITS_BY_OBSTACLE` — impacto baixo, não define a estrutura do plano.
- `areasFoco` e `limitacoes` já eram multi-select e já funcionavam ponta a ponta — provaram que o padrão era viável.
- Lacuna de acessibilidade pré-existente: nem `BigOptionCard` nem `MultiOptionCard` tinham `aria-checked`/`aria-pressed`.

## 3. Implementação

### Objetivo (passo 3) — multi com principal, máximo 2

`objetivo: GoalId | null` mantém-se como principal, sem alteração ao seu papel. Adicionado `objetivoSecundario: GoalId | null`. `GOAL_PRESCRIPTION[objetivo]` continua a mandar sozinho na prescrição base (reps, tempo, descanso, condicionamento) e na divisão semanal — **nunca alterado por esta tarefa**. O secundário só:
- acrescenta um padrão de condicionamento a dias que de outra forma não o teriam, se o secundário o pedir e o principal não (`buildDay` em `generator.ts`);
- soma às recomendações por objetivo (`protein_intake`, `hydration`) tal como o principal (`buildRecommendations`).

UI: até 2 escolhas, o primeiro toque é sempre o principal. Cartão "Principal" e "Secundário" com um botão explícito "Tornar principal" para trocar sem ter de desselecionar nada. Ao desselecionar o principal com um secundário presente, este é promovido automaticamente — nunca fica um secundário órfão.

### Local de treino (passo 7) — multi, sem limite

`localTreino: LocationId | null` → `LocationId[]`. `isAllowed()` deixou de ler `profile.location` diretamente e passou a receber o local de UM dia específico. **Regra para locais mistos:** cada dia de treino usa exatamente um local, escolhido ciclicamente pelos locais selecionados (`profile.location[(dayIndex - 1) % profile.location.length]`) — nunca mistura exercícios de locais diferentes no mesmo dia. Foi a opção mais simples que aproveita por completo os locais todos (em vez de reduzir ao denominador comum, que podia esvaziar pools inteiros consoante a combinação de locais escolhida).

### Obstáculo (passo 13) — multi, máximo 2

`motivacao: ObstacleId | null` → `ObstacleId[]`. `buildHabits()` passou a unir as listas de hábitos de todos os obstáculos escolhidos, sem duplicados, com `visible_streak` garantido e o total sempre limitado a 3.

### Acessibilidade (afeta todo o questionário)

`BigOptionCard` (single-select) ganhou `role="radio"` + `aria-checked`. `MultiOptionCard` (multi-select) ganhou `role="checkbox"` + `aria-checked`. Ambos ganharam `type="button"` explícito e anel de foco visível (`focus-visible:ring-2`) — não tinham nenhum dos dois antes. Todos os grupos de opções (passos 1→ não, ver secção 10; 3, 7, 10, 11, 13, 14) ganharam `role="radiogroup"`/`role="group"` com `aria-label` e navegação por setas (`optionGroupKeyNav.ts`, novo utilitário partilhado — move o foco entre opções como um `<input type="radio">` nativo, nunca substitui Enter/Espaço/clique).

## 4. Decisões tomadas

- **Tipos do objetivo:** `objetivo` (principal, inalterado) + `objetivoSecundario` (novo, opcional) — não um array `{primary, secondary}` nem `goal: GoalId[]`. Minimiza alteração em `TrainingPlan`, `PlanSummary` e `PlanTeaser`, que continuam a tratar `goal` como escalar em todo o lado onde já era lido assim.
- **Locais mistos:** rotação de um local por dia (ver secção 3), não denominador comum. Explicado e justificado acima.
- **Compatibilidade de dados: normalizar na leitura, sem migração.** `toArray()` (novo, `quiz/lib/compat.ts`) aceita string única (formato antigo) ou array (formato novo) e devolve sempre array. Aplicado em: `normalize.ts` (perfil do gerador), `quiz/lib/queries.ts` (hidratação do questionário e `/conta`), `plan/lib/validate.ts` (revalidação de planos já gerados, incluindo `summary.location` guardado como string antes desta tarefa), `admin/lib/queries.ts` (estatísticas) e a exportação CSV do admin.
- **`PLAN_SCHEMA_VERSION` não foi incrementado.** A mudança é aditiva e retrocompatível (o validador aceita os dois formatos) — a própria política documentada no ficheiro só pede incremento para mudanças incompatíveis.
- **Admin — estatísticas:** `getQuizQuestionStats` passou a contar cada opção escolhida separadamente (uma pessoa com 2 objetivos conta uma vez em cada), com `totalAnswered` a continuar a significar "pessoas", não "escolhas" — por isso a soma pode exceder o total, e a UI (`QuizSection.tsx`) agora avisa disso e limita as barras a 100%. `areasFoco` e `limitacoes` foram incluídos na distribuição (antes excluídos só por limitação técnica da função, já resolvida).
- **Step17 (resultado):** com até 2 obstáculos, o parágrafo narrativo usa só o primeiro (o principal) — elaborar sobre os dois tornaria o texto pesado sem ganho de clareza. Não pedido explicitamente, decisão de âmbito para manter o ecrã coerente com o novo tipo.
- **Não tocado:** `BodyTypeCard` (passos 4 e 5) e o cartão de Step01Sexo (markup próprio, não usa `BigOptionCard`) ficaram de fora da correção de acessibilidade — a tarefa nomeou especificamente `BigOptionCard`/`MultiOptionCard`. Fica identificado como lacuna semelhante para uma tarefa futura.

## 5. Ficheiros alterados

| Ficheiro | Tipo |
|---|---|
| `src/features/quiz/lib/compat.ts` | novo |
| `src/features/quiz/components/shared/optionGroupKeyNav.ts` | novo |
| `src/features/quiz/lib/types.ts` | alterado |
| `src/features/quiz/lib/constants.ts` | alterado |
| `src/features/quiz/lib/validate.ts` | alterado |
| `src/features/quiz/lib/buildPayload.ts` | alterado |
| `src/features/quiz/lib/queries.ts` | alterado |
| `src/features/quiz/store/useQuizStore.ts` | alterado |
| `src/features/quiz/components/QuizHydrator.tsx` | alterado |
| `src/features/quiz/components/shared/BigOptionCard.tsx` | alterado |
| `src/features/quiz/components/shared/MultiOptionCard.tsx` | alterado |
| `src/features/quiz/components/steps/Step03Objetivo.tsx` | reescrito |
| `src/features/quiz/components/steps/Step07LocalTreino.tsx` | reescrito |
| `src/features/quiz/components/steps/Step13Obstaculo.tsx` | reescrito |
| `src/features/quiz/components/steps/Step10Areas.tsx` | alterado (só acessibilidade) |
| `src/features/quiz/components/steps/Step11Limitacoes.tsx` | alterado (só acessibilidade) |
| `src/features/quiz/components/steps/Step14Compromisso.tsx` | alterado (só acessibilidade) |
| `src/features/quiz/components/steps/Step17Resultado.tsx` | alterado |
| `src/features/plan/lib/types.ts` | alterado |
| `src/features/plan/lib/normalize.ts` | alterado |
| `src/features/plan/lib/generator.ts` | alterado |
| `src/features/plan/lib/validate.ts` | alterado |
| `src/features/plan/lib/queries.ts` | alterado |
| `src/features/plan/components/QuizPlanTeaser.tsx` | alterado |
| `src/features/conta/components/QuizProfileCard.tsx` | alterado |
| `src/features/admin/lib/queries.ts` | alterado |
| `src/features/admin/components/sections/QuizSection.tsx` | alterado |
| `src/app/admin/questionario/export/route.ts` | alterado |
| `messages/pt.json`, `messages/en.json`, `messages/es.json` | alterado |

Nenhuma migração de base de dados — `answers`/`sensitive_answers` (jsonb) e `training_plans.plan` (jsonb) já aceitam a forma nova sem alteração de esquema.

## 6. Commits

| Hash | Mensagem |
|---|---|
| `04b6533` | feat: multi-select for goal, training location and obstacle |
| `d7f706a` | i18n: copy for multi-select goal/location/obstacle steps |
| `da009dc` | docs: reports for quiz redo fix and multi-select audit/implementation |

Todos empurrados para `origin/feat/quiz-multiselect`. PR ainda por abrir; sem merge para `main`.

## 7. Testes executados

- `tsc --noEmit` e `npm run build` completos.
- Lint com verificação de delta.
- Script ad-hoc (`tsx`, apagado no fim, não commitado) a chamar `defaultPlanGenerator.generate()` diretamente com dois perfis contrastantes — ver secção 9 do relatório de entrega abaixo.
- Verificação manual de tipos/paridade de traduções pt/en/es (script Node).

Testes manuais num browser real: **por fazer** — ver secção 11.

## 8. Build / typecheck / lint

| Gate | Resultado |
|---|---|
| `npx tsc --noEmit` | ✅ PASS |
| `npm run build` | ✅ PASS (Next.js 16.2.9, Turbopack) |
| `npm run lint` | 13 erros, todos pré-existentes — **delta 0** |
| Paridade de traduções pt/en/es | ✅ confirmada |

## 9. Problemas encontrados

Nenhum problema de segurança, concorrência ou hidratação foi encontrado nesta implementação (revisão feita durante o próprio desenvolvimento, não como passo separado). Ponto que exigiu atenção e ficou registado como decisão (secção 4): `plan/lib/queries.ts` revalida sempre o plano guardado a cada leitura (`toStoredPlan` → `validateTrainingPlan`) — se o validador não aceitasse o formato antigo de `summary.location`, **todos os planos gerados antes desta tarefa deixariam de renderizar**, mostrando "falhou" a utilizadores que já tinham um plano perfeitamente válido. Foi por isso que a compatibilidade em `plan/lib/validate.ts` teve de ser tratada com o mesmo cuidado que `normalize.ts`, não só as respostas do questionário.

### Dois planos de exemplo (perfis contrastantes)

**Perfil A** — um objetivo, iniciante, sem equipamento, sem limitações:
`fat_loss` · `occasional` · `home_no_equipment` · 3 dias × 30 min · foco em abs/full_core

- 3 dias, todos `full_body` (divisão de iniciante mesmo com 3 dias, como já era).
- `recommendations`: `warmup_always, form_over_reps, progressive_overload, start_conservative, hydration, sleep, track_sessions`.
- `habits`: `two_minute_rule, prepare_night_before, visible_streak` (vem só de `no_time`).
- `adaptedForLimitations`: `false`.

**Perfil B** — dois objetivos, avançado, dois locais, uma limitação:
principal `muscle_gain` + secundário `fat_loss` · `consistent` · `gym` + `home_equipment` · 5 dias × 55 min · foco em chest/back/arms/shoulders · limitação `knee` · obstáculos `no_motivation` + `habit_difficulty`

- 5 dias: `push, pull, lower, upper, core_conditioning` — locais alternam por dia (dia 1 e 3 e 5 num local, dia 2 e 4 noutro), nunca misturados no mesmo dia.
- `recommendations`: inclui **`protein_intake`** (do principal `muscle_gain`) **e `hydration`** (do secundário `fat_loss`) — confirma que o secundário influencia mesmo as recomendações, sem tocar na prescrição base.
- `habits`: `never_miss_twice, visible_streak, two_minute_rule` — união de `HABITS_BY_OBSTACLE['no_motivation']` e `HABITS_BY_OBSTACLE['habit_difficulty']`, sem duplicados, limitado a 3.
- `adaptedForLimitations`: `true` (a limitação no joelho excluiu pelo menos um exercício que seria elegível).

Ambos os JSON completos foram inspecionados manualmente linha a linha durante o desenvolvimento; o script usado para os gerar não foi commitado (não fazia parte do pedido, só serviu de verificação).

## 10. Problemas pendentes

- Testes manuais num browser real (checklist na secção 11) — nada foi clicado numa página real ainda.
- `BodyTypeCard` (passos 4/5) e o markup de Step01Sexo continuam sem `aria-checked`/`role` — fora do âmbito desta tarefa (que nomeou só `BigOptionCard`/`MultiOptionCard`), mas é a mesma classe de lacuna.
- PR ainda não aberto no GitHub (link já sugerido pelo `git push`, abertura e merge ficam com o dono).

## 11. Checklist de testes manuais

- [ ] Passo 3: selecionar 1 objetivo, avançar — plano gerado com um único objetivo, sem secundário visível no teaser/`/conta`.
- [ ] Passo 3: selecionar 2 objetivos — o primeiro fica marcado "Principal"; clicar "Tornar principal" no secundário troca os dois sem perder a seleção.
- [ ] Passo 3: tentar selecionar um 3.º objetivo — toast "já escolheste 2", nenhuma alteração de estado.
- [ ] Passo 3: desselecionar o principal com um secundário escolhido — o secundário é promovido a principal automaticamente.
- [ ] Passo 7: selecionar 2 locais (ex. ginásio + casa) — plano final tem dias alternando entre os dois, nunca exercícios misturados no mesmo dia.
- [ ] Passo 13: selecionar 2 obstáculos — hábitos sugeridos no plano são a união das duas listas, sem repetidos.
- [ ] Passo 13: tentar um 3.º obstáculo — toast de limite, nenhuma alteração.
- [ ] Navegação por teclado: Tab entra no grupo de opções, setas movem o foco entre cartões, Enter/Espaço seleciona; testar em Step03, Step07, Step10, Step11, Step13, Step14.
- [ ] Leitor de ecrã (VoiceOver/NVDA): cada opção anuncia "selecionado"/"não selecionado" e o grupo anuncia o título da pergunta.
- [ ] **Compatibilidade de dados**: abrir (ou simular, via SQL/admin) uma resposta de questionário gravada ANTES desta tarefa (`localTreino`/`motivacao` como string) e confirmar que `/conta`, o teaser e o gerador continuam a funcionar sem erro.
- [ ] **Compatibilidade de planos antigos**: abrir um plano já gerado antes desta tarefa (`summary.location` como string) em `/conta` e no admin (`/admin/planos`) — tem de continuar a renderizar, nunca aparecer como "falhou".
- [ ] Painel admin (`/admin/questionario`): a distribuição por pergunta mostra objetivo/local/obstáculo com o aviso "pode exceder o total" quando aplicável, e as barras nunca ultrapassam 100% visualmente.
- [ ] Exportação CSV do admin: coluna `local_treino` mostra os vários locais separados por "; ", sem quebrar o CSV.
- [ ] Regenerar plano depois de mudar de 1 para 2 objetivos (ou vice-versa) — nova versão reflete a mudança, versão anterior marcada `superseded`, nunca apagada.

## 12. Estado final

**`APPLIED`** — código no repositório, build/typecheck/lint corridos, commits empurrados para `origin/feat/quiz-multiselect`. Não é ainda `VERIFIED` — falta a checklist de testes manuais da secção 11 num browser real. Sem merge para `main`.

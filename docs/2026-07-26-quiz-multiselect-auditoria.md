# Relatório — Seleção múltipla no questionário (auditoria)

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

Várias perguntas do questionário só permitem escolher **uma** opção quando na prática deviam permitir várias (exemplo dado pelo dono: objetivo — "perder gordura" e "ganhar massa" ao mesmo tempo é um pedido comum e legítimo). Esta tarefa foi pedida em duas fases: primeiro auditar sem tocar em código, depois trazer opções de decisão de produto antes de qualquer implementação.

## 2. Auditoria

Levantamento completo dos 18 passos do questionário: tipo de input atual, se vive em `answers` ou `sensitive_answers`, e forma do valor guardado.

| Passo | Pergunta | Tipo atual | Onde vive |
|---|---|---|---|
| 1 | Sexo | single | `answers.sexo` |
| 2 | Idade | single (slider) | `answers.idade` |
| 3 | Objetivo | single | `sensitive_answers.objetivo` |
| 4 | Corpo atual | single | `sensitive_answers.tipoCorpoAtual` |
| 5 | Corpo desejado | single | `sensitive_answers.tipoCorpoDesejado` |
| 6 | Experiência | single (escala) | `answers.experiencia` |
| 7 | Local de treino | single | `answers.localTreino` |
| 8 | Frequência (dias) | numérico | `answers.diasSemana` |
| 9 | Duração da sessão | numérico | `answers.tempoSessao` |
| 10 | Áreas de foco | **multi** (já feito) | `answers.areasFoco` |
| 11 | Limitações | **multi** (já feito) | `sensitive_answers.limitacoes` |
| 12 | Água | single (slider) | `answers.agua` |
| 13 | Obstáculo/motivação | single | `sensitive_answers.motivacao` |
| 14 | Compromisso | single (escala) | `answers.compromisso` |
| 15 | Email + RGPD | texto/checkbox | `answers.email` / `answers.rgpd` |
| 16-17 | Análise/Resultado | sem input | — |
| 18 | Plano (paywall) | single | `answers.selectedPlan` |

**Deliberadamente single (não mexer):** sexo, idade, corpo atual/desejado, água, compromisso, experiência, frequência, duração, plano de pagamento — são estados mutuamente exclusivos ou quantidades escalares por natureza.

**Limitação acidental — candidatos reais a multi-select:**
- Objetivo (o caso mais delicado)
- Obstáculo/motivação (impacto menor)
- Local de treino (impacto médio)

### Impacto a jusante (rastreado por grep, ficheiro a ficheiro)

**Objetivo — impacto profundo, atravessa todo o pipeline:**
- `generator.ts`: `GOAL_PRESCRIPTION` é uma tabela indexada por um objetivo — é a espinha dorsal do plano inteiro (reps, tempo, descanso, condicionamento).
- `types.ts`: `NormalizedQuizProfile.goal`, `TrainingPlan.goal`, `PlanSummary.goal`, `PlanTeaser.goal` — todos `GoalId` escalar não-anulável, persistidos assim em `training_plans.plan` (jsonb).
- `QuizPlanTeaser.tsx` e `QuizProfileCard.tsx` (`/conta`): chamam `tGoal(objetivo)` com uma única chave de tradução — um array parte isto.
- `admin/lib/queries.ts` (`getQuizQuestionStats`): assume valor escalar para a distribuição por opção; um array viraria uma única chave em vez de contar cada objetivo em separado.

**Motivação/obstáculo — impacto contido:** só afeta `HABITS_BY_OBSTACLE` (lookup de 2 hábitos-base), não a estrutura do plano.

**Local de treino — impacto médio:** só um filtro rígido em `isAllowed()` (`ex.locations.includes(profile.location)`); mudar para "qualquer um dos locais" é trocar `.includes()` por `.some()`.

**Áreas de foco e limitações** — já multi-select e já funcionam ponta a ponta (gerador, admin, `/conta`) — prova que o padrão já é viável no resto do sistema.

> **Nota de acessibilidade:** nem `BigOptionCard` nem `MultiOptionCard` têm `aria-checked`/`aria-pressed` hoje — lacuna já existente, a resolver quando a implementação for desenhada.

## 3. Implementação

**Não iniciada.** Só a Fase 1 (auditoria) foi pedida e executada nesta sessão. A Fase 2 (decisão de produto — como tratar objetivo/motivação/localTreino, com opções e trade-offs) ainda não foi apresentada nem decidida.

## 4. Decisões tomadas

Nenhuma. A auditoria foi apresentada e aprovada pelo dono como base factual; a decisão de produto sobre o desenho do multi-select (ex.: objetivo continuar single com copy melhorada vs. permitir múltiplos com escolha de prioridade vs. permitir múltiplos e o gerador combinar) fica pendente.

## 5. Ficheiros alterados

Nenhum. Tarefa só de leitura/análise nesta sessão.

## 6. Commits

Nenhum. Branch `feat/quiz-multiselect` criada, sem commits.

## 7. Testes executados

Não aplicável — nenhum código foi escrito.

## 8. Build / typecheck / lint

Não aplicável — nenhum código foi escrito.

## 9. Problemas encontrados

Nenhum problema de código (não há código). Encontrado na auditoria: lacuna de acessibilidade pré-existente nos componentes `BigOptionCard`/`MultiOptionCard` (sem `aria-checked`/`aria-pressed`), a considerar no desenho da implementação futura.

## 10. Problemas pendentes

- Decisão de produto sobre o tratamento de `objetivo` (o caso de maior impacto).
- Decisão de produto sobre `motivacao` e `localTreino`.
- Estratégia de compatibilidade para dados já gravados como string, caso os campos passem a array.
- Desenho do componente de multi-select partilhado, incluindo a correção da lacuna de acessibilidade encontrada.

## 11. Checklist de testes manuais

Não aplicável nesta fase — sem implementação ainda.

## 12. Estado final

Auditoria concluída e aprovada. **Nenhum código foi escrito** (não se aplica o vocabulário `WRITTEN`/`APPLIED`/`VERIFIED` a esta fase, exceto para dizer que continua tudo por escrever). Tarefa em pausa, à espera de decisão de produto do dono antes de qualquer implementação.

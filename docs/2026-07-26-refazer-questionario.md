# Relatório final — Permitir refazer o questionário

**Data:** 2026-07-26
**Branch:** `fix/refazer-questionario`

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

Um utilizador que já tinha completado o questionário ficava preso: abrir `/questionario` caía direto no passo 18 (paywall), sem forma de recomeçar. A única "saída" era limpar o `localStorage` à mão ou abrir uma janela anónima. Isto afetava tanto visitantes anónimos como utilizadores autenticados.

Objetivo: criar um caminho real para refazer o questionário — dentro do próprio questionário (passo 18) e em `/conta` — mantendo o plano ativo intocado até o novo questionário estar concluído, e reutilizando o mecanismo de regeneração de plano já existente.

## 2. Auditoria

Feita antes de qualquer alteração de código (FASE 1), com as seguintes conclusões:

- `currentStep` da store Zustand persiste em `localStorage` — uma vez em 18, fica sempre em 18 nesse browser.
- `QuizHydrator` também hidrata a partir do servidor (`quiz_responses.current_step`) sempre que o `localStorage` estiver vazio — por isso mesmo um browser novo ou dispositivo diferente saltava para o passo 18 se foi lá que a pessoa ficou da última vez.
- O commit `03d3d08` (já existente antes desta tarefa) tinha implementado hidratação de servidor e regeneração automática do plano quando as respostas mudam (`generatePlanAction` compara `quiz_responses.updated_at` com `training_plans.generated_at`) — este mecanismo já funcionava e não precisou de ser tocado.
- O botão "Refazer questionário" já existia em `/conta` (dentro de `QuizProfileCard`), mas só limpava o store **local** (`useQuizStore.reset()`) e navegava — nunca tocava no servidor. Resultado: `QuizHydrator` lia a linha antiga completa no carregamento seguinte e repunha tudo, saltando de volta para o passo 18. O botão existia e estava ligado, mas não fazia nada de útil — um beco sem saída.
- Dentro do próprio questionário (passo 18) não existia nenhuma entrada para refazer.
- Comportamento idêntico para anónimos e autenticados.

## 3. Implementação

| Peça | Descrição |
|---|---|
| `resetQuizProgressAction()` | Server action nova que repõe no servidor `current_step=1, completed=false, answers={}, sensitive_answers={}`. Nunca toca em `special_consent*` nem em `training_plans`. |
| `RefazerQuestionarioButton` | Componente partilhado (movido para a feature do quiz) — espera pelo reset do servidor **antes** de limpar o store local e navegar. Mostra confirmação nativa exceto quando não há nada a perder. |
| Entrada no passo 18 | Link discreto no paywall, para quem chega lá com um questionário antigo. |
| Entrada em `/conta` | Reaproveitada e corrigida (já existia visualmente, estava desligada na prática). |

A regeneração do plano **não** foi reimplementada — continua a acontecer apenas quando o novo questionário chega ao passo 16, via `generatePlanAction` (mecanismo pré-existente).

## 4. Decisões tomadas

- **Reset limpa por completo `answers`/`sensitive_answers`**, em vez de só avançar `current_step` — para o formulário aparecer mesmo vazio, como pedido, e não com respostas antigas pré-preenchidas.
- **`special_consent*` nunca é tocado** — o consentimento Artigo 9.º já dado mantém-se válido ao longo de qualquer redo, evitando pedir de novo uma autorização já concedida.
- **Navegação por recarregamento completo (`window.location.href`), não `router.push`** — decidido na revisão técnica final, para eliminar por completo a dependência do Router Cache do Next.js (ver secção 9).
- **Confirmação via `window.confirm` nativo**, não um modal customizado — mais simples, acessível de origem (teclado, leitor de ecrã), consistente com o pedido de "diálogo simples, sem drama".
- **Ficheiro do botão movido** de `src/features/conta/components/` para `src/features/quiz/components/shared/` — a lógica de reset pertence à feature do quiz, não à de conta. Assinalado como aviso de handover para o outro programador do repositório.

## 5. Ficheiros alterados

| Ficheiro | Tipo |
|---|---|
| `src/features/quiz/lib/actions.ts` | novo |
| `src/features/quiz/components/shared/RefazerQuestionarioButton.tsx` | novo (movido) |
| `src/features/conta/components/RefazerQuestionarioButton.tsx` | apagado |
| `src/features/conta/components/QuizProfileCard.tsx` | alterado |
| `src/features/quiz/components/steps/Step18Paywall.tsx` | alterado |
| `messages/pt.json` | alterado |
| `messages/en.json` | alterado |
| `messages/es.json` | alterado |

Nenhuma migração de base de dados foi necessária — `answers`/`sensitive_answers` já são `jsonb` e aceitam string ou objeto vazio sem alteração de esquema.

## 6. Commits

| Hash | Mensagem |
|---|---|
| `9f72074` | fix: allow redoing the questionnaire from a completed state |
| `5e9310f` | i18n: add copy for the redo-questionnaire confirmation and CTA |
| `c79ffb4` | fix: make redo-questionnaire navigation cache-proof, fix confirm copy |

Todos empurrados para `origin/fix/refazer-questionario`. Sem merge para `main`.

## 7. Testes executados

- Verificação estática de tipos (`tsc`).
- Build completo de produção.
- Lint com verificação de delta face à baseline.
- Script Node ad-hoc para confirmar paridade de chaves de tradução entre `pt.json`, `en.json` e `es.json`.
- Revisão manual de código (linha a linha) para race conditions, concorrência, segurança, hidratação e UX — feita a pedido explícito antes do fecho da feature.

Testes manuais num browser real: **por fazer** (ver secção 11).

## 8. Build / typecheck / lint

| Gate | Resultado |
|---|---|
| `npx tsc --noEmit` | ✅ PASS |
| `npm run build` | ✅ PASS (Next.js 16.2.9, Turbopack) |
| `npm run lint` | 13 erros, todos pré-existentes — **delta 0** |
| Paridade de traduções pt/en/es | ✅ confirmada |

## 9. Problemas encontrados

Encontrados e corrigidos na revisão técnica final:

1. **Dependência oculta do Router Cache do Next.js.** A navegação usava `router.push('/questionario')`. Se essa rota já estivesse em cache no browser (comportamento por omissão do Next para rotas dinâmicas, sem `staleTimes` customizado em `next.config.ts`), a navegação podia mostrar a versão antiga de `/questionario` em vez de pedir dados novos ao servidor — quebrando a garantia de "nunca hidrata dados antigos". **Corrigido:** troca para `window.location.href`, que elimina esta dependência por completo, independentemente de versões futuras do Next.
2. **Copy do diálogo de confirmação impreciso.** Dizia que as respostas seriam substituídas "assim que concluíres o novo questionário" — na realidade são apagadas de imediato ao confirmar; só o plano é que persiste até à conclusão. **Corrigido** em pt/en/es.

Riscos identificados e conscientemente aceites (não são regressões desta tarefa, são estruturais e pré-existentes):

- Corrida teórica entre um pedido `/api/quiz/save` ainda em voo e o reset — janela extremamente estreita, atenuada pelo diálogo de confirmação (que bloqueia a thread principal do browser).

## 10. Problemas pendentes

- Nenhum problema de código conhecido em aberto.
- Falta a verificação `VERIFIED` — correr a checklist da secção 11 num browser real.
- PR ainda não aberto no GitHub (link já sugerido pelo `git push`, abertura e merge ficam com o dono).

## 11. Checklist de testes manuais

- [ ] Anónimo sem quiz feito: `/questionario` começa no passo 1.
- [ ] Anónimo com quiz completo: refazer a partir do passo 18 → confirma → recarrega em `/questionario` no passo 1, formulário vazio.
- [ ] Autenticado, sem plano: `/conta` → "Fazer o questionário" (sem diálogo de confirmação) → passo 1.
- [ ] Autenticado, com plano gerado: refazer em `/conta` → confirma → plano antigo continua visível em `/conta` enquanto o novo questionário está a meio.
- [ ] Concluir o novo questionário até ao passo 16 → plano regenerado (nova versão, antiga marcada `superseded`).
- [ ] Refazer duas vezes seguidas sem terminar → sem erro, sem linhas duplicadas.
- [ ] Cancelar o diálogo de confirmação → nada muda.
- [ ] Simular falha de rede na ação de reset (DevTools offline) → mostra erro, não navega, não limpa o store.
- [ ] Completar o quiz, ir para `/conta` por navegação normal (sem recarregar manualmente), clicar "Refazer" → confirmar que aterra mesmo no passo 1 (valida a correção do Router Cache).

## 12. Estado final

**`APPLIED`** — código no repositório, build/typecheck/lint corridos, commits empurrados para `origin/fix/refazer-questionario`.

Não é ainda **`VERIFIED`** — falta o teste manual ponta a ponta num browser real (checklist da secção 11). Sem push para `main`.

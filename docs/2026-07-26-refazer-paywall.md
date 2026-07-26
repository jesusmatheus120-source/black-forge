# Refazer questionário a partir do paywall não aparece

**Data:** 2026-07-26
**Branch:** `fix/refazer-paywall` (a partir de `fix/refazer-questionario`, que tem o commit `9f72074`)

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

O commit `9f72074` tinha acrescentado ao ecrã do paywall (passo 18) uma entrada discreta "Não é isto que procuras? Refazer questionário", para quem chega lá com um questionário antigo. Em `localhost:3000/pt/questionario`, essa entrada não aparecia visualmente. Diagnosticar a causa real antes de corrigir, e garantir que fica sempre visível sem competir com o CTA principal.

## 2. Auditoria

Verificação por ordem, com prova para cada ponto:

1. **O código do commit `9f72074` está na branch?** Sim. `git log --oneline fix/refazer-questionario` mostra o commit, e `git show fix/refazer-questionario:.../Step18Paywall.tsx` confirma o import e o uso de `RefazerQuestionarioButton` no ficheiro. (Nota: este commit **não está mergeado em `main` nem em `feat/plano-mvp`** — confirmado com `git merge-base --is-ancestor 9f72074 origin/main` → `NO`. Só existe em `fix/refazer-questionario`, empurrado para o GitHub mas sem PR fechado. Se o ambiente onde correste `localhost:3000` estiver a servir outra branch, essa é uma causa alternativa a considerar — mas não é a que encontrei nesta branch, ver abaixo.)
2. **`Step18Paywall.tsx` é o componente certo?** Sim — `QuizShell.tsx` mapeia `STEPS[18] = Step18Paywall`, e o conteúdo (`título "O teu plano está pronto"`, secção "TUDO O QUE ESTÁ INCLUÍDO", cartões de preço) bate certo com o que descreveste. Não existe nenhum outro componente de paywall.
3. **Está escondida por alguma condição?** Não. O bloco `<RefazerQuestionarioButton .../>` está fora de qualquer `if`/renderização condicional — faz parte do JSX principal, sempre montado quando o passo 18 é mostrado.
4. **Está renderizada mas invisível?** **Sim — esta é a causa real.** A cor do texto era `text-[#5A5A5D]` sobre um fundo praticamente preto (`#050505`, com um brilho dourado muito ténue). Contraste calculado: **≈2,96:1** — muito abaixo do mínimo de 4,5:1 (WCAG AA) para texto normal. Confirmei visualmente com um browser real (ver secção 7): o texto está lá, no sítio certo, mas lê-se como uma mancha cinzenta quase impercetível — exatamente "não aparece" na prática, mesmo estando no DOM.
5. **As chaves de tradução existem?** Sim. `quiz.step18.refazerCta` resolve para "Não é isto que procuras? Refazer questionário" em `messages/pt.json`, e `quiz.refazer.confirmar`/`quiz.refazer.erro` (usadas dentro do `RefazerQuestionarioButton`) também existem e resolvem. Não há chave em falta.

**Causa real: ponto 4 — contraste insuficiente, não uma condição de código, nem tradução em falta, nem componente errado.**

## 3. Implementação

Correção de uma linha em `src/features/quiz/components/steps/Step18Paywall.tsx:174`:

```diff
- className="text-[11px] font-semibold text-[#5A5A5D] underline underline-offset-2 hover:text-[#D4A017] transition-colors"
+ className="text-xs font-semibold text-[#8A8A8A] underline underline-offset-2 hover:text-[#D4A017] transition-colors"
```

`#8A8A8A` já é usado noutro sítio deste mesmo ficheiro (texto secundário dos cartões de plano) — não é uma cor nova, é reaproveitar um tom já validado no design do próprio ecrã. Contraste novo contra `#050505`: **≈5,9:1**, acima do mínimo AA. `text-xs` (12px) em vez de `text-[11px]`, ligeiro aumento de legibilidade.

A posição não mudou — continua no cabeçalho, logo a seguir à nota de personalização, antes dos cartões de preço. Isto já satisfazia "visível sem precisar de scroll até ao fim da página" (está perto do topo, não do fim) e "não compete com o CTA principal" (fica longe da barra fixa `DESBLOQUEAR O MEU PLANO`). Mudar para a barra fixa arriscava competir visualmente com o CTA principal — o problema real era o contraste, não a posição, por isso não mexi na posição.

Nenhum mecanismo novo: continua a usar `RefazerQuestionarioButton` (o partilhado, `src/features/quiz/components/shared/`), o mesmo diálogo de confirmação e o mesmo `resetQuizProgressAction` server-side já implementados.

## 4. Decisões tomadas

- **Só a cor/tamanho do texto, não a posição.** Justificado acima — o diagnóstico apontou para contraste, não para posicionamento.
- **Reaproveitar `#8A8A8A`** (já usado no mesmo ficheiro) em vez de inventar uma cor nova — consistência com o resto do ecrã.
- **Não tocar em preços, selos ou copy de marketing** — só a classe CSS de um elemento que já existia.

## 5. Ficheiros alterados

| Ficheiro | Linha | Alteração |
|---|---|---|
| `src/features/quiz/components/steps/Step18Paywall.tsx` | 174 | Cor do link de `#5A5A5D` (contraste ~2,96:1) para `#8A8A8A` (contraste ~5,9:1); `text-[11px]` → `text-xs` |

## 6. Commits

Nenhum ainda — a aguardar autorização explícita (CLAUDE.md: "Nunca commitar sem ser pedido"). Alteração pronta na árvore de trabalho de `fix/refazer-paywall`.

## 7. Testes executados

Confirmação visual com um browser real (Playwright + Chromium headless), não só leitura de código:

- Servidor de dev (`npm run dev`) arrancado localmente.
- Estado do questionário injetado diretamente no `localStorage` (`bf-quiz-v1`) para saltar para o passo 18 sem responder a tudo.
- **Screenshot "antes"** (código original, `#5A5A5D`): o link está visível no DOM mas ilegível a olho nu — confirma a causa.
- **Screenshot "depois"** (com a correção): o link lê-se claramente, sem competir com os cartões de preço nem com o CTA principal.
- **Ciclo completo**: clicar no link → diálogo de confirmação nativo aparece com o texto certo → aceitar → `localStorage` fica com `currentStep: 1` e todos os campos limpos → recarregamento completo → ecrã mostra "Qual é o teu sexo?" (passo 1/18), nada selecionado.

Nota técnica: o sandbox não tinha as bibliotecas de sistema do Chromium headless (`libnspr4`, `libnss3`, `libasound2`) nem acesso root para as instalar via `apt-get install`. Contornei descarregando os `.deb` com `apt-get download` (não precisa de root) e extraindo-os com `dpkg -x` para uma pasta temporária, apontando `LD_LIBRARY_PATH` para lá — nada disto tocou no sistema nem ficou no repositório.

## 8. Build / typecheck / lint

| Gate | Resultado |
|---|---|
| `npx tsc --noEmit` | ✅ PASS |
| `npm run build` | ✅ PASS (Next.js 16.2.9, Turbopack) |
| `npm run lint` | 13 erros, todos pré-existentes — **delta 0** |

## 9. Problemas encontrados

- **A causa raiz não era a que o relatório original do commit `9f72074` esperava** (posição/condição) — era contraste de cor, um problema de acessibilidade real que já tinha sido sinalizado como risco geral na tarefa de multi-select mas não tinha sido verificado neste elemento específico.
- **Achado colateral (não corrigido, só registado):** o commit `9f72074` nunca chegou a `main` nem a `feat/plano-mvp` — só existe em `fix/refazer-questionario`. Se o ambiente de teste local estiver a correr outra branch, o sintoma "não aparece" também se explicaria por aí. Ambas as causas foram verificadas nesta branch; a de contraste é a que reproduzi e confirmei visualmente.

## 10. Problemas pendentes

- Nenhum commit feito — a aguardar autorização.
- `fix/refazer-questionario` continua sem PR aberto/merge — vale a pena confirmar que é essa a branch servida em `localhost:3000` quando testares.

## 11. Checklist de testes manuais

- [x] Paywall (passo 18) mostra o link "Não é isto que procuras? Refazer questionário", legível, sem scroll. **(Verificado nesta sessão, com screenshot.)**
- [x] Clicar no link → diálogo de confirmação nativo aparece. **(Verificado.)**
- [x] Confirmar → recarrega em `/questionario` no passo 1, formulário vazio. **(Verificado.)**
- [ ] Repetir o mesmo teste num browser real (não headless) para confirmar a leitura em ecrã físico, não só em screenshot.
- [ ] Confirmar que é a branch `fix/refazer-questionario` (ou esta, `fix/refazer-paywall`) que está a correr no ambiente onde o problema foi reportado originalmente.

## 12. Estado final

**`WRITTEN`** — a correção está no repositório e passa build/typecheck/lint, e foi **verificada visualmente** com um browser real nesta sessão (screenshots antes/depois, ciclo completo confirmado). Não passa a `APPLIED` sem autorização para commit/push. Dado o nível de verificação já feito (browser real, não só leitura de código), a confiança é alta de que isto resolve o problema reportado.

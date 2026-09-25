# Continuidade — investigação e redesign BFApp/Black Forge

**Escrito em:** 2026-09-14, fim de sessão (créditos a esgotar).
**Lê isto primeiro** se estás a retomar este trabalho numa sessão nova. Não substitui `docs/ESTADO-2026-09-13.md` (esse continua a descrever o estado do *código*, da Fase F3) — este ficheiro é só sobre a linha de trabalho de investigação/redesign BFApp que começou depois disso, e que **ainda não tocou em nenhum código**.

## Estado em uma frase

Fase 0 (investigação) e a proposta de redesign estão **aprovadas em direção**, mas o **canvas visual ainda não reflete a última correção aprovada** — falta uma iteração de mockups antes de pedires aprovação visual final. **Zero código alterado em toda esta linha de trabalho.**

---

## Ordem de leitura recomendada (documentos desta linha de trabalho, todos em `docs/`, todos de 2026-09-14)

1. `2026-09-14-fase0-investigacao-bfapp-whoop.md` — investigação completa (WHOOP, ChatGPT, Fitbod/Future/Noom/Oura, auditoria de código), com confronto explícito de decisões antigas (secção R). **Aprovada pelo dono.**
2. `2026-09-14-proposta-redesign-bfapp.md` — primeira proposta conceptual (arquitetura, nome BFApp, logótipo, mockups). **Aprovada com correções** (ver ponto 3 abaixo — logótipo foi revertido).
3. `2026-09-14-direcao-visual-bfapp.md` — primeira versão do canvas visual (7 artboards). Contém a nota importante sobre o logótipo.
4. `2026-09-14-revisao-critica-bfapp.md` — revisão exigente ("isto está ao nível da WHOOP?"), canvas passou a 8 artboards (acrescentou `BFAppReveal.dc.html`), mockups de telemóvel ganharam navegação partilhada e sombras.
5. `2026-09-14-recomendacoes-storytelling-bfapp.md` — **o mais recente antes deste ficheiro.** Fecha a regra de benchmark (ver já a seguir) e apresenta 3 decisões com opções/recomendação. **O dono aprovou as 3 recomendações nesta mesma sessão, depois deste ficheiro ser escrito** — ver secção "Decisões aprovadas, ainda por construir" abaixo.

**Não precisas de reler os 5 por extenso** — as duas coisas que importam de facto estão resumidas abaixo.

---

## A regra de benchmark — fechada, não reabrir sem o dono pedir

| Benchmark | Usa-se para |
|---|---|
| **Website da WHOOP** (principal) | Arquitetura da landing, navegação, hero, ordem de secções, storytelling, ritmo, pricing, CTAs, densidade/composição |
| **App da WHOOP** (secundária) | Só qualidade/estrutura da UI de produto (dashboards, coach, progressive disclosure) — nunca a arquitetura do website |

Erro já cometido e corrigido uma vez nesta sessão: tratar "a WHOOP" como uma coisa só. São dois objetos com factos diferentes (Fase 0, secção B) — não voltar a misturar.

---

## Decisões aprovadas nesta sessão, ainda por construir no canvas

O dono aprovou as três recomendações de `2026-09-14-recomendacoes-storytelling-bfapp.md`, com clarificações. **Isto é o próximo passo de trabalho, por esta ordem:**

### 1. Storytelling — Opção C aprovada, com uma condição extra
Substituir o storyboard linear (`SistemaBFApp.dc.html`) por uma **grelha de 4 painéis** (Contexto→Coach · Ação→Treino · Registo→Nutrição · Progresso), cada painel com claim + prova visual pequena — ao estilo da grelha de 8 painéis real da WHOOP (FACTO, Fase 0 secção B).
**Condição acrescentada pelo dono**: a grelha **não pode parecer uma grelha genérica de SaaS/cards** — tem de seguir a lógica "claim + prova visual + benefício + progressão para a ideia seguinte", não só 4 caixas igualadas. Isto é o ponto mais delicado da próxima iteração — vale a pena variar o peso visual entre os 4 painéis (não todos com o mesmo tamanho/hierarquia) para não cair no cliché que o dono já sinalizou duas vezes nesta sessão.

### 2. Hero — Opção A aprovada: não mexer
`Main.dc.html` fica exatamente como está. Confirmado pelo dono: "não adicionar elementos apenas para preencher espaço."

### 3. `BFAppReveal` — Opção C aprovada
Substituir os 3 telemóveis sobrepostos/rodados por **um visual central limpo (o ecrã Coach, sem rotação)** com pequenas chamadas anotadas ao lado (chips curtos, não telemóveis inteiros) — inspirado em como a WHOOP anota a imagem de produto da própria homepage (Sleep/Recovery/Strain lado a lado sobre um visual, não uma pilha de screenshots). **Evitar completamente o cliché "screenshots de app em leque"** — o dono repetiu esta instrução com ênfase.

**Nota adicional do dono, importante para o tom geral desta iteração**: "o website não deve parecer simplesmente uma página a apresentar uma futura app. Tem de parecer uma empresa/produto de fitness technology completo, onde o BFApp é o sistema/produto que materializa essa proposta." — isto é um critério de avaliação para a próxima versão do canvas, não só para o `BFAppReveal`.

### O que NÃO mudou nestas decisões
- Logótipo: continua exatamente como está, sem alternativas A/B/C (decisão já tomada, não reabrir).
- Questionário: 17 passos fixos (decisão já tomada, não reabrir).
- Arquitetura de nome Black Forge/BFApp (secção 3 de `2026-09-14-direcao-visual-bfapp.md`): sem alteração.
- Planos/pricing: sem alteração aos valores.

---

## Como recuperar o canvas numa sessão nova (importante — os ficheiros de trabalho não sobrevivem)

O canvas publicado está em **https://claude.ai/code/artifact/582acf02-0367-47c0-93b8-388ee53d7cae** (versão 4 no fim desta sessão — 8 artboards, os dois problemas de "um acento por ecrã" já corrigidos).

**Os ficheiros de trabalho `.dc.html` viviam em `/tmp/.../scratchpad/bfapp-canvas/` desta sessão — esse caminho não existe numa sessão nova.** Para continuar a editar o canvas:

1. Ler o artifact publicado (`Artifact` tool, `action: "read"`, `url` acima) — ou `/design` skill's própria instrução de "Updating an existing canvas".
2. Extrair os ficheiros com `seed-canvas.mjs --extract <ficheiro lido> --to <pasta nova vazia>`.
3. Editar os artboards que mudam nesta próxima iteração (`SistemaBFApp.dc.html` → grelha de 4 painéis; `BFAppReveal.dc.html` → visual central + chamadas anotadas). Os outros 6 artboards não precisam de mudar.
4. Reseeed com `seed-canvas.mjs` (mesmo processo desta sessão — ver qualquer um dos ficheiros de proposta para o comando exato).
5. Publicar com `Artifact`, `url` = o mesmo link acima, `contract: "0.1.31"` (não omitir, não usar `latest`).
6. **Antes de mostrar ao dono**: correr uma verificação (agente em fundo ou própria leitura) contra as mesmas regras já usadas nesta sessão — paleta restrita aos 8 tokens reais do produto, um acento vermelho por ecrã, sem dados fabricados, etiqueta "Conceito" em todos os mockups de produto, sem calorias/macros na nutrição, sem barra de estado iOS falsa.

## Tokens de referência (para não teres de reler `globals.css`)

Fundo `#0A0A0C` · Superfície `#121216` · Superfície alta `#1B1B21` · Texto `#F4F2EC` / `#9A9AA2` / `#8A8A8F` · Ação (um por ecrã) `#D62828` · Confirmação `#22C55E` · Barlow (corpo) + Barlow Condensed 700 (marca/títulos/números), via Google Fonts.

---

## Depois do canvas revisto — o que falta antes de código

1. Mostrar o canvas revisto ao dono (grelha nova, hero igual, `BFAppReveal` novo, arquitetura completa da landing, relação Black Forge↔BFApp).
2. Aprovação visual explícita do dono.
3. **Só depois**: atualizar os documentos antigos (`docs/2026-08-29-decisoes-visao-coach.md`, `docs/ESTADO-2026-09-13.md`, `CLAUDE.md`) para refletirem a nova direção — combinado com o dono, ainda não feito.
4. **Só depois disso**: implementação de código.

## Achados de código ainda por resolver (não urgentes, registados para não se perderem — ver Fase 0 secção R-F)
- `PLAN_PRICES` morto em `src/features/quiz/lib/constants.ts:82-86`, valores errados, não usado.
- Role `suporte` promovível na UI de admin mas sem acesso funcional (`requireAdminContext()` não o aceita).
- 5 imagens órfãs em `public/images/`.
- 2 pontos de PT hardcoded fora do next-intl (`ImagemEmFalta` em 3 ficheiros).

**Nenhum ficheiro de produto foi alterado em toda esta linha de trabalho — confirmado por `git status --short` nesta sessão, só ficheiros novos em `docs/`.**

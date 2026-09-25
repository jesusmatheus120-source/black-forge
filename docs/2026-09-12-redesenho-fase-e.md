# Redesenho — FASE E: coerência final

**Data:** 2026-09-12
**Modo:** `IMPLEMENTATION` → `HARDENING` → `RELEASE`
**Branch:** `feat/redesenho-nova-direcao` — 14 commits, 134 ficheiros,
+5679 / −3359
**Commits desta fase:** `ae00a66` · `c46dcd7` · `27a52e4`

---

## 1. Antes de mais: o marcador da roleta veio outra vez por preencher

`[funciona / a fatia não coincide com o ponteiro]`. Continuo sem saber se a
revelação acerta. **Fica `NOT VERIFIED`**, e é a única peça de todo o
redesenho cujo risco não consigo reduzir daqui: ou a fatia acende no sítio
certo, ou não acende, e isso vê-se num browser.

---

## 2. Água ligada ao gerador

| | |
|---|---|
| `waterIntake` | entra no `NormalizedQuizProfile`; `normalize.ts` transporta-o |
| `HabitId` novo | `hydration` |
| Quando aparece | só a quem declarou beber **menos de 2 litros**. A quem já bebe o suficiente, seria um conselho vazio a ocupar um dos três lugares |
| Ordem | entra **primeiro**, para sobreviver ao `slice(0, 3)` |
| O que NÃO toca | exercícios, séries, repetições, descanso, divisão da semana |

**Bug que isto quase criou, e que apanhei:** a omissão de hábitos testava
`habits.length === 0`. Com a hidratação já na lista, deixava de disparar — e
quem bebesse pouco e não tivesse escolhido obstáculos ficava com **dois**
hábitos em vez de três. O teste passou a ser sobre a lista de obstáculos.

O subtítulo do passo deixou de dizer que não influencia nada.

---

## 3. Compromisso removido — o questionário tem 17 passos

A resposta não chegava ao gerador nem à `/conta`, e a única coisa que a
consumia — o `readinessScore` — saiu na Fase D.

- `Step14Compromisso` apagado; os passos 15–18 renumerados para 14–17:
  ficheiros, nomes de componente e namespaces de tradução ao mesmo tempo
- `compromisso` fora do store, dos tipos, do `validate`, do `buildPayload`, do
  `normalize`, do perfil do gerador e da lista de colunas da exportação admin
- `CommitmentId` e `COMMITMENT_OPTIONS` deixaram de existir
- `TOTAL_STEPS` 18 → 17, e o `15` escrito à mão em três sítios (que significava
  "passado o passo do email") passou a constante `EMAIL_STEP`

### Dois riscos de migração, tratados

**a) O estado local.** O `zustand/persist` guardava sob `bf-quiz-v1` um
`currentStep` que agora aponta para outro ecrã. A chave passou a
`bf-quiz-v2`: descarta em vez de reinterpretar mal.

**b) O estado no servidor.** O `QuizHydrator` ganhou um travão: **nunca
retomar depois do passo do email sem email.** Cobre a renumeração e, de
forma permanente, o caso de alguém cair na análise sem email e não se gerar
plano nenhum. Nenhuma resposta se perde nos dois casos — são guardadas por
nome de campo, não por número de passo.

> **Fica por fazer, e é ação tua:** a coluna `quiz_responses.compromisso`
> continua na base de dados e simplesmente deixou de ser escrita. Largá-la
> exige migração.

---

## 4. Órfãos apagados, com zero importadores confirmado antes

| O quê | Verificação |
|---|---|
| `HeroParticles.tsx`, `MethodCarousel.tsx` | grep por nome em todo o `src/`, excluindo o próprio ficheiro: zero |
| `hero.title1/2/3`, `hero.slogan1/2` | listei todas as chaves `hero.*` referenciadas em `src/` — estas cinco não aparecem. Os falsos positivos eram `pricingPage.anchor.title1` e `stories.notAlone.title1`, namespaces diferentes |
| 13 chaves do ecrã de resultado | zero referências. `strengthLabel` parecia usada, mas o que existe é `strengthLabels` (plural) nos componentes de password |
| keyframe `forge-dust` | só o `HeroParticles` o usava |

**Correção ao relatório da Fase D:** eu disse "12 chaves" e listei 13. São 13.

**`ScoreGauge.tsx` NÃO foi apagado.** Ficou órfão quando o `readinessScore`
saiu, mas não estava na tua lista. Uma palavra e sai.

---

## 5. O site inteiro no sistema visual

| | Base (Fase A) | Agora |
|---|---:|---:|
| Hex distintos em `src/` | 77 | **15** — e são a própria paleta |
| Usos de hex fora da paleta, em componentes | ~370 | **0** |
| Cores de texto distintas | 21 | **9** |
| Tokens de cor | 8 | **15** |
| Animações em loop infinito | 7 | **0** |
| Componentes a renderizar em Arial | ~135 | **0** |

As três exceções que ficam são deliberadas:

| Onde | Quantos | Porquê |
|---|---:|---|
| `LanguageSwitcher`, `MobileNav` | 26 | Bandeiras nacionais |
| `SocialAuthButtons` | 4 | Logótipo da Google |
| `src/lib/email/` | 21 | Nenhum cliente de email resolve `var(--color-*)` |

Também saíram: `--color-onix` (era o degrau a mais entre `fundo` e
`superficie`), `.cta-primary`, `.cta-secondary`, `.scroll-indicator` e os
respetivos keyframes. Os nove CTAs legados das três páginas de marketing
passaram a `.btn` — e um deles era o último par `bg-brasa` +
`text-branco-cinza` a 4.47:1.

---

## 6. Os emails andavam com o cinzento reprovado

Os templates ainda usavam **`#4A4A4D` como cor de texto** — 2.18:1, o cinzento
que foi corrigido em todo o `src/` a 2026-09-04. Estava no rodapé, no link de
cancelar subscrição e nos avisos sobre pagamentos.

**Porque é que ninguém deu por isso:** o `contraste.mjs` lia
`color: '#hex'` **com aspas**. O CSS inline dos emails escreve
`style="...;color:#4A4A4D;"` sem aspas. A cor era invisível ao gate.

Corrigido para `#8A8A8F`, o gate passou a ler as duas formas, e o
`layout.ts` ganhou um cabeçalho a documentar porque é que a paleta dos emails
tem de ser hex literal e tem de ser sincronizada à mão.

### E uma falha que eu próprio criei nesta sessão

A lista de nomes de token que o gate reconhecia estava escrita à mão
(`branco-cinza|brasa-texto|aco-claro|dourado|brasa|onix|aco`). Quando
`--color-verde` entrou na paleta na Fase B, os seus usos **deixaram de ser
medidos, em silêncio**. A lista é agora derivada do `globals.css`.

O gate acumulou quatro defesas ao longo destas fases:

1. fundos lidos dos tokens, não escritos à mão *(Fase B)*
2. texto sobre superfícies coloridas, que nunca media *(Fase B)*
3. CSS inline sem aspas, que deixava os emails de fora *(Fase E)*
4. nomes de token derivados da paleta *(Fase E)*

Das quatro, três apanharam falhas reais no mesmo dia em que foram escritas.

---

## 7. Coerência: uma história, um nome, uma marcação

**Um nome.** A mesma funcionalidade por construir tinha três nomes em quatro
superfícies: `/planos` e `/como-funciona` diziam "coach por conversa", o
paywall dizia "Coach de IA conversacional", a FAQ dizia "IA Coach". São todos
**coach**, nos três idiomas.

**Uma marcação.** Os dois blocos de "em desenvolvimento" marcavam-se de
maneiras diferentes. Passam ambos pelos componentes que o sistema já tinha:
`.selo-futuro` para o selo, `.bloco-futuro` para a superfície rebaixada e
tracejada, e zero interatividade.

**Varrimento final, tudo limpo:**

| Procura | Resultado |
|---|---|
| CTA que aponte para funcionalidade inexistente | **0** |
| `href="#"` | **0** |
| Afirmação em presente sobre coach, registo alimentar ou dashboard | **0** |
| Animações decorativas em loop | **0** (as `animate-pulse` que restam são esqueletos de carregamento, onde o movimento É o conteúdo) |
| Emojis em `messages/*.json` | **0** |
| Vocabulário de sargento fora do legal | **0** |

---

## 8. H-4 fechado na AUDITORIA.md

De `aberto` para `APPLIED`, com os números medidos e as três exceções
documentadas. A ficha regista também que o diagnóstico original estava errado
em dois pontos: eram 77 hex e não 15, e a conclusão de que "obrigaria a
inventar tokens" não se confirmou — a maioria eram quase-duplicados do que já
existia.

---

## 9. Gates

| Gate | Base | Agora |
|---|---|---|
| `npm run build` | PASS | **PASS** |
| `npx tsc --noEmit` | PASS | **PASS** |
| `npm run lint` | 13 erros | **13 — delta 0 ao longo das cinco fases** |
| `node scripts/contraste.mjs` | exit 0 | **exit 0**, agora com quatro verificações que não existiam |
| Paridade pt/en/es | 1133 | **PASS — 1119** (as 23 chaves a menos são as que apagaste, mais o hábito novo) |

**Teste de fumo**, servidor de produção, 14 rotas:

`/pt` · `/pt/questionario` · `/pt/planos` · `/pt/historias` · `/pt/perguntas` ·
`/pt/como-funciona` · `/pt/login` · `/pt/registo` · `/pt/termos` ·
`/pt/privacidade` · `/pt/cookies` · `/en` · `/es` — **todas 200**.
`/pt/conta` devolve 307 para o login, que é o correto sem sessão.

Confirmado no CSS servido: os 15 tokens chegam ao browser, `body` é Barlow,
`.btn-primario` sai com `color:#fff`.

---

## 10. O que continua `NOT VERIFIED` — e é onde deves ir

Não tenho browser. Nada do que está abaixo foi visto por ninguém.

1. **A revelação da roleta.** A fatia tem de acender onde o ponteiro parou.
2. **As quatro páginas de marketing depois da varredura de tokens.**
   `/historias` tem 1064 linhas e foi convertida por script. Build e contraste
   passam, mas isso não diz se ficou bem.
3. **O questionário de ponta a ponta, agora com 17 passos.** Sobretudo a
   transição 13 → 14 (o passo que desapareceu ficava no meio).
4. **Um plano gerado para alguém que bebe pouca água**, para confirmar que o
   hábito de hidratação aparece e que continuam a ser três.
5. **Retomar um questionário a meio**, para ver o travão de posição a agir.
6. **Os emails**, em clientes reais. Mudei-lhes as cores sem os poder abrir.
7. **Tudo a 390 px.**

---

## 11. Estados

| Peça | Estado |
|---|---|
| Sistema visual em todas as superfícies | `APPLIED` — aparência `NOT VERIFIED` |
| Copy nos três idiomas | `APPLIED` — PT lido por ti, en/es verificados por script |
| Água → hábito de hidratação | `APPLIED` — `NOT VERIFIED` ponta a ponta |
| Questionário com 17 passos | `APPLIED` — `NOT VERIFIED` ponta a ponta |
| Roleta (persistência, prémios, revelação) | `APPLIED` — revelação `NOT VERIFIED` |
| H-4 | `APPLIED` |
| Cor dos emails | `APPLIED` — `NOT VERIFIED` em cliente real |
| Coluna `quiz_responses.compromisso` | `BLOCKED(on dono)` — precisa de migração |
| `ScoreGauge.tsx` órfão | `BLOCKED(on dono)` — apagar ou manter |
| Fotografia nova | `BLOCKED(on dono)` — briefings na Fase A §6.3 |
| Merge para `main` | `BLOCKED(on dono)` — nunca faço |

---

## 12. O que fica por fazer, e não é meu

1. **Rever isto num browser.** É o passo que falta a tudo o que está acima.
2. **Migração para largar `quiz_responses.compromisso`.**
3. **Decidir sobre o `ScoreGauge.tsx`.**
4. **Fotografia.** O layout tem os espaços; os briefings estão escritos.
5. **O coach.** É o P0 e continua por construir — mas agora o sistema visual
   em que ele vai viver existe, e isso era a razão para fazer esta sessão
   primeiro. Antes de o construir, a Decisão 6 de 29/08 continua de pé: DPIA,
   base legal nova, e a Política de Privacidade §9 atualizada **no mesmo
   deploy**, porque deixa de ser verdade que nenhum dado sai para a Anthropic.

---

## 13. Nota de handover

Para o outro programador. Esta branch mexe em 134 ficheiros; um merge que
traga código de `main` por cima vai reintroduzir coisas que não dão erro de
compilação:

- **Classes de cor com hex** (`bg-[#0B0B0B]`, `text-[#F5F5F5]`) voltam a
  pintar fora da paleta sem ninguém ver. O `contraste.mjs` só apanha se forem
  cores de **texto**.
- **`--color-onix` já não existe.** `bg-onix` passa a não pintar nada.
- **`.cta-primary`, `.cta-secondary`, `.scroll-indicator` já não existem.**
- **`body` deixou de ser Arial.** Espaçamentos afinados contra a métrica do
  Arial vão parecer errados.
- **Os passos 15–18 do questionário são agora 14–17**, ficheiros e chaves de
  tradução incluídos, e o passo do compromisso não existe.
- **A chave do localStorage é `bf-quiz-v2`.**

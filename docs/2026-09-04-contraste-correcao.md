# Correção de contraste — relatório completo

**Data:** 2026-09-04
**Branch:** `fix/contraste-tokens` — ver secção 13 para a lista de commits
**Base:** `main` em `027675b`
**Tarefa:** #1 do levantamento `docs/2026-08-29-contraste-levantamento.md`
**Modo:** BF-EOS — execução com quality gates

---

## 1. Sumário

O token `--color-aco` da marca — designado no `CLAUDE.md` como "texto
secundário" — estava a `#4A4A4D`, ou seja **2.31:1**. O mínimo WCAG AA para
texto normal é 4.5:1. Estava a pouco mais de metade, em 271 sítios. À sua
volta tinham derivado mais 19 cinzentos avulsos, entre 1.42:1 e 6.27:1.

Colapsei os 20 em dois tokens e substituí todos os hex literais por classes.
Acrescentei um segundo vermelho, só para texto pequeno, por razões explicadas
na secção 5.

**Antes:** 20 cores a reprovar, 379 usos.
**Depois:** zero.

| | Antes | Depois |
|---|---:|---:|
| Cores de texto a reprovar AA | 20 | **0** |
| Usos afetados | 379 | **0** |
| Cinzentos distintos na paleta | 20 | **2** |
| Pior rácio em texto de corpo | 1.42:1 | **4.62:1** |

Estado, no vocabulário do `CLAUDE.md`: **`VERIFIED`** para tudo o que build,
typecheck e script conseguem provar. **Não verificado visualmente** — ver
secção 10.

---

## 2. O que estava mal

Reproduzi o levantamento de 2026-08-29 com um script novo antes de tocar em
nada. Os números batem certo com o documento na coluna `#050505`, o que
confirma a auditoria original.

### As 20 cores a reprovar

| Cor | Usos | Declarada em | vs `#050505` | Veredito original |
|---|---:|---|---:|---|
| `#2A2A2D` | 2 | text-[] | 1.42 | FALHA |
| `#2A2A32` | 1 | inline | 1.43 | FALHA |
| `#3A3A3A` | 7 | text-[] | 1.79 | FALHA |
| `#3A3A3D` | 2 | text-[] | 1.80 | FALHA |
| `#3A3A42` | 1 | inline | 1.81 | FALHA |
| `#42424A` | 1 | inline | 2.05 | FALHA |
| **`#4A4A4D`** | **271** | **text-aco** | **2.31** | **FALHA** |
| `#4A4A52` | 2 | inline | 2.32 | FALHA |
| `#5A5A5D` | 11 | text-[], inline | 2.97 | FALHA |
| `#6A6A6D` | 2 | text-[] | 3.78 | só texto grande |
| `#6A6A70` | 4 | text-[], inline | 3.79 | só texto grande |
| `#6A6A72` | 3 | inline | 3.80 | só texto grande |
| `#D62828` | 48 | text-brasa, inline | 4.07 | só texto grande |
| `#7A7A7D` | 4 | text-[] | 4.76 | falha em cartão claro |
| `#7A7A82` | 11 | inline | 4.79 | falha em cartão claro |
| `#E53935` | 2 | text-[] | 4.82 | falha em cartão claro |
| `#8A8A8A` | 4 | text-[] | 5.90 | falha em cartão claro |
| `#8A8A90` | 1 | inline | 5.94 | falha em cartão claro |
| `#8A8A92` | 1 | inline | 5.95 | falha em cartão claro |
| `#8E8E96` | 1 | inline | 6.27 | falha em cartão claro |

O `#4A4A4D` sozinho era **72% do problema**.

### O caso mais grave

No `Step18Paywall.tsx` — o ecrã onde se pede o dinheiro:

| O que | Antes | Depois |
|---|---:|---:|
| Cadência de cobrança (`plans.*.period`) | 1.79:1 | **5.07:1** |
| Disclaimer sob o botão de compra | 1.79:1 | **5.07:1** |
| Preço do plano não selecionado | 2.31:1 | **5.07:1** |
| Equivalência mensal/diária | 2.31:1 | **5.07:1** |

Quanto o utilizador vai pagar, e de quantos em quantos meses, estava escrito
a 1.79:1.

---

## 3. Três correções ao levantamento de 2026-08-29

Encontrei três erros no documento. Nenhum invalida a conclusão — a paleta
estava mesmo errada — mas mudam os números e, num dos casos, mudam a solução.

### 3.1 O fundo `#2A2A2E` não carrega texto

O levantamento usou `#2A2A2E` como "pior caso realista". Fui ver os 7 usos:
são todos barras de esqueleto em `QuizPlanTeaser.tsx` — `<div>` com altura e
largura fixas, sem filhos, a fingir conteúdo por carregar. **Nenhuma tem texto
por cima.**

Os fundos reais que carregam texto são:

| Fundo | Onde | Papel |
|---|---|---|
| `#050505` | páginas | fundo principal |
| `#141416` | cartões e tabelas do admin e do plano | cartão |
| `#1A1A1A` | toast do paywall, botão desativado | mais claro com texto |

**Porque é que isto importa:** contra `#2A2A2E`, o `#8A8A8F` proposto pelo
documento dá 4.14 — reprovaria. Contra os fundos reais dá **5.07** no pior
caso, e passa. A proposta do documento estava certa; a régua é que estava
errada.

### 3.2 O limiar de "texto grande" estava errado

O documento diz: *"Para texto grande (≥18.66px, ou ≥14px a bold): 3:1."*

A WCAG 2.1 SC 1.4.3 define texto grande como **18pt (24px) normal** ou
**14pt (18.66px) a bold**. As duas metades estavam encolhidas.

**Consequência prática:** a instrução *"onde estiver em corpo de texto
pequeno, aumenta ou põe a bold"* não resolvia nada. Um texto de 12px a bold
continua a ser texto normal para efeitos de WCAG e continua a precisar de
4.5:1. Foi isto que forçou a decisão do vermelho na secção 5.

### 3.3 Os modificadores de opacidade não foram contados

O levantamento extraiu cores, mas não modificadores. Havia 7 usos de
`text-aco/60`, `/70` e `/80`. A opacidade mistura a cor com o fundo e baixa o
rácio real:

| Classe | Cor efetiva sobre `#050505` | Rácio |
|---|---|---:|
| `text-aco/60` | `#555558` | **2.74** |
| `text-aco/70` | `#626266` | **3.36** |
| `text-aco/80` | `#6F6F73` | **4.07** |

Todos reprovavam **mesmo já com o token corrigido**. Um deles era
`placeholder:text-aco/60` — texto de placeholder conta para a WCAG.

Removi os modificadores. Existiam para escurecer ainda mais o `#4A4A4D`
antigo; com o token no valor certo deixam de fazer sentido.

---

## 4. Os tokens

`src/app/globals.css`:

```css
@theme inline {
  --color-onix: #0E0E10;
  --color-brasa: #D62828;        /* inalterado */
  --color-brasa-texto: #EF4444;  /* novo — só texto pequeno */
  --color-dourado: #D4A12A;
  --color-branco-cinza: #F4F2EC;
  --color-aco: #8A8A8F;          /* era #4A4A4D */
  --color-aco-claro: #9A9AA2;    /* novo */
}
```

Mapa do colapso:

| Passou a | Valor | Absorveu | Rácio mínimo |
|---|---|---|---:|
| `--color-aco` | `#8A8A8F` | `#2A2A2D` `#2A2A32` `#3A3A3A` `#3A3A3D` `#3A3A42` `#42424A` `#4A4A4D` `#4A4A52` `#5A5A5D` `#6A6A6D` `#6A6A70` `#6A6A72` | **5.07** |
| `--color-aco-claro` | `#9A9AA2` | `#7A7A7D` `#7A7A82` `#8A8A8A` `#8A8A90` `#8A8A92` `#8E8E96` | **6.23** |
| `--color-brasa-texto` | `#EF4444` | texto pequeno que usava `#D62828` e `#E53935` | **4.62** |

A hierarquia visual mantém-se: `aco` continua mais escuro que `aco-claro`,
e os pares selecionado/não-selecionado que existiam continuam a distinguir-se.

---

## 5. O vermelho — a decisão

O pedido era claro: **`#D62828` não muda de cor**, rever os 48 usos por
tamanho, aumentar ou pôr a bold onde fosse texto pequeno.

Fui ver os 48 usos um a um. **41 eram texto de 12–14px**, dos quais **13 são
mensagens de erro** com `role="alert"`. Nenhum podia ir para 24px sem partir
o layout, e — pela correção 3.2 — pôr a bold não os salvava.

Ficava um impasse: manter a cor, manter os tamanhos, e cumprir 4.5:1 eram
três coisas incompatíveis. Levantei-o antes de avançar, e a decisão foi
**segundo token só para texto**.

### O que ficou

| Token | Valor | Usa-se em | Rácio mín. |
|---|---|---|---:|
| `--color-brasa` | `#D62828` | botões, bordas, fundos, ícones, título do hero | 3.48 |
| `--color-brasa-texto` | `#EF4444` | mensagens de erro, badges de estado, botões de texto | **4.62** |

O `#D62828` **não mudou**. `bg-brasa`, `border-brasa`, `ring-brasa` e o hero
estão exatamente como estavam. O que mudou foi que texto pequeno deixou de o
usar.

Absorveu também os 2 usos de `#E53935`, que já era uma tentativa avulsa de
vermelho de erro mais legível — agora há um só.

### Os 7 usos que ficam com `#D62828`

Verificados um a um, e trancados no script:

| Onde | Porquê é válido |
|---|---|
| `HowItWorksPage.tsx` | número do passo, `fontSize: 1.6rem` = 25.6px → texto grande |
| `page.tsx` | título do hero (`clamp` ≥ 3rem) + 2 ícones de cartão |
| `ErrorBanner.tsx` | `<svg aria-hidden>`, decorativo — sem requisito |
| `SettingsSection.tsx` | `<svg aria-hidden>`, decorativo — sem requisito |
| `PermissionsSection.tsx` | ícone funcional — SC 1.4.11 pede 3:1, tem 3.48 |

Se alguém puser `text-brasa` num texto pequeno, **o script falha**.

---

## 6. Fora do âmbito do documento, mas corrigido

O levantamento mediu só cores de **texto**. Encontrei 7 atributos SVG
`fill`/`stroke` com os mesmos cinzentos, em gráficos que **transmitem
informação** — a WCAG 2.1 SC 1.4.11 pede-lhes 3:1:

| Ficheiro | O quê | Antes | Depois |
|---|---|---:|---:|
| `HowItWorksPage.tsx` ×2 | X de "não incluído" | 1.80 | 5.93 |
| `PlanosPage.tsx` ×2 | X de "não incluído" | 1.80 | 5.93 |
| `redefinir-password/page.tsx` ×2 | ícone de relógio | 2.31 | 5.93 |
| `Step18Paywall.tsx` ×1 | ponto da lista "em desenvolvimento" | 2.31 | 5.93 |

Sinalizo-o por ser expansão de âmbito, ainda que pequena: deixá-los para trás
significava manter hex órfãos de cores que já não existiam em mais lado nenhum.

---

## 7. O que foi tocado

**61 ficheiros, +560 −164.** 59 de código, 1 de docs, 1 script novo.

### Por área

| Área | Ficheiros | Diff |
|---|---:|---|
| `src/features/quiz` | 18 | +45 −45 |
| `src/features/admin` | 17 | +31 −31 |
| `src/features/landing` | 5 | +53 −55 |
| `src/app` | 4 | +14 −14 |
| `src/features/conta` | 4 | +4 −4 |
| `src/components` | 3 | +4 −6 |
| `src/features/plan` | 3 | +4 −4 |
| `src/features/auth` | 2 | +2 −2 |
| `src/features/legal` | 1 | +1 −1 |
| `src/features/wheel` | 1 | +1 −1 |
| `globals.css` | 1 | +14 −1 |
| `scripts/contraste.mjs` | 1 | +203 (novo) |
| `docs/` | 1 | novo |

### Por tipo de alteração — 154 sítios

| Alteração | Sítios |
|---|---:|
| classes `text-[#hex]` cinzento → token | 56 |
| `style={{ color }}` inline → classe (automático) | 38 |
| `text-brasa` → `text-brasa-texto` | 38 |
| modificadores de opacidade removidos | 7 |
| SVG `fill`/`stroke` corrigidos | 7 |
| `style={{ color }}` inline → classe (manual) | 3 |
| `#D62828` inline em texto pequeno → classe | 3 |
| `text-[#E53935]` → `text-brasa-texto` | 2 |

Os 41 inline `color:` que o documento apontava como "o trabalho real" foram
todos convertidos: 38 por um passe automático com regex, 3 à mão — os que
tinham a cor no meio de um objeto `style` multilinha, ou que não tinham
`className` nenhum onde pendurar a classe.

**Sem movimentação de ficheiros. Sem refactor estrutural.** Quase tudo são
trocas de uma linha.

---

## 8. Gates

| Gate | Resultado |
|---|---|
| `npx tsc --noEmit` | **passa**, zero erros |
| `npm run build` | **compila**, todas as rotas geradas |
| `npm run lint` | 13 erros — **todos pré-existentes** |
| `node scripts/contraste.mjs` | **passa**, sai com código 0 |
| CSS de produção | classes confirmadas no bundle |

### Sobre o lint

Os 13 erros (`react/no-unescaped-entities`, `react-hooks/set-state-in-effect`)
já existiam. Confirmei-o correndo o lint em `main` com `git stash`, extraindo
a lista de erros dos dois lados e comparando: **conjunto idêntico**. Nenhum
introduzido aqui, e nenhum corrigido — está fora do âmbito desta tarefa.

### CSS gerado

Verifiquei no bundle de produção, não só no fonte:

```css
.text-aco{color:#8a8a8f}
.text-aco-claro{color:#9a9aa2}
.text-brasa{color:#d62828}
.text-brasa-texto{color:#ef4444}
```

Isto importava porque `aco-claro` e `brasa-texto` são tokens novos — era
preciso confirmar que o Tailwind v4 os emite mesmo.

### O script

`scripts/contraste.mjs` (203 linhas). Extrai de `src/` todas as cores usadas
como texto — tokens da marca lidos do `globals.css`, classes `text-[#hex]`, e
`color:` inline — e calcula o rácio WCAG contra os três fundos reais.

Faz mais do que imprimir a tabela: para qualquer cor abaixo de 4.5:1, exige
que **cada sítio onde é usada** esteja numa lista de exceções verificadas à
mão. Um uso novo fora da lista faz o script sair com código 1. Não é uma
afirmação, é um gate.

Durante o trabalho apanhei dois bugs meus no próprio script — a alternância
de regex `aco|aco-claro` fazia `text-aco` engolir o prefixo de
`text-aco-claro`, e o mesmo com `brasa|brasa-texto`. Corrigidos pondo as
alternativas mais longas primeiro. Menciono-o porque um script de verificação
que conta mal é pior do que não ter script.

---

## 9. Tabela final

Zero linhas em FALHA.

| Cor | Usos | Declarada em | `#050505` | `#141416` | `#1A1A1A` | Veredito |
|---|---:|---|---:|---:|---:|---|
| `#D62828` | 7 | text-brasa, inline | 4.07 | 3.67 | 3.48 | só texto grande — 7 usos verificados |
| `#EF4444` | 43 | text-brasa-texto | 5.42 | 4.89 | 4.62 | **AA** |
| `#8A8A8F` | 307 | text-aco | 5.93 | 5.36 | 5.07 | **AA** |
| `#9A9AA2` | 33 | text-aco-claro | 7.30 | 6.59 | 6.23 | **AA** |
| `#A0A0A8` | 1 | inline | 7.85 | 7.09 | 6.70 | **AA** |
| `#D4A017` | 39 | text-[], inline | 8.58 | 7.75 | 7.33 | **AA** |
| `#A8A8B0` | 7 | inline | 8.63 | 7.79 | 7.37 | **AA** |
| `#D4A12A` | 117 | text-dourado, inline | 8.67 | 7.82 | 7.40 | **AA** |
| `#C9A84C` | 24 | inline | 8.92 | 8.05 | 7.62 | **AA** |
| `#22C55E` | 7 | text-[] | 8.94 | 8.07 | 7.64 | **AA** |
| `#B3B3B3` | 8 | text-[] | 9.72 | 8.77 | 8.30 | **AA** |
| `#B8B6B0` | 3 | inline | 10.05 | 9.07 | 8.58 | **AA** |
| `#B8B8B8` | 22 | text-[] | 10.27 | 9.27 | 8.77 | **AA** |
| `#E0B33A` | 1 | text-[] | 10.36 | 9.36 | 8.85 | **AA** |
| `#C8C6C0` | 2 | inline | 11.93 | 10.77 | 10.19 | **AA** |
| `#C8C8D0` | 2 | inline | 12.26 | 11.06 | 10.47 | **AA** |
| `#D4D0C8` | 23 | text-[], inline | 13.25 | 11.96 | 11.32 | **AA** |
| `#D6D4CD` | 3 | inline | 13.74 | 12.40 | 11.73 | **AA** |
| `#E2E0DA` | 1 | inline | 15.44 | 13.94 | 13.18 | **AA** |
| `#F4F2EC` | 176 | text-branco-cinza, inline | 18.21 | 16.43 | 15.55 | **AA** |
| `#F5F5F5` | 38 | text-[], inline | 18.69 | 16.88 | 15.96 | **AA** |

Reproduzir: `node scripts/contraste.mjs`

---

## 10. O que NÃO está verificado

Esta secção existe porque o modo de falha recorrente deste projeto foi dar
trabalho como resolvido quando não tinha sido executado.

- **Nenhuma verificação visual. Não corri a aplicação nem vi um único ecrã.**
  Os rácios estão certos e o CSS gerado está confirmado, mas se o cinzento
  mais claro achatar a hierarquia visual de alguma página, isso só se vê a
  olho. Vale a pena passar pelo paywall, pela landing e pelo admin.
- **Não há testes automatizados** no projeto. Este trabalho assenta em build +
  typecheck + script + revisão manual do diff. Nada mais.
- **Só medi contraste de texto e de gráficos com significado.** Não auditei
  estados de foco, indicadores de erro não-textuais, nem contraste de
  componentes de UI (SC 1.4.11 na parte de controlos).
- **Não sei se o European Accessibility Act se aplica** a este serviço.
  Continua a valer a nota do levantamento de 2026-08-29: se aplicar, 4.5:1
  deixa de ser boa prática e passa a requisito. Não sou advogado.

---

## 11. Deixado por fazer, de propósito

Restam **15 cores em hex literal inline, em 10 ficheiros**:

`#F4F2EC` ×26, `#C9A84C` ×24, `#D4A12A` ×19, `#A8A8B0` ×7, `#F5F5F5` ×6,
`#D4D0C8` ×6, `#D62828` ×4, `#D6D4CD` ×3, `#B8B6B0` ×3, `#C8C8D0` ×2,
`#C8C6C0` ×2, `#050505` ×2, `#E2E0DA` ×1, `#D4A017` ×1, `#A0A0A8` ×1.

**Todas passam AA.** Não são um problema de contraste.

Convertê-las a classes obrigaria a inventar tokens novos para cores que não
existem na paleta da marca — o `#C9A84C` dourado-claro, o `#A8A8B0`
cinzento-azulado, o `#C8C8D0`. Isso é uma decisão de paleta, não de
acessibilidade, e não a tomei sozinho. **Fica em aberto.**

Também não corrigi os 13 erros de lint pré-existentes — fora do âmbito.

---

## 12. Aviso para o outro programador

Como o `CLAUDE.md` exige, para handover:

- **`--color-aco` mudou de valor** (`#4A4A4D` → `#8A8A8F`). Qualquer branch em
  curso que use `text-aco` vai ver a cor mudar. Não é um rename, é o mesmo
  token com outro valor — não há erro de compilação a avisar.
- **`text-brasa` deixou de ser a classe para texto de erro.** Usar
  `text-brasa-texto`. O `text-brasa` fica reservado a ícones e a texto ≥24px,
  e o script recusa outros usos.
- **`--color-aco-claro` é novo.** Existe para o texto secundário que precisa
  de se destacar do resto do texto secundário.
- **Não usar modificadores de opacidade em cores de texto** (`text-aco/70` e
  afins). Reprovam contraste mesmo com os tokens corretos.
- 59 ficheiros de código tocados, quase todos com trocas de uma linha. **Sem
  movimentação de ficheiros, sem refactor estrutural.**

---

## 13. Commits

| SHA | Mensagem |
|---|---|
| `289ab19` | `fix: raise text contrast to WCAG AA across the app` |
| `5d8cd36` | `docs: contrast fix report, with three corrections to the audit` |
| `c15995d` | `docs: expand the contrast report to cover the whole intervention` |
| `fbfc678` | `docs: fix stale commit count and cross-reference in the report` |

A branch levou depois mais um commit de código não relacionado com contraste
— `4bd6a76`, a correção E-7 dos cartões "Método" — documentado em
`docs/2026-09-05-metodo-links-mortos.md`.

**Nota de método:** as duas versões anteriores desta secção ficaram
desatualizadas no instante em que foram escritas, porque o próprio commit que
corrigia a contagem passava a ser mais um commit. Deixou de haver contagem no
cabeçalho por essa razão.

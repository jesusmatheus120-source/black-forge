# Correção de contraste — relatório

**Data:** 2026-09-04
**Branch:** `fix/contraste-tokens`
**Base:** `main` em `027675b`
**Segue:** `docs/2026-08-29-contraste-levantamento.md` (tarefa #1)
**Estado:** `VERIFIED` no que o build e o script provam. Ver "O que não está verificado".

---

## Resultado

Tabela final, sem nenhuma linha em FALHA:

| Cor | Usos | Declarada em | #050505 | #141416 | #1A1A1A | Veredito |
|---|---:|---|---:|---:|---:|---|
| `#D62828` | 7 | text-brasa, inline | 4.07 | 3.67 | 3.48 | só texto grande (7 usos verificados) |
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

De **20 cores em falha / 379 usos** para **zero**.

Reproduzir: `node scripts/contraste.mjs` (sai com código 1 se algo regredir).

---

## Três correções ao levantamento de 2026-08-29

Encontrei três erros no documento original. Não invalidam a conclusão — a
paleta estava mesmo errada — mas mudam os números e, num dos casos, mudam a
solução.

### 1. O fundo `#2A2A2E` não carrega texto

O levantamento usou `#2A2A2E` como "pior caso realista". Os seus 7 usos são
barras de esqueleto vazias em `QuizPlanTeaser.tsx` (`<div>` com altura e
largura fixas, sem filhos). Nenhuma tem texto por cima.

O fundo real mais claro com texto é `#1A1A1A` (toast do paywall, botão
desativado), seguido de `#141416` (cartões e tabelas do admin e do plano).
O script mede contra os três fundos reais.

Isto importa: com `#2A2A2E`, o `--color-aco` proposto (`#8A8A8F`) dava 4.14 e
teria reprovado. Contra os fundos reais dá **5.07** no pior caso, e passa.

### 2. O limiar de "texto grande" estava errado

O documento diz *"texto grande (≥18.66px, ou ≥14px a bold)"*. A WCAG 2.1
SC 1.4.3 define texto grande como **18pt (24px) normal** ou **14pt (18.66px)
a bold**. As duas metades estavam trocadas para baixo.

Consequência prática: a instrução *"onde estiver em corpo de texto pequeno,
aumenta ou põe a bold"* não resolve nada. Um texto de 12px a bold continua a
ser texto normal para efeitos de WCAG e continua a precisar de 4.5:1.

### 3. Os modificadores de opacidade não foram contados

Havia 7 usos de `text-aco/60`, `/70` e `/80`. A opacidade mistura a cor com o
fundo e baixa o rácio real: `text-aco/60` sobre `#050505` dá **2.73:1** mesmo
já com o token corrigido. Um deles é `placeholder:text-aco/60` — texto de
placeholder conta para a WCAG.

Removi os modificadores. Existiam para escurecer ainda mais o `#4A4A4D`
antigo; com o token no valor certo deixam de fazer sentido.

---

## O que mudou

### Tokens (`src/app/globals.css`)

```css
--color-aco: #8A8A8F;        /* era #4A4A4D — 2.31:1 */
--color-aco-claro: #9A9AA2;  /* novo */
--color-brasa: #D62828;      /* inalterado */
--color-brasa-texto: #EF4444;/* novo */
```

Os 20 cinzentos colapsaram em dois tokens, como o documento propunha.

### O vermelho — decisão tomada contigo

`#D62828` fica exatamente como estava. Mas 41 dos 48 usos eram texto de
12–14px (13 deles mensagens de erro com `role="alert"`), e nenhum podia ser
aumentado para 24px sem partir o layout.

Acrescentei `--color-brasa-texto: #EF4444` (4.62:1 no pior fundo) só para
texto pequeno: erros, badges de estado, botões de texto. **Nunca em fundos,
bordas ou ícones** — esses continuam com `bg-brasa`, `border-brasa`,
`ring-brasa` e o `#D62828` original.

Absorveu também os 2 usos de `#E53935`, que já era uma tentativa avulsa de
vermelho de erro mais legível.

Os 7 usos que ficam com `#D62828` estão verificados um a um pelo script:

| Onde | Porquê |
|---|---|
| `HowItWorksPage.tsx` | número do passo, `fontSize: 1.6rem` = 25.6px |
| `page.tsx` | título do hero + 2 ícones de cartão |
| `ErrorBanner.tsx` | `<svg aria-hidden>`, decorativo |
| `SettingsSection.tsx` | `<svg aria-hidden>`, decorativo |
| `PermissionsSection.tsx` | ícone funcional — SC 1.4.11 pede 3:1, tem 3.48 |

Se alguém puser `text-brasa` num texto pequeno, o script falha.

### Fora do âmbito do documento, mas corrigido

7 atributos SVG `fill`/`stroke` a `#3A3A3D` (1.80) e `#4A4A4D` (2.31): o X de
"não incluído" em `HowItWorksPage` e `PlanosPage`, o relógio em
`redefinir-password`, o ponto da lista no paywall. São gráficos com
significado — SC 1.4.11 pede 3:1. Subiram para `#8A8A8F`.

### O paywall

O caso que o documento marcou como mais grave:

- cadência de cobrança (`plans.*.period`): 1.79 → **5.07**
- preço do plano não selecionado: 2.31 → 5.07
- equivalência mensal/diária: 2.31 → 5.07
- disclaimer sob o botão de compra: 1.79 → 5.07

---

## Gates

| Gate | Resultado |
|---|---|
| `npx tsc --noEmit` | passa, zero erros |
| `npm run build` | compila, todas as rotas geradas |
| `npm run lint` | 13 erros — **todos pré-existentes**, conjunto idêntico ao de `main` (comparado com `git stash`). Nenhum introduzido aqui. |
| `node scripts/contraste.mjs` | passa, zero FALHA |
| CSS gerado | `.text-aco{color:#8a8a8f}` `.text-aco-claro{color:#9a9aa2}` `.text-brasa-texto{color:#ef4444}` `.text-brasa{color:#d62828}` — confirmado no bundle de produção |

---

## O que NÃO está verificado

- **Nenhuma verificação visual.** Não corri a aplicação nem vi um único ecrã.
  Os rácios estão certos e o CSS gerado está certo, mas se o cinzento mais
  claro estragar a hierarquia visual de algum ecrã, isso só se vê a olho.
  Vale a pena passar os olhos pelo paywall, pela landing e pelo admin.
- **Não há testes automatizados** no projeto, como o `CLAUDE.md` regista. Este
  trabalho assenta em build + typecheck + script + revisão manual do diff.
- **Não sei se o European Accessibility Act se aplica** a este serviço. Continua
  a valer a nota do levantamento de 2026-08-29.

## Deixado por fazer, de propósito

Restam **15 cores em hex literal inline, em 10 ficheiros** (`#C9A84C` ×24,
`#A8A8B0` ×7, `#C8C8D0` ×2, `#B8B6B0` ×3, e outras). **Todas passam AA** — não
são um problema de contraste.

Convertê-las a classes obrigaria a inventar tokens novos para cores que não
existem na paleta da marca (o `#C9A84C` dourado-claro, o `#A8A8B0`
cinzento-azulado). Isso é uma decisão de paleta, não de acessibilidade, e não
a tomei sozinho. Fica em aberto.

## Aviso para o outro programador

- `--color-aco` mudou de valor (`#4A4A4D` → `#8A8A8F`). Qualquer branch em
  curso que use `text-aco` vai ver a cor mudar.
- `text-brasa` deixou de ser a classe para texto de erro. Usar
  `text-brasa-texto`. O `text-brasa` fica reservado a ícones e texto ≥24px.
- 59 ficheiros tocados, quase todos com trocas de uma linha. Sem movimentação
  de ficheiros nem refactor estrutural.

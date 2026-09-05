# E-7 — Links mortos nos cartões "Método" da landing

**Data:** 2026-09-05
**Branch:** `fix/contraste-tokens` (o mesmo que estava por fazer merge)
**Base:** `main` em `027675b`
**Item:** E-7 da `AUDITORIA.md` — aberto desde 26/07/2026
**Modo:** BF-EOS — correção mecânica com quality gates

---

## 1. Sumário

Os 4 cartões-pilar da secção "O Método" (`calistenia`, `força`, `resistência`,
`disciplina`) eram `<a href="#">`. Tinham hover completo — zoom na imagem,
overlay dourado, borda, linha animada, o título a mudar de cor — e cursor de
link. Ao clicar, o utilizador voltava ao topo da mesma página. Nada acontecia.

Deste as duas opções. **Escolhi a segunda: remover o aspeto clicável.**

**Antes:** 4 `<a href="#">` com 5 efeitos de hover.
**Depois:** 4 `<div>` estáticos, sem hover e sem cursor de link.

Estado, no vocabulário do `CLAUDE.md`: **`VERIFIED`** — o HTML servido pelo
servidor de desenvolvimento já não tem um único `<a>` dentro da secção
`#o-metodo`. Ver secção 6 para o que *não* verifiquei.

---

## 2. Porque não escolhi criar as âncoras

A opção A era criar secções-âncora na própria landing para onde os cartões
apontassem. Descartei-a, e a razão é concreta, não estética:

**Não existe conteúdo para essas secções.** Os pilares só existem como
etiqueta: `t("method.p0")` a `t("method.p3")` são quatro palavras soltas
(`src/app/[locale]/page.tsx:118-123`). Não há um parágrafo sobre calistenia
em lado nenhum do repositório. Criar as âncoras obrigaria a escrever quatro
secções de conteúdo novo — e, pela regra de i18n do projeto, **em pt, en e es**,
o que dá doze blocos de texto.

Isso é trabalho de produto e de conteúdo, não uma correção de link morto. E o
`CLAUDE.md` é explícito em dois pontos que se aplicam aqui: *"NÃO adiciones
funcionalidades que não foram pedidas"* e *"NÃO inventes dados"*. Escrever eu
próprio a descrição do método de treino do Black Forge seria inventar
posicionamento de produto que só tu podes definir.

A opção B resolve o defeito real relatado — *"parecem clicáveis e não levam a
lado nenhum"* — sem inventar nada. Se um dia houver conteúdo por pilar, os
cartões voltam a ser links; o trabalho não fica desperdiçado.

---

## 3. O que mudei

### `src/app/[locale]/page.tsx`

O elemento passou de link a contentor:

```diff
-<a
-  key={pillar.key}
-  href="#"
-  className="group relative block overflow-hidden aspect-[4/3] sm:aspect-[3/4]"
+<div
+  key={pillar.key}
+  className="relative overflow-hidden aspect-[4/3] sm:aspect-[3/4]"
```

Três detalhes que andam juntos com isto:

- **`group` saiu da className.** Era esta classe que ativava todas as regras
  `.group:hover .method-card-*` do CSS. Sem ela, o hover morre por inteiro —
  que é exatamente o pedido.
- **`block` saiu** porque um `<div>` já é `display: block` por omissão.
- **`group-hover:text-dourado transition-colors duration-300`** saiu do `<h3>`.
  Era o título a acender a dourado ao passar o rato.

E removi três elementos que só existiam para o hover e que, sem ele, ficariam
no DOM permanentemente invisíveis:

| Elemento removido | O que fazia |
|---|---|
| `<div className="method-card-overlay" />` | Véu dourado que aparecia no hover |
| `<div ... opacity-0 group-hover:opacity-100 ...>` | Borda dourada interior no hover |
| `<div className="method-card-line" />` | Linha dourada que crescia da esquerda |

**Não toquei** na imagem, no overlay base (o gradiente escuro que deixa o
título legível), no número decorativo de fundo, no título nem na barra
vermelha. O cartão continua a ter o mesmo aspeto em repouso.

### `src/app/globals.css`

Limpei as regras que ficaram órfãs — não deixei CSS morto no ficheiro:

- Removidas as 5 regras `.group:hover .method-card-*` (overlay, número,
  imagem, linha, barra).
- Removidas as definições `.method-card-overlay` e `.method-card-line` por
  inteiro, já que os elementos que as usavam desapareceram.
- Removidas 3 declarações `transition` que já não tinham nada para animar
  (em `.method-card-number`, `.method-card-image` e `.method-card-bar`).
- `.method-card-image` e `.method-card-bar` ficaram só com o estado de
  repouso, e atualizei os comentários que ainda diziam "no hover".

Saldo: **48 linhas de CSS removidas, 2 acrescentadas.**

Confirmei antes de apagar que estas classes só são usadas nesta secção da
landing — `grep -rn "method-card" src/` devolve exclusivamente
`src/app/[locale]/page.tsx`. Nenhum outro componente perde estilos.

### `AUDITORIA.md`

E-7 aparecia em quatro sítios do documento, todos a dizer "continua por
resolver". Atualizei os quatro para não ficar informação contraditória:
a linha da tabela-resumo, a ficha detalhada do item, a lista de
"propositadamente não corrigido" e o bloco de revalidação.

---

## 4. Ficheiros alterados

| Ficheiro | + | − |
|---|---:|---:|
| `src/app/[locale]/page.tsx` | 4 | 17 |
| `src/app/globals.css` | 2 | 48 |
| `AUDITORIA.md` | 10 | 6 |

Nenhuma migração, RLS, variável de ambiente, dependência, chave de tradução,
texto legal, copy de marketing ou lógica de autenticação/pagamento foi tocada.
**Zero chaves de i18n mudaram** — as etiquetas dos pilares são as mesmas.

---

## 5. Quality gates

| Gate | Resultado |
|---|---|
| `npx tsc --noEmit` | ✅ passa, sem output |
| `npm run build` | ✅ `Compiled successfully in 3.2s` |
| `npm run lint` | ⚠️ 13 erros — **todos pré-existentes** |
| `grep -rn 'href="#"' src/` | ✅ zero ocorrências no repositório |
| HTML servido em `/pt` | ✅ zero `<a>` dentro de `#o-metodo` |

Sobre o lint: os 13 erros estão em `src/app/page.tsx`, `MobileNav.tsx`,
`Navbar.tsx`, `LanguageSwitcher.tsx`, `QuizResponseModal.tsx`, `UserModal.tsx`
e `FAQPage.tsx`. **Nenhum dos dois ficheiros que alterei aparece na lista.**
São os mesmos erros que a `AUDITORIA.md` já regista como fora do âmbito
mecânico. Não os toquei.

### Verificação no servidor real

Não me fiquei pelo código-fonte. Corri `npm run dev`, pedi `/pt`, e inspecionei
o HTML que o servidor devolveu:

- `href="#"` no HTML renderizado: **0 ocorrências**.
- Tags `<a>` dentro do bloco `id="o-metodo"`: **nenhuma**.
- Classes presentes: `method-card-image`, `method-card-number`,
  `method-card-bar` — as três que era suposto sobreviverem.
- O texto dos pilares continua a ser servido (confirmei "CALISTENIA" no bloco).

---

## 6. O que NÃO verifiquei

**Não há screenshot.** Esta máquina não tem Chromium, Chrome nem Playwright
instalados — confirmei, não assumi. A verificação é ao nível do DOM e do CSS,
não do pixel.

O que isto significa na prática: sei com certeza que os cartões já não são
links e que as regras de hover deixaram de existir. **Vale a pena abrires a
landing e passares o rato pelos 4 cartões** para confirmares que o aspeto em
repouso te agrada agora que a animação desapareceu — os cartões ficam
visualmente estáticos, e essa é uma escolha estética que é tua, não minha.

Se achares que ficaram mortos de mais, há um meio-termo que não reintroduz o
problema: manter uma animação subtil apenas decorativa (por exemplo o zoom
lento da imagem) sem o cursor de link nem a borda dourada, que eram os dois
sinais mais fortes de "isto é clicável". Diz e faço.

---

## 7. Estado da branch `fix/contraste-tokens`

Esta correção entra na branch que já estava pronta para merge. O que a branch
leva, no total:

| Commit | O quê |
|---|---|
| `289ab19` | Contraste WCAG AA em toda a app — 20 cores a reprovar → 0 |
| `5d8cd36` | Relatório de contraste + 3 correções à auditoria |
| `c15995d` | Relatório alargado a toda a intervenção |
| `fbfc678` | Correção de contagem de commits no relatório |
| *(por commitar)* | **E-7 — links mortos do "Método"** |

Detalhe completo da parte de contraste em `docs/2026-09-04-contraste-correcao.md`.

**Ainda não commitei.** Como manda o `CLAUDE.md`, anuncio primeiro: os ficheiros
a entrar seriam `src/app/[locale]/page.tsx`, `src/app/globals.css` e
`AUDITORIA.md`, mais este relatório. Diz e faço o commit.

---

## 8. Nota para o outro programador

Mudança pequena e local, mas convém saber: as classes CSS
`.method-card-overlay` e `.method-card-line` **deixaram de existir**. Se
tiveres trabalho local que as use, deixou de ter estilo. O padrão
`.group:hover` continua disponível no Tailwind para tudo o resto — só as
cinco regras específicas dos cartões do método é que saíram.

Nenhum ficheiro foi movido nem renomeado.

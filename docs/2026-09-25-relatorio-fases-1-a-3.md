# Relatório — reconstrução do website, Fases 1 a 3

**Data:** 2026-09-25
**Branch:** `feat/redesenho-nova-direcao` — **nada commitado, nada em `main`**
**Estado:** Fases 1, 2 e 3 `APPLIED` + `VERIFIED` no browser
**Ponto de retoma:** `docs/ESTADO-RECONSTRUCAO-WEBSITE.md`

---

## 0. Resumo em números

| | |
|---|---|
| Ficheiros alterados | 23 (**+1201 / −1359** linhas) |
| Ficheiros novos | 20 |
| Ficheiros apagados | 5 secções substituídas |
| Componentes partilhados novos | 7 (1096 linhas) |
| Secções de homepage | 10 ficheiros (1083 linhas) |
| Chaves i18n | 1236 em PT/EN/ES, **zero divergências** |
| Páginas reconstruídas | `/` e `/como-funciona` |

**Barreiras, em todas as fases:** `tsc` 0 erros · `build` ✓ 84/84 páginas ·
lint delta **0** · `contraste.mjs` `FALHA: 0` · 0 erros de consola ·
sem scroll horizontal em desktop nem mobile · PT/EN/ES a 200.

---

## 1. De onde partimos

A auditoria mediu o defeito em vez de o estimar:

| Ficheiro | `max-w-` | réguas | `display-secao` | imagens |
|---|---|---|---|---|
| `FAQPage` | 7 | 0 | 4 | **0** |
| `HowItWorksPage` | 8 | 3 | 1 | 3 |
| `PlanosPage` | 10 | 7 | 3 | **0** |
| `StoriesPage` | 11 | 10 | 8 | 3 |
| Homepage | 21 | 9 | 8 | 26 |
| **Total** | **57** | **29** | **24** | 32 |

> A página do benchmark é uma sequência de **momentos de média full-bleed
> com o texto escrito por dentro deles**. A nossa era uma sequência de
> **contentores `max-w-6xl` com cartões lá dentro**.

E o título de **secção** do benchmark (72px) era maior do que o nosso
título de **hero** (60px).

---

## 2. Fase 1 — sistema visual global

### Escala tipográfica (substituiu a antiga em todo o site)

| Token | Antes | Agora |
|---|---|---|
| `.display-hero` | 36→60px | **44→96px** |
| `.display-capitulo` | — | **32→72px** (novo) |
| `.display-pagina` | 30→42px | 32→72px |
| `.display-secao` | 24→34px | **28→44px** |
| `.display-bloco` | — | **22→28px** (novo) |
| `.display-cartao` | 18→21px | inalterado |

**Decisão:** subir os tokens existentes em vez de criar tokens paralelos.
Duas escalas a conviver durante meses era pior do que um estado
intermédio em que as páginas interiores ficam grandes antes de serem
recompostas.

### Contentores

- **`.secao-full`** — sem largura máxima, sem padding lateral
- **`.gutter`**, **`.medida-texto`** (65ch), **`.medida-titulo`** (18ch),
  **`.medida-titulo-largo`** (26ch)
- **23 separadores `secao border-t border-linha` removidos.** Os outros 17
  são divisores legítimos dentro de componentes e ficaram

### Superfícies

- **`.folha-clara`** — secção inteira clara, de bordo a bordo, raio 40px só
  no topo. Não é um cartão: é uma mudança de capítulo
- `html { overflow-x: clip }` — `clip` e não `hidden`, porque `hidden`
  parte o `position: sticky`

### Motion

Tokens `--motion-rapido/base/lento/ease` em CSS + `EASE`/`DUR` em TS.

**Achado:** a curva de movimento vivia em **dois sítios que não se
conheciam** — `PREMIUM_EASE` no `SlideWrapper` do questionário (a curva
certa) e `ease: 'easeOut'` no `lib/motion.ts` do site. O funil e o
marketing moviam-se de maneiras diferentes sem que ninguém tivesse
decidido isso. Agora partilham `EASE`.

### Componentes partilhados

| Componente | Origem | Linhas |
|---|---|---|
| `Revelar` | **novo** — scroll reveal, 2 variantes | 82 |
| `PillNav` + `useSeccaoAtiva` | **extraído do `FAQPage`** | 164 |
| `Acordeao` | **extraído** de `FAQPage` + `PorqueBlackForgeAccordion` | 195 |
| `BlocoMedia` | **novo** — acordeão + média sticky | 98 |
| `MediaFullBleed` | **novo** — vídeo com 4 guardas | 174 |
| `CtaFlutuante` | **novo** — CTA persistente com inversão | 141 |
| `NavShell` | **novo** — nav auto-hide | 77 |
| `lib/assets.ts` | **novo** — registo de média | 165 |

O `PillNav` e o `Acordeao` **não foram inventados**: a `/perguntas` já
tinha os dois padrões. Estavam na página menos visível do site.

### Navegação e rodapé

- Nav esconde ao descer (−73px), revela ao subir
- `Admin` saiu da barra pública — o `UserMenu` já o tinha no dropdown
- Seletor de idioma passou para o rodapé
- Rodapé com wordmark grande e tagline à escala

---

## 3. Fase 2 — homepage

### Sequência final (10 secções)

```
Hero              média full-bleed, título 96px POR DENTRO dela
Pausa             tipográfica, assimétrica, sem imagem
Plano             acordeão + plano REAL sticky
Momentos          4 momentos do produto: coach, treino, alimentação, progresso
Personas          grelha masonry, 4 caras
Porquê      ──── FOLHA CLARA + sub-nav sticky
Contraste         corte seco para preto
Planos      ──── FOLHA CLARA — preço, uma vez só
Perguntas         6 perguntas, título sticky
Rodapé + CTA flutuante
```

**Ritmo:** escuro → **CLARO** (argumento) → escuro (corte) → **CLARO**
(decisão de comprar) → escuro. Duas subidas para a luz, cada uma com
função distinta.

### O padrão central: fotografia com a UI do produto POR CIMA

Descoberto no vídeo da **homepage** do benchmark (mobile, frames 6 e 8) —
que só apareceu a meio do trabalho e era a peça que faltava. Não é uma
captura de app dentro de um telemóvel: é a fotografia de uma pessoa real
com a interface composta por cima dela. O produto aparece **aplicado à
vida**, não ao lado dela.

É isso que a `MomentosSection` implementa, com a UI a transbordar −6% para
fora do enquadramento da foto.

### Secções substituídas

| Saiu | Porquê |
|---|---|
| `ComoFuncionaSection` (8 cartões) | Quatro passos em paralelo lêem-se como lista de funcionalidades; em sequência com prova ao lado, como um processo |
| `SistemaSection` (4 painéis, overlays a 11px) | Não mostrava o produto — mostrava 4 palavras sobre ele |
| `PlanosTeaserSection` | Preço repetido na mesma página |
| `BFAppRevealSection` | Absorvida pelos momentos |
| `PorqueBlackForgeAccordion` | Tabs escondiam 2/3 do argumento |

### Métricas, medidas no browser

| | Antes | Agora |
|---|---|---|
| `h1` | 60px | **96px** |
| `max-w-6xl` | 21 | **0** |
| Cartões `.superficie` | ~20 | **2** |
| Scroll horizontal | 1752px | **1440px** |
| Altura | 7737px | 14363px (16 ecrãs) |
| Erros de consola | — | **0** |

---

## 4. Fase 3 — `/como-funciona`

8 secções, 6,6 ecrãs, 0 contentores estreitos, 1 folha clara.

| Mudança | Porquê |
|---|---|
| **Hero próprio (B1)** | Duplicava o da homepage. A distinção é de ASSUNTO: a home é sobre a pessoa, esta sobre o momento da decisão — alguém a responder, nunca a treinar |
| **"Para quem é isto" (8 cartões) → removido** | Pertence a `/historias`. Chaves intactas |
| **Tabela comparativa → removida** | Vai para `/planos` na Fase 4. Chaves intactas |
| **Passo 2 usa o plano REAL** | É o passo em que o produto aparece |

---

## 5. Posicionamento — copy de roadmap removida

Decisão do dono: **o site vende o BFApp como produto real**, não a ideia.
Website e app lançam juntos. Nada de roadmap no site público.

| Onde | O que dizia |
|---|---|
| Homepage — planos | Bloco inteiro "Próxima evolução do BFApp" + "Estas três funcionalidades ainda não existem" |
| `/como-funciona` | `includes.i5` — "Coach por conversa (em desenvolvimento)" |
| `/como-funciona` | `includes.i8` — "Registo alimentar (em desenvolvimento)" |
| `/como-funciona` | `process.step4P2` — "A progressão automática … ainda não existe" |

**Nenhuma chave foi apagada** — deixaram de ser renderizadas. Verificado
no browser: **zero ocorrências** de "em desenvolvimento", "ainda não
existe", "próxima evolução" ou "em breve".

### UI conceptual do BFApp

`UIConceptualBFApp.tsx` — quatro ecrãs (`UI-01` a `UI-04`: coach, treino,
alimentação, progresso), **todos com selo `Conceito` visível e
obrigatório**, não opcional por parâmetro.

São placeholders de desenvolvimento. **Antes do lançamento público têm de
ser substituídos por capturas reais do BFApp** (Direção Mestra §8).

---

## 6. Paleta — só o tratamento da superfície clara

Decisão do dono: adotar o **tratamento** da superfície clara do benchmark,
não as cores dele. A brasa continua a ser o acento; nada da identidade
WHOOP entrou.

| Token | Valor | Nota |
|---|---|---|
| `--color-superficie-clara` | `#F5F5F7` | **novo** |
| `--color-verde-escuro` | `#0F7A38` | **novo** |

As folhas claras usavam `--color-branco-cinza`, que é a cor de **texto**
do site — duas decisões presas uma à outra. Agora estão separadas.

### Defeito de acessibilidade encontrado e corrigido

`--color-verde` (`#22C55E`) dá 18,9:1 sobre o fundo escuro mas **2,09:1
sobre `#F5F5F7`**. O selo "Poupa 10%" estava praticamente ilegível desde
que a secção de preços passou a folha clara, na Fase 2. `#0F7A38` dá
**4,99:1**.

O `scripts/contraste.mjs` não apanhou isto porque **só valida contra a
escada de fundos escuros**. Só apareceu por cálculo manual. Ficou
registado nas armadilhas do documento de estado.

Contraste do texto na folha subiu de 17,67:1 para **18,17:1**.

---

## 7. Assets

**Nenhuma imagem foi escolhida ou inventada.** Todos os espaços estão
reservados com a geometria final e uma ficha de produção visível.

| Tipo | Quantidade |
|---|---|
| Fotografias | 15 (IMG-06, 14-17, 20-23, 30-33, 40-42) |
| Vídeos | 3 heros (podem sair da mesma sessão de filmagem) |
| Capturas reais do BFApp | 4 (UI-01 a UI-04) |
| **Bloqueado — não produzir** | IMG-12 (ecrã Coach) |

A lista completa, com os 24 campos por asset, está em
`docs/ESTADO-RECONSTRUCAO-WEBSITE.md`, secção 5.

**Explicitamente a NÃO produzir:** visual por cartão de preço (temos 1
produto, não 3), fotografia de atletas ou parceiros, e **qualquer
estatística de eficácia** — o benchmark usa *"91 more minutes of weekly
activity"* como prova; não temos dados equivalentes e não se fabrica
nenhum.

---

## 8. Armadilhas encontradas — registadas para não repetir

1. **Screenshots `fullPage` falseiam o `whileInView`.** Os títulos
   aparecem esbatidos e parece um bug que não existe. Verificar sempre com
   scroll real
2. **`overflow-x: hidden` parte o `position: sticky`.** Usar `clip`
3. **Transbordos em `%` saem do gutter.** Máximo −6%, com `overflow-x:
   clip` de rede
4. **`IntersectionObserver` só entrega as entradas que MUDARAM.** Manter um
   `Set`, nunca decidir estado a partir do último lote
5. **Estilo inline ganha sempre ao CSS.** Fundos que reagem ao ambiente
   vivem no stylesheet
6. **`contraste.mjs` só valida fundos escuros.** Cores sobre `.folha-clara`
   calculam-se à mão
7. **O `NavbarCtaButton` só renderiza sem sessão.** Gravações com sessão
   iniciada não mostram o CTA — não é regressão

---

## 9. Pendente de decisão do dono

- **O `CLAUDE.md` contradiz a Direção Mestra.** Continua a exigir
  `.selo-futuro`/`.bloco-futuro` e copy condicional para os ecrãs 6-9,
  que a Direção Mestra §1 proíbe no site público. Segui a Direção Mestra.
  **O `CLAUDE.md` tem de ser atualizado pelo dono**
- `/planos` ainda mostra `pricingPage.soon.*` — **é o último sítio do site
  com copy de roadmap**. Alinhar na Fase 4

---

## 10. A seguir

| Fase | O quê | Assets? |
|---|---|---|
| **4** | `/planos` — hero com média, recebe a tabela comparativa, alinhar `pricingPage.soon.*` | Não |
| 5 | `/historias` — conduzida por fotografia, 6 personas | Não |
| 6 | `/perguntas` — acordeão premium, timeline | Não |
| 7 | `/questionario` — **não reconstruir**, só herdar tokens. 17 passos fixos | Não |
| 8 | Autenticação — painel com média | Não |
| 9 | Substituir espaços reservados pelos assets reais | **Sim** |
| 10 | Refinamentos, transições entre páginas | Não |

**As fases 4 a 8 não precisam de uma única fotografia.**

### Prioridade baixa, deliberadamente adiado
O menu mobile continua a ser um painel lateral de 320px, não o full-screen
do benchmark. Funciona e não tem defeito — é melhoria, não correção.

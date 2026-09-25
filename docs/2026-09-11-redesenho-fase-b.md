# Redesenho — FASE B: sistema visual

**Data:** 2026-09-11
**Modo:** `IMPLEMENTATION` → `HARDENING`
**Branch:** `feat/redesenho-nova-direcao`
**Commits:** `7b826b0` (roleta pré-existente) · `b86f99b` (Fase B)
**Âmbito aplicado:** landing (`/[locale]`) e questionário (18 passos), mais o
enquadramento que os dois partilham (navbar, footer, menu mobile).

---

## 1. Resumo

O sistema existe e está aplicado a duas superfícies. Os dois produtos visuais
que havia no repositório passaram a um: mesma fonte, mesma escada de
superfícies, mesmos cantos, mesma cor de ação, mesma regra de movimento.

Três números que resumem a fase:

| | Antes | Depois |
|---|---:|---:|
| Hex literais em `src/features/quiz` | 98 | **0** |
| Hex literais na landing | 41 | **0** |
| Animações em loop infinito na landing | 7 | **0** |
| Ficheiros `.tsx` a renderizar em Arial | ~135 | **0** |
| Pares texto/fundo medidos pelo gate | 0 | **15** |

E uma coisa que não estava prevista: **o gate novo apanhou duas falhas reais
de AA neste mesmo commit** — ver §6.

---

## 2. O que mudou, ficheiro a ficheiro

### Sistema

| Ficheiro | O quê |
|---|---|
| `src/app/globals.css` | Reescrito. Tokens de elevação, linha, dourado com estados, verde, escala de cantos. `body` passa de Arial para Barlow. Classes base: `.display`, `.eyebrow`, `.superficie`, `.superficie-interativa`, `.bloco-futuro`, `.selo-futuro`, `.btn` + três variantes, `.secao`, `.entrada`. Bloco global de `prefers-reduced-motion`. |
| `scripts/contraste.mjs` | Fundos lidos dos tokens. Bloco novo de texto sobre superfície colorida. Ver §6. |

### Landing e enquadramento

| Ficheiro | O quê |
|---|---|
| `src/app/[locale]/page.tsx` | Reescrito. −190 linhas. |
| `src/components/layout/Navbar.tsx` | Fundo e fio da navbar por token; links de ouro para neutro; "Registar" passa a botão secundário. |
| `src/components/layout/Footer.tsx` | Fundo e fio por token; a tagline deixa de ser dourada em itálico maiúsculo. |
| `src/components/layout/MobileNav.tsx` | Os dois botões de autenticação passam a `.btn`; cores por token (as bandeiras dos idiomas ficam — são cores de terceiros). |
| `src/components/layout/UserMenu.tsx` | Cores por token. |

### Questionário

24 ficheiros. A varredura converteu **207 classes** de cor arbitrária em
tokens; o resto foi feito à mão (atributos SVG, sombras, gradientes).
Os que mudaram de comportamento visual e não só de cor:

| Ficheiro | O quê |
|---|---|
| `shared/StepCTA.tsx` | Passa a `.btn .btn-primario`. Sai o pulsar de atenção. A prop `variant` fica por compatibilidade mas já não faz nada. |
| `shared/BigOptionCard.tsx` `MultiOptionCard.tsx` `BodyTypeCard.tsx` | Estado selecionado deixa de ser dourado. Sai o `scale: 1.02` ao selecionar. |
| `shared/ScaleSelector.tsx` | Sai o halo de 16px à volta do número selecionado. |
| `shared/ScoreGauge.tsx` | Sai o `drop-shadow` dourado. |
| `shared/BodyDiagram.tsx` | Sai o `drop-shadow` das zonas ativas; contorno por token. |
| `shared/StepTitle.tsx` | Subtítulo sobe de `aco` para `aco-claro` — é texto de orientação, não texto secundário. |
| `QuizProgress.tsx` | Barra de progresso passa de dourado a branco. |
| `QuizShell.tsx`, `Step17Resultado.tsx` | Sai a lavagem dourada de fundo. |
| `Step16Analise.tsx`, sliders | Gradiente dourado→laranja substituído por dourado sólido (o laranja não estava na paleta). |

### Fora do âmbito, tocados à mesma

| Ficheiro | Porquê |
|---|---|
| `features/landing/components/StoriesPage.tsx` | 3 CTAs com texto a 4.47:1. Correção de acessibilidade, permitida sem aprovação pelo BF-EOS. |
| `features/plan/components/QuizPlanTeaser.tsx` | O mesmo, 1 CTA. E é usado no passo 17, portanto está no âmbito por via indireta. |

---

## 3. As decisões que tomei dentro da fase

Usei a autonomia que deste. Estas são as que mudam o aspeto e que talvez
queiras contestar:

**a) O dourado saiu do questionário quase todo.**
A regra da Fase A é "dourado = conquistado". Escolher uma resposta não é uma
conquista, é uma ação. Por isso: o estado selecionado passou a um fio branco
sobre superfície elevada, a barra de progresso passou a branca, e o botão de
continuar passou a **brasa** — a mesma cor de ação da landing.

O efeito é que o dourado só volta a aparecer no **passo 17/18**, quando o
plano aparece, e na roleta. É exatamente aí que ele deve significar alguma
coisa. Se achares frio demais, é a primeira coisa a reverter e é barata.

**b) Uma exceção declarada à regra do dourado: o foco.**
`focus-visible` continua dourado em todo o lado. Não é decoração — é uma
affordance de acessibilidade que tem de ser inconfundível, e o dourado é a cor
de maior contraste da paleta a seguir ao branco.

**c) Os cantos ficaram em 10px.**
Entre o zero da landing (cartaz industrial) e os 16px do questionário (app).
10px lê como software sem perder a aresta. Botões e chips a 6px, modais a 16px.

**d) A assinatura `DISCIPLINA / SUPERAÇÃO / EVOLUÇÃO` saiu do hero.**
Era o maior objeto do ecrã e estava marcada `aria-hidden`. As chaves
`hero.title1/2/3`, `hero.slogan1/2` **ficaram sem uso** — não as apaguei,
porque apagar copy é decisão da Fase C. Decide lá se voltam noutra forma.

**e) As quatro fotografias do Método saíram da landing.**
`calistenia.jpg`, `forca.jpg`, `resistencia.jpg`, `disciplina.jpg` continuam no
repositório, para `/como-funciona`. Os pilares são agora superfícies com número
e nome.

**f) Não inventei o painel "mostrar o produto".**
Era a alavanca mais forte da Fase A §2.2 — mostrar a semana de treino real e a
exclusão por lesão em vez de uma fotografia de ginásio. **Não a fiz**, porque
precisa de chaves de copy novas e copy é a Fase C. O espaço na coluna direita
do hero está preparado para a receber. Digo-o em vez de fingir que a fase
ficou completa.

---

## 4. O que não mudou, e porquê

- **`/como-funciona`, `/planos`, `/historias`, `/perguntas`, `/conta`, área
  legal e admin.** Ficam no sistema antigo até à Fase E. As classes legadas
  (`.cta-primary`, `.cta-secondary`, `.scroll-indicator`) continuam em
  `globals.css`, numa secção marcada, só para essas páginas não mudarem sem
  revisão.
- **Nenhuma chave de `messages/*.json`.** Zero. A copy é a Fase C, e a
  paridade continua em 1133 chaves nos três idiomas.
- **A roleta.** Fase D.
- **O gerador de planos, o catálogo de exercícios, `pricing.ts`, os textos
  legais e a estrutura de dados do questionário.** Intocados, conforme §8 do
  briefing.
- **`--color-onix`.** Mantido como legado porque `/conta`, o admin e as páginas
  legais ainda o usam. Nada novo o usa. Sai na Fase E.

---

## 5. Dois componentes ficaram órfãos

`src/features/landing/components/HeroParticles.tsx` e `MethodCarousel.tsx`
deixaram de ser importados por alguém. **Não os apaguei** — apagar ficheiros
exige aprovação tua (BF-EOS, change policy). Diz se queres que saiam na Fase E
ou se preferes guardá-los.

---

## 6. O gate de contraste — e o que ele apanhou

Duas alterações:

**a) Os fundos deixaram de estar escritos à mão.** Estavam fixos no código
(`#050505`, `#141416`, `#1A1A1A`). Mudar a paleta sem mexer no script fazia o
gate passar a dizer PASS sobre valores que já não existiam. Agora lê
`--color-fundo`, `--color-superficie` e `--color-superficie-alta` do
`globals.css`. Não podem divergir.

**b) Passou a medir texto sobre superfície colorida.** Este era o buraco. Faz
duas coisas: verifica os pares declarados pelo sistema (as classes `.btn-*`,
que não aparecem como utilitários em `src/`) e **varre `src/` à procura de
`bg-<token>` e `text-<token>` na mesma linha** e mede cada par que encontra.

Resultado, na primeira execução:

| Par | Rácio | Onde |
|---|---:|---|
| `bg-brasa` + `text-branco-cinza` | **4.47 ✗** | 4 CTAs (3 em `/historias`, 1 no teaser do plano) |
| `bg-dourado-hover` + `text-branco-cinza` | **1.76 ✗** | menu mobile |

O primeiro é a falha que eu tinha previsto na Fase A. O segundo **fui eu que o
introduzi nesta sessão**, ao converter o botão de registo do menu mobile: o
hover ficava dourado e o texto claro. O gate apanhou-o antes de eu commitar,
que é precisamente para isso que ele serve. Ambos corrigidos.

Há um terceiro caso que o scanner reportou e que é falso positivo: apanhava
`bg-onix` e `text-onix` dentro de um **comentário** do `globals.css`. O scan
passou a ser só sobre `.tsx`/`.ts`.

---

## 7. Gates

| Gate | Base (Fase A) | Agora |
|---|---|---|
| `npm run build` | PASS | **PASS** |
| `npx tsc --noEmit` | PASS | **PASS** |
| `npm run lint` | 13 erros | **13 erros — delta 0** |
| `node scripts/contraste.mjs` | exit 0 | **exit 0**, agora com 15 pares medidos a mais |
| Paridade pt/en/es | 1133 | **1133 — PASS** |

Teste de fumo adicional, porque build a passar não prova que a página
renderiza: arranquei o servidor de produção e pedi as duas rotas.

| Rota | Resultado |
|---|---|
| `GET /pt` | **200**, 152 KB |
| `GET /pt/questionario` | **200**, 112 KB, primeiro passo presente no HTML |

E confirmei no CSS servido que os tokens chegam ao browser
(`--color-fundo:#0a0a0c`, `--color-superficie:#121216`, …), que
`body{font-family:var(--font-barlow)…}` está ativo, e que
`.btn-primario{…color:#fff}` é o que sai.

---

## 8. O que NÃO consegui verificar

Isto é o essencial desta secção: **não vi nenhuma das duas páginas.** Não há
browser neste ambiente. O que está verificado é que renderizam sem erro, que o
CSS certo é servido e que os números de contraste passam. O que **não** está
verificado é se ficam bem.

Em concreto, o que preciso que olhes:

1. **O hero.** A frase passou a ser o maior objeto. Tem o peso certo? O
   `clamp(2.4rem, 5.4vw, 4.25rem)` pode ficar grande de mais em ecrãs entre
   1100 e 1400 px.
2. **O atleta sem as sombras.** Perdeu os três `drop-shadow`. Pode ficar
   "colado" ao fundo. É o candidato nº 1 a ajuste.
3. **Os pilares do Método sem fotografia.** Quatro caixas com uma palavra cada.
   Pode estar demasiado vazio — é a minha maior dúvida da fase.
4. **O questionário em Barlow.** É a mudança com mais risco de partir
   alinhamentos: Barlow é mais estreita que Arial, e o texto pode passar a
   ocupar menos linhas. Vê sobretudo os passos com sliders (6, 8, 9, 12) e o
   passo 17, que é o mais denso.
5. **O botão de continuar a vermelho**, 18 vezes seguidas.
6. **Mobile.** Tudo o que está acima, a 390 px de largura.

Nada disto está `VERIFIED`. Está `APPLIED`.

---

## 9. Estados

| Peça | Estado |
|---|---|
| Tokens de paleta, cantos e tipografia | `APPLIED` — no código e servidos, confirmado no CSS de produção |
| Classes base (`.btn`, `.superficie`, `.eyebrow`, `.selo-futuro`, …) | `APPLIED` — `.bloco-futuro` e `.selo-futuro` ainda sem uso; entram na Fase C |
| Landing no sistema novo | `APPLIED` — renderiza 200; aparência `NOT VERIFIED` |
| Questionário no sistema novo | `APPLIED` — renderiza 200; aparência `NOT VERIFIED` |
| `contraste.mjs` a medir botões | `VERIFIED` — apanhou duas falhas reais e falhou o build por causa delas |
| Correção do CTA a 4.47:1 | `VERIFIED` — medido antes e depois |
| Roleta | `WRITTEN` (trabalho teu, commitado em `7b826b0`) — Fase D |
| Painel "mostrar o produto" no hero | **não feito** — precisa de copy, Fase C |
| Fotografia nova | `BLOCKED(on dono)` — briefings na Fase A §6.3 |

---

## 10. Nota de handover

Para o outro programador, se estiver a trabalhar em cima de `main`:

- **`--color-aco` não mudou de valor, mas quase tudo o resto mudou de nome.**
  Classes como `bg-[#0B0B0B]`, `text-[#F5F5F5]` e `border-[#1E1E1E]`
  desapareceram de `src/features/quiz` e do enquadramento. Um merge que traga
  essas classes de volta não dá erro de compilação — passa a pintar cores fora
  da paleta, e o `contraste.mjs` só apanha se forem cores de texto.
- **`body` deixou de ser Arial.** Qualquer ajuste de espaçamento feito contra a
  métrica do Arial vai parecer errado.
- **`.card-forge`, `.hero-title-brasa`, `.method-card-*`, `.stat-number-pulse`
  e `forge-card-appear` foram removidos do `globals.css`** — só a landing os
  usava, e a landing foi reescrita.
- A roleta foi commitada em `7b826b0` tal como estava na árvore de trabalho de
  `main`, sem alterações minhas.

---

## 11. A seguir

Fase C — copy, PT primeiro. Começa pela landing, onde há agora cinco chaves
sem uso (`hero.title1/2/3`, `hero.slogan1/2`) à espera de decisão, e onde o
painel de produto do hero precisa de chaves novas para existir.

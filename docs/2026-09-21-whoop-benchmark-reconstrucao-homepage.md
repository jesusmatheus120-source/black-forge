# WHOOP WEBSITE — análise dos dois vídeos e reconstrução proposta da homepage

**Data:** 2026-09-21
**Estado:** `WRITTEN` — análise e proposta. **Zero código alterado, zero canvas
alterado, zero asset criado.** Nada aqui está implementado.
**Branch no momento da análise:** `feat/redesenho-nova-direcao`, último commit
de código `2181b14`.
**Fontes:** dois vídeos fornecidos a 2026-09-21, extraídos frame a frame
(1 fps para o percurso completo, 5 fps nas transições).
**Continuidade de:** `docs/2026-09-14-whoop-website-analise-direta-video.md`,
`docs/2026-09-14-arquitetura-final-homepage-desktop-mobile.md`,
`docs/2026-09-14-levantamento-por-localizacao-assets-animacoes.md`.

---

## 0. O que os vídeos são de facto — ler antes de tudo

Pediste dois vídeos "gravados diretamente do website da WHOOP". Não é o que
está nos ficheiros. Verifiquei frame a frame antes de analisar.

| Ficheiro | Duração | O que contém de facto |
|---|---|---|
| `08c01ac4…` | 80,2 s · 1920×1112 · 60 fps | **O nosso site**, em `localhost:3000`. Seletor de idioma → `/pt` (homepage completa) → `/pt/como-funciona` → `/pt/planos` → `/pt/historias` → `/pt/perguntas`. Começa e acaba no OBS. |
| `2f43b01c…` | 48,2 s · 1920×1112 · 60 fps | **A WHOOP**, em `whoop.com/pt/en/…`. Quatro páginas: `/how-it-works`, `/membership`, `/whoop-trials`, `/difference`. |

Duas consequências, ambas importantes:

**1. A homepage da WHOOP não aparece em lado nenhum.** O benchmark que tenho é
o miolo de product-marketing da WHOOP, não a home. Isto é menos mau do que
parece, e vale a pena perceber porquê: a WHOOP **distribui** por quatro páginas
o trabalho que a nossa homepage tem de fazer sozinha — o "como funciona" em
`/how-it-works`, o preço em `/membership`, a diferenciação em `/difference`, a
entrada sem risco em `/whoop-trials`. Ou seja: o material que tenho é
exatamente o vocabulário de secções que precisamos de importar. O que **não**
posso afirmar a partir destes vídeos é a ordem e o ritmo da home deles. Onde a
proposta abaixo decide sequência, a decisão é minha e está assinalada como tal —
não é observação.

**2. O vídeo 1 é o levantamento do estado atual que o teu ponto 5 pedia.** É
melhor prova do que ler o código, porque mostra o produto a correr. Uso-o como
fonte para a secção B.

**Uma observação do vídeo 1 que não é um defeito, mas engana a leitura:** a
gravação foi feita com sessão iniciada (vê-se o avatar `M` e o link `Admin` no
nav). O `NavbarCtaButton` só é renderizado para quem **não** tem sessão
(`Navbar.tsx:106`). Portanto **todo o vídeo 1 mostra a homepage sem nenhum CTA
no nav** — e essa não é a experiência do visitante. O CTA persistente existe e
funciona; simplesmente não podia aparecer nesta gravação. Não confundir com
regressão.

---

# A. ANÁLISE DO WHOOP WEBSITE

## A.1 — Cronologia do vídeo 2, momento a momento

| t | Página | O que está no ecrã | O que está a acontecer |
|---|---|---|---|
| 0:00–0:01 | — | OBS | início da gravação |
| 0:01–0:04 | `/how-it-works` | Hero B&W, "How WHOOP works" | hero em máscara circular; scroll lento para baixo |
| 0:04 | idem | "The science behind better performance" | pausa tipográfica sobre preto |
| 0:04–0:05 | idem | "Wear it 24/7" | acordeão (4 itens) + média a cores à direita |
| 0:05 | idem | "Sleep quality quantified" | fila de pills + lista 01–05 + mockup de telemóvel |
| 0:05–0:06 | idem | "42.1 WHOOP AGE" | esfera de partículas + 5 cartões de dados a derivar |
| 0:07 | idem | "Understand hormonal changes" | acordeão + foto de praia + timeline de ciclo |
| 0:07–0:08 | idem | "Get daily blood pressure insights" | foto à esquerda, texto à direita |
| 0:09 | idem | "Take on-demand ECGs" | acordeão 01–03 + mockup com ECG verde |
| 0:10 | idem | "What to expect in the first 30 days" | título a aparecer de opacidade baixa |
| 0:10 | idem | DAY 1 / 14 / 21 / 30+ | pills + foto à esquerda + copy em cross-fade |
| 0:11 | idem | Rodapé | 6 colunas, wordmark, captura de email |
| 0:12–0:13 | idem | Nav em hover | mega-menu branco desce sobre o hero |
| 0:14–0:15 | `/membership` | "Memberships made for you" | hero em **vídeo a cores**, 3 pessoas a correr |
| 0:16–0:19 | idem | ONE / PEAK / LIFE | 3 cartões claros com visual de produto no topo |
| 0:20 | idem | "Compare the lineup" | título entra de ~15% para 100% de opacidade |
| 0:21–0:22 | idem | Tabela comparativa | 4 colunas, cabeçalho fixo |
| 0:22 | idem | "From knowing more to living better" | segunda pausa tipográfica |
| 0:26 | `/whoop-trials` | "Try WHOOP for 1 month free" | hero em **vídeo macro de produto**, muito escuro |
| 0:28 | idem | Carrossel de fotos de vida real | 4 cartões altos, botão "+", dots, seta |
| 0:31–0:34 | idem | Hero outra vez | loop do vídeo: a pulseira roda, o LED verde acende |
| 0:33–0:35 | `/difference` | "Why WHOOP" | hero em vídeo; **folha branca sobe por cima** |
| 0:36–0:38 | idem | "The most customizable wearable" | dentro da folha branca; sub-nav fixo muda de ativo |
| 0:38 | idem | "Trackers tell you what you did" | folha acaba, corte para preto, título aparece |
| 0:39–0:47 | várias | navegação de regresso | — |

## A.2 — A tabela secção-a-secção que pediste (ponto 4)

| # | Secção WHOOP | O que aparece | Função | Imagem/Vídeo/UI | Motion | Relação com CTA | Equivalente Black Forge |
|---|---|---|---|---|---|---|---|
| 1 | Barra promo | Faixa roxa, 1 linha + link sublinhado | Oferta temporária sem roubar o hero | Nenhum | Desce com o nav quando reaparece | Nenhuma | **Não temos. Não propor** — só teríamos promoções a fingir |
| 2 | Nav | Wordmark + 5 itens + pill cheia "JOIN NOW" | Navegar e converter | Nenhum | **Esconde ao descer, revela ao subir** | CTA sempre no nav | Temos nav; falta o auto-hide |
| 3 | Mega-menu | Painel claro com 3 fotos grandes + coluna de links | Mostrar a gama sem sair da página | Fotografia lifestyle, ~4:3 | Desce ~240ms sobre o hero | Leva aos produtos | **Não precisamos** — temos 1 produto |
| 4 | CTA flutuante | Pill centrada no fundo do viewport, sempre visível | Converter em qualquer ponto | Nenhum | **Inverte cor conforme a secção por trás** | *É* o CTA | **Não temos. É a maior falta isolada** |
| 5 | Hero A (`/how-it-works`) | Foto B&W em máscara circular, título **dentro** da imagem | Abrir com ar e afirmação | Fotografia full-bleed B&W | Scroll normal sob nav fixo | Nenhum botão no hero — o flutuante serve | Hero em split texto\|cartão |
| 6 | Hero B (`/membership`) | Vídeo a cores, 3 pessoas, título + 1 linha | Mostrar pessoas, não produto | **Vídeo** full-bleed, autoplay, mudo, loop | Pausa discreta canto inf. dir. | Idem | Não temos vídeo |
| 7 | Hero C (`/whoop-trials`) | Vídeo macro do produto, quase preto | Fazer desejar o objeto | **Vídeo** full-bleed | Rotação lenta, LED acende | CTA muda texto ("TRY … FREE") | Não temos produto físico |
| 8 | Pausa tipográfica | Título 72px sozinho + parágrafo deslocado à direita | Respirar; marcar capítulo | **Nenhum** | Título entra de opacidade baixa | Nenhuma | `ContrasteSection` — **já fazemos isto e está certo** |
| 9 | Acordeão + média fixa | Lista 3–5 itens à esq.; só o ativo tem corpo. Média à dir. troca | Ligar cada afirmação à sua prova | Foto / vídeo / mockup de app | Média troca em fade; média fica fixa | Nenhum próprio | `ComoFuncionaSection` — **4 cartões lado a lado, sem média** |
| 10 | Fila de pills | 6 pills contornadas; ativa preenchida | Sub-navegar um bloco longo | Nenhum | Ativa muda de fundo | Nenhuma | Não temos |
| 11 | Cartões de métrica | Esfera "42.1" + 5 cartões de dados à volta | Fazer os dados parecerem vivos | UI | **Parallax por camadas + contadores a mudar** | Nenhuma | **Não podemos copiar — não temos dados reais** |
| 12 | Foto-esq./texto-dir. | Foto grande ~1:1, texto ao lado | Alternar ritmo | Fotografia | Entrada suave | Nenhuma | Existe dentro dos tabs, mas pequeno |
| 13 | Pills temporais | DAY 1/14/21/30+ + foto fixa | Contar uma progressão | Fotografia | **Copy em cross-fade, foto constante** | Nenhuma | Não temos |
| 14 | Carrossel de vida real | 4 cartões altos de fotos domésticas + "+" | Mostrar quem usa isto | Fotografia | Slide horizontal, dots, 4.º cartão sangra | Nenhuma | Conteúdo existe em `/historias`, **como texto** |
| 15 | Folha clara | Painel branco com raio grande no topo, sobe sobre o hero | Mudar de capítulo com o corpo | Fotografia dentro | **Sobe por cima; leva sub-nav fixo** | CTA inverte para preto | `cartao-claro` num tab — muito mais pequeno |
| 16 | Preços | 3 cartões claros, visual de produto no topo, checklist, 2 botões | Decidir | UI de produto | Entrada suave | 2 botões por cartão | `PlanosCompletoSection` — sem visual |
| 17 | Tabela comparativa | 4 colunas, ícone + label por linha | Tirar a última dúvida | Ícones | Cabeçalho fixo ao rolar | Botão por coluna | Existe em `/como-funciona`, não na home |
| 18 | Rodapé | 6 colunas + wordmark grande + captura de email | Fechar e capturar | Nenhum | Nenhum | Input + Submit | Rodapé de 1 linha |

## A.3 — A linguagem visual por trás disto

### Fotografia

Não é "há imagens grandes". É um conjunto de regras que se repete sem falhar:

- **Nunca estúdio.** Sempre um sítio real: uma praia, um quarto, uma cozinha
  com a janela aberta, um trilho na floresta, um sofá.
- **As pessoas não estão a posar em forma.** Estão sentadas a pensar, a cortar
  uma banana, a segurar uma criança, a apertar um ténis, deitadas na cama. O
  aparelho está no enquadramento mas é incidental — nunca é o assunto.
- **A idade é deliberadamente larga.** Há tanta gente de 50–60 como de 25.
  Óculos, barba grisalha, uma criança pequena. Isto não é acidente: é a mesma
  decisão que nós tomámos a 2026-09-12 ao abrir o público para 25–50.
- **O crop é apertado e descentrado.** O sujeito ocupa um lado; o resto é
  espaço negativo onde o texto assenta. O texto quase nunca está por cima do
  sujeito — está ao lado dele, no vazio.
- **Proporções:** herói full-bleed (16:9 ou maior); blocos de conteúdo entre
  1:1 e 4:5; cartões de carrossel altos (~3:4).
- **Cantos arredondados ~16px** em tudo o que não é hero. O hero é sempre
  edge-to-edge sem raio.
- **Duas exceções cromáticas de propósito:** o hero de `/how-it-works` é a
  **preto e branco** (e é o único), e a foto de "most customizable" tem
  **desfocado de movimento pesado** — não é um erro, lê-se como movimento.

### Vídeo

- Usado exatamente onde uma fotografia não chega: **o hero** (energia, pessoas
  em movimento) e o **macro de produto** (material, o LED, a rotação).
- Sempre **mudo, em autoplay, em loop, full-bleed, com texto por cima**.
- Único controlo: uma pausa minúscula no canto inferior direito.
- **Nunca** um embed "vê o nosso vídeo". **Nunca** um botão de play ao centro.
  O vídeo não é conteúdo para consumir — é o fundo a respirar.
- Duração observável dos loops: ~6–10 s antes de repetir.

### Motion — a função de cada movimento

Nenhum movimento ali existe por ser bonito. Cada um faz um trabalho:

| Movimento | Onde | Que trabalho faz |
|---|---|---|
| Nav esconde ao descer / revela ao subir | todas | devolve o viewport inteiro à média; volta quando há intenção de navegar |
| Sub-nav fixo | `/difference` | diz-te onde estás dentro de uma secção longa |
| Título entra de opacidade baixa | todas | transforma o título num **acontecimento** — é o que dá batida à página |
| Média troca com o item ativo | acordeões | amarra a afirmação à prova; sem isto são duas colunas sem relação |
| Cross-fade da copy, foto constante | DAY 1/14/21/30 | a foto é a constante, a história é que muda |
| Parallax nos cartões de métrica | Healthspan | profundidade; faz dados achatados parecerem um sistema vivo |
| Contadores a mudar de valor | Healthspan | diz "isto está a correr", não "isto é uma captura" |
| Folha branca sobe sobre o hero | `/difference` | uma mudança de capítulo que se **sente** no corpo |
| Slide do carrossel | `/whoop-trials` | sinaliza "folheia", não "lê" |
| CTA flutuante inverte de cor | todas | mantém o CTA legível sem nunca lhe dar uma secção própria |

### O que **não** existe no WHOOP e existe no nosso

Três ausências que valem mais do que qualquer presença:

1. **Não há uma única grelha de cartões pequenos.** Zero. Nem uma.
2. **Não há régua a separar secções.** A separação faz-se com média a mudar,
   fundo a mudar, ou um vazio grande. Nunca com um traço.
3. **Não há um contentor com largura máxima repetido secção após secção.** O
   `max-width` aplica-se ao *texto*, nunca à *secção*.

---

# B. COMPARAÇÃO — WHOOP vs. Black Forge atual

Fonte: vídeo 1 (o site a correr) + código em
`src/features/landing/components/homepage/`.

## B.0 — O diagnóstico estrutural, numa frase

> A página da WHOOP é uma sequência de **momentos de média full-bleed com texto
> escrito por dentro deles**. A nossa é uma sequência de **contentores
> `max-w-6xl` com cartões lá dentro**.

Isto não é um problema de estilo. É o **contentor**. Todas as oito secções da
nossa homepage têm exatamente a mesma forma:

```
<section class="secao border-t border-linha px-5 sm:px-8 lg:px-12">
  <div class="mx-auto max-w-6xl">
    <p class="eyebrow">…</p>
    <h2 class="display display-secao">…</h2>
    <div class="grid …">  ← cartões .superficie
```

Oito vezes. Com a mesma régua `border-t border-linha` a desenhar oito caixas
iguais uma debaixo da outra. **A "coleção de cards" de que te queixas está aí,
não nos cartões.** Enquanto o invólucro for este, trocar o conteúdo dos cartões
não muda nada.

Três medidas concretas do mesmo problema:

- **Escala.** `display-secao` são 34px (`globals.css:160`, comentário na linha
  178). Os títulos de secção da WHOOP andam nos 72px, e os de hero nos 96px. O
  **título de secção deles é maior do que o nosso título de hero.** A nossa
  página tem praticamente uma escala; a deles tem quatro (96 / 72 / 40 / 16).
- **Densidade.** No vídeo 1, a homepage inteira passa em ~20 s de scroll e
  contém ~40 blocos de informação. A `/how-it-works` deles demora ~12 s e tem
  menos de 10 ideias. Damos ao utilizador quatro vezes mais coisas para
  processar no mesmo tempo.
- **Média.** Na WHOOP, ~70% dos pixels de qualquer viewport são fotografia ou
  vídeo. Na nossa home, fora a `SistemaSection`, são ~5% — e mesmo esses estão
  atrás de um gradiente que os tapa.

## B.1 — Secção a secção

### Nav
- **WHOOP** → barra opaca; esconde ao descer, revela ao subir; pill cheia
  sempre presente; mega-menu em hover.
- **BLACK FORGE** → barra fixa sempre visível; 5 links + Admin + 3 chips de
  locale + avatar; CTA só para quem não tem sessão.
- **DIFERENÇA** → o nav nunca sai do caminho, e come ~64px de viewport em todos
  os momentos, incluindo os que deviam ser full-bleed. Os três chips de idioma
  e o link `Admin` são peso de navegação interna num sítio de conversão.
- **ALTERAÇÃO** → auto-hide ao descer / revelar ao subir. Mover os chips de
  idioma para o rodapé (a WHOOP põe o seletor de locale no rodapé — observado
  em `f_011`). `Admin` fora do nav público.
- **ASSET** → nenhum. **MOTION** → translateY(-100%) ao descer, 0 ao subir,
  ~220ms. **IMPACTO** → devolve o viewport inteiro ao hero e a cada bloco de
  média; e tira dois elementos que não servem o visitante.

### Hero
- **WHOOP** → média full-bleed (foto ou vídeo), título **dentro** da imagem,
  alinhado à esquerda, 88–96px. Sem eyebrow. Sem subcopy longa. Sem botão. Sem
  cartão. Sem linha de estatísticas.
- **BLACK FORGE** → split: à esquerda eyebrow + h1 + parágrafo + 2 CTAs + 3
  colunas de destaques; à direita um cartão escuro com o plano de exemplo. A
  foto (#7) é fundo, e o gradiente em `HeroSection.tsx:56` está opaco a 40% e
  ainda a 70% aos 60% da largura — ou seja, **a foto só se vê no canto direito,
  atrás do cartão**.
- **DIFERENÇA** → a maior. O nosso hero é a forma canónica de landing SaaS:
  texto à esquerda, produto à direita. Tem sete elementos concorrentes. O deles
  tem um.
- **ALTERAÇÃO** → hero passa a full-bleed. Título sozinho dentro da média.
  O cartão do plano **sai do hero** e vai ser a média da secção seguinte, onde
  tem espaço para ser lido de verdade. Os 3 destaques e o parágrafo saem.
- **ASSET** → fotografia ou vídeo full-bleed (ver Asset A6 em F).
  **MOTION** → só a entrada do título. **IMPACTO** → é a diferença entre "mais
  um serviço" e "uma marca". E resolve de raiz a regra do CLAUDE.md: numa foto
  full-bleed com espaço negativo é mais fácil, não mais difícil, não definir o
  produto por uma modalidade.

### Como funciona
- **WHOOP** → acordeão de 3–5 itens à esquerda (só o ativo mostra corpo) +
  média fixa à direita que troca com o item ativo.
- **BLACK FORGE** → 4 cartões lado a lado (01–04), cada um com ícone + título +
  2 linhas; logo abaixo outros 4 cartões ("O que o plano cobre": Calistenia /
  Força / Resistência / Mobilidade); depois uma banda 21:9. **Oito cartões
  seguidos, sem média entre eles.**
- **DIFERENÇA** → quatro passos em paralelo lêem-se como uma lista de features.
  Quatro passos em sequência, cada um com a sua prova ao lado, lêem-se como um
  processo.
- **ALTERAÇÃO** → converter em acordeão + média fixa. **E a média é o plano
  real** — `gerarPlanoExemplo()` já produz output determinístico verdadeiro
  (`page.tsx` linha do `planoExemplo`). Cada passo do acordeão muda o que o
  painel do plano mostra: *Respondes* → uma pergunta do questionário;
  *Recebes* → a semana gerada; *Treinas* → o dia 1 aberto; *Ajustas* → a mesma
  semana com uma limitação ativa e menos exercícios.
- **ASSET** → nenhum novo. **MOTION** → troca de painel em cross-fade 180ms;
  painel `position: sticky`. **IMPACTO** → é o nosso momento mais forte e está
  a ser desperdiçado como um cartão de canto. A WHOOP mostra a app; nós não
  temos app — mas temos o plano, e o plano é real.

### O que o plano cobre (Calistenia / Força / Resistência / Mobilidade)
- **DIFERENÇA** → quatro cartões com uma palavra cada. Não informam nem
  convencem; enchem uma linha.
- **ALTERAÇÃO** → **remover da homepage.** O catálogo pertence a
  `/como-funciona`, onde já está descrito com contexto. Ver secção I.

### O sistema
- **WHOOP** → —
- **BLACK FORGE** → 4 painéis de alturas desiguais, cada um é uma fotografia
  com dado sobreposto. Desktop em grelha, mobile em carrossel.
- **DIFERENÇA** → **esta secção já está certa.** É a única da nossa home que
  fala a língua do benchmark. Só está pequena: `max-w-6xl`, alturas de 260–420px
  e a mesma régua `border-t` por cima.
- **ALTERAÇÃO** → tirar o `max-w-6xl` e a régua; levar a full-bleed; subir as
  alturas para 55–70vh; acrescentar a fila de pills (Contexto / Ação / Registo /
  Resultado) por cima, como a WHOOP faz em "Sleep quality quantified".
- **ASSET** → os já especificados #8–#11, sem mudança de ficha.
  **MOTION** → pills mudam de estado; sem parallax. **IMPACTO** → a secção
  passa de "boa" a "o centro da página".

### Planos (compacto) — posição 4
- **DIFERENÇA** → mostramos o preço duas vezes na mesma página: aqui, e outra
  vez no fim. A WHOOP mostra o preço **uma vez**, em `/membership`, e nunca o
  repete na mesma página.
- **ALTERAÇÃO** → **remover.** O preço fica só no bloco final. Isto é uma
  divergência explícita da arquitetura aprovada a 2026-09-14 — ver secção J.

### BFApp (revelação)
- **WHOOP** → —
- **BLACK FORGE** → `bloco-futuro` com selo, um mockup de telemóvel (#12,
  bloqueado) sobre um fundo (#13), e 3 chips à direita.
- **DIFERENÇA** → o bloco está honesto e a honestidade está certa. O problema é
  de escala: dentro de um `max-w-6xl`, com o telemóvel a 280px, a "revelação do
  produto" tem menos presença visual do que os cartões de "Como funciona".
- **ALTERAÇÃO** → full-bleed, fundo escuro, telemóvel maior e centrado, texto
  grande. O selo `.selo-futuro` fica **mais** visível, não menos. O #12
  continua bloqueado — não produzir.
- **ASSET** → #13 pode ser vídeo curto (já previsto). **IMPACTO** → é o único
  sítio onde dizemos o que vamos ser; merece a escala disso.

### Porquê o Black Forge
- **WHOOP** → folha branca com raio grande sobe sobre o vídeo, leva sub-nav
  fixo, dentro alternam foto-esquerda / texto-direita com títulos pretos
  enormes.
- **BLACK FORGE** → `Tabs` em desktop, acordeão em mobile; 3 separadores; o do
  meio usa `cartao-claro`.
- **DIFERENÇA** → temos a ideia certa (alternância claro/escuro) na forma
  errada. Tabs escondem 2/3 do conteúdo atrás de um clique que a maioria não
  dá. E o claro aparece como um cartão dentro de um contentor, não como uma
  mudança de capítulo.
- **ALTERAÇÃO** → os 3 separadores deixam de ser tabs e passam a ser **3 blocos
  em sequência dentro de uma folha clara full-bleed**, com sub-nav fixo em cima
  que acompanha o scroll.
- **ASSET** → #14/#15/#16, mas re-enquadrados para fundo claro (ver F).
  **MOTION** → folha sobe com `border-radius` no topo; sub-nav `sticky`; item
  ativo muda por `IntersectionObserver`. **IMPACTO** → o utilizador lê os três
  argumentos em vez de um.

### Afirmação de contraste
- **DIFERENÇA** → **nenhuma. Isto já está certo.** É exatamente o mesmo
  mecanismo que a WHOOP usa entre a folha clara e "Trackers tell you what you
  did". Corte para preto, só tipografia, zero imagem.
- **ALTERAÇÃO** → só aumentar o tamanho do título e acrescentar a entrada por
  opacidade. Nada mais.

### Planos (completo)
- **WHOOP** → 3 cartões claros, cada um com visual de produto no topo,
  checklist, botão primário preenchido + botão secundário contornado. Depois
  uma tabela comparativa.
- **BLACK FORGE** → 3 cartões claros com preço, um botão único por baixo dos
  três, e duas colunas escuras ("Incluído desde o primeiro dia" / "Próxima
  evolução do BFApp").
- **DIFERENÇA** → sem visual nenhum; e o botão fora dos cartões obriga a
  escolher antes de clicar, em vez de clicar no que já escolheu.
- **ALTERAÇÃO** → botão dentro de cada cartão. Manter as duas colunas de
  transparência — **isso é nosso e é melhor do que o que eles fazem**; é a
  honestidade sobre o que ainda não existe, e não há equivalente na WHOOP.
- **ASSET** → uma fotografia de contexto acima da grelha (#17, já
  especificada). **Não** um visual por cartão: a WHOOP tem três produtos
  diferentes, nós temos um — três visuais diferentes seriam inventados.

### Para quem é isto
- **WHOOP** → carrossel de 4 fotos de vida real (mãe com criança, alguém na
  cama, alguém a apertar um ténis), cada uma com título por cima.
- **BLACK FORGE** → **não existe na homepage.** Existe em `/historias` como
  seis cartões de texto ("O pai ocupado", "Quem já tentou dezenas de vezes",
  "O estudante", "Quem nunca gostou de ginásios", "Quem passa o dia sentado",
  "Quem nunca teve disciplina").
- **DIFERENÇA** → temos o melhor conteúdo do site inteiro escondido numa página
  interior e sem uma única cara.
- **ALTERAÇÃO** → trazer 4 dos 6 para a homepage como carrossel de fotografias.
  **Isto é o que torna "25–50, homens e mulheres, quem já tentou e desistiu"
  visível em vez de declarado** — e é a resposta mais forte à regra de que o
  hero não pode fechar metade do público.
- **ASSET** → 4 fotografias novas (Asset A7 em F). **IMPACTO** → alto. É o
  único sítio onde o visitante se pode reconhecer.

### CTA flutuante
- **DIFERENÇA** → **não temos.** É a falta isolada mais consequente. A WHOOP
  tem um CTA visível em 100% dos frames do vídeo 2, em todas as páginas, sem
  nunca gastar uma secção com isso. Nós temos CTA no hero, e depois nada até
  ao fim da página.
- **ALTERAÇÃO** → pill fixa, centrada no fundo do viewport, com inversão de cor
  conforme a secção por trás.
- **MOTION** → aparece depois do hero sair; inverte cor por
  `IntersectionObserver` nas secções claras. **IMPACTO** → o mais alto por
  esforço investido de toda esta lista.

### Rodapé
- **DIFERENÇA** → o nosso é uma linha: wordmark, 3 links legais, tagline,
  copyright. O deles tem 6 colunas, wordmark grande, frase de missão, captura
  de email e seletor de locale.
- **ALTERAÇÃO** → wordmark grande, a frase "Um sistema, não força de vontade"
  em escala, e o seletor de idioma aqui (vindo do nav). **Não** propor captura
  de email sem decidir o que se faz com ela.

---

# C. NOVA ARQUITETURA PROPOSTA

**Princípio único:** cada secção ocupa toda a largura e resolve **uma** ideia.
O `max-width` aplica-se ao texto, nunca à secção. Nenhuma régua horizontal
entre secções — a separação faz-se por média, por fundo, ou por vazio.

| # | Secção | Fundo | Média | Escala do título | Nota |
|---|---|---|---|---|---|
| 0 | Nav (auto-hide) + CTA flutuante | — | — | — | Novo comportamento |
| 1 | **Hero** | Média full-bleed | Foto **ou** vídeo | 88–96px | Título dentro da média, mais nada |
| 2 | **Pausa tipográfica** | Preto | Nenhuma | 64–72px | "O esforço nunca foi o problema." |
| 3 | **Do questionário ao plano** | Preto | **O plano real, fixo** | 56px | Acordeão 4 itens + painel fixo |
| 4 | **O sistema** | Preto, full-bleed | 4 fotos com dado | 56px | Já existe; ampliar |
| 5 | **Para quem é isto** | Preto | Carrossel de 4 fotos | 56px | **Novo**; conteúdo de `/historias` |
| 6 | **Porquê o Black Forge** | **Folha clara** | 3 fotos | 64px, preto | Folha sobe + sub-nav fixo |
| 7 | **Afirmação de contraste** | Preto | Nenhuma | 56px | Já existe; ampliar |
| 8 | **BFApp — a próxima evolução** | Preto, full-bleed | Ecrã (#12, bloqueado) + fundo (#13) | 56px | `.bloco-futuro` mantém-se |
| 9 | **Planos** | Claro, full-bleed | 1 foto de contexto | 64px | Preço **uma** vez só |
| 10 | **Perguntas** | Preto | Nenhuma | 48px | 6 perguntas, link para `/perguntas` |
| 11 | **Rodapé** | Preto | Wordmark grande | — | + seletor de idioma |

**O ritmo claro/escuro:** escuro do 1 ao 5 → **claro no 6** → escuro do 7 ao 8
→ **claro no 9** → escuro no 10–11. Duas subidas para a luz, ambas a fazer
trabalho: a primeira é o argumento, a segunda é a decisão de comprar. Isto
respeita a regra do CLAUDE.md de 2026-09-14 — o claro nunca conta a história do
produto.

**Contagem:** 11 secções contra as 8 atuais, mas **menos blocos de informação**
— de ~40 para ~18. A página fica mais longa e mais leve.

---

# D. MOTION PLAN

Base: `globals.css:414` já tem `prefers-reduced-motion: reduce` a zerar
durações de animação e transição. Tudo o que segue herda isso; onde o
comportamento com movimento reduzido não é "simplesmente instantâneo", está
escrito.

| # | Elemento | Trigger | O que se move | Distância / escala | Duração | Easing | Mobile | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 1 | Nav | `scrollY` delta > 8px | `translateY` da barra | 0 → −100% | 220ms | `cubic-bezier(.22,.61,.36,1)` | Igual | Sempre visível, sem transição |
| 2 | CTA flutuante — entrada | `#hero-sentinela` sai do ecrã | opacity + `translateY` | 16px → 0 | 260ms | ease-out | Igual, largura total menos 32px | Aparece sem transição |
| 3 | CTA flutuante — inversão | `IntersectionObserver` na secção clara | `background`, `color` | — | 180ms | ease | Igual | Instantâneo |
| 4 | Título de secção | 25% visível, **uma vez** | opacity + `translateY` | 24px → 0, 0.15 → 1 | 420ms | `cubic-bezier(.22,.61,.36,1)` | 16px | Opacidade 1, sem movimento |
| 5 | Acordeão (§3) — corpo | clique / foco | `grid-template-rows` | 0fr → 1fr | 280ms | ease | Idem; 1 aberto de cada vez | Instantâneo |
| 6 | Acordeão (§3) — painel do plano | item ativo muda | cross-fade | opacity 1→0→1 | 160ms + 160ms | ease-in-out | **Painel passa para baixo do item ativo, sem `sticky`** | Troca instantânea |
| 7 | Painel do plano | scroll dentro da secção | `position: sticky` | top: 96px | — | — | Desativado | Mantém-se (não é animação) |
| 8 | Pills (§4) | clique | fundo + cor do texto | — | 180ms | ease | Fila com scroll horizontal | Instantâneo |
| 9 | Carrossel (§5) | gesto / seta | `translateX` | 1 cartão | 320ms | `cubic-bezier(.22,.61,.36,1)` | Gesto nativo, scroll-snap | Salto sem transição |
| 10 | Folha clara (§6) — subida | secção entra a 90% do viewport | `translateY` + `border-radius` topo | 48px → 0; 40px → 40px fixo | 500ms | `cubic-bezier(.22,.61,.36,1)` | Reduzido para 24px | Já na posição final |
| 11 | Sub-nav da folha (§6) | scroll | `position: sticky` + sublinhado do ativo | — | 200ms para o sublinhado | ease | Fila com scroll horizontal | Sticky mantém-se |
| 12 | Hero — vídeo | `loadeddata` | autoplay, loop, mudo | — | — | — | **Poster estático; vídeo só em Wi-Fi/`prefers-reduced-data`** | **Poster estático, sem vídeo** |
| 13 | Blocos foto/texto (§6) | 20% visível | opacity + `translateY` | 20px → 0 | 380ms | ease-out | 12px | Instantâneo |

**O que fica explicitamente de fora**, e porquê:

- **Parallax por camadas** (o Healthspan deles). Não temos dados a que dar
  profundidade. Fazê-lo com números inventados violaria a regra de não inventar
  métricas.
- **Contadores a subir.** Mesma razão. Qualquer número que anime tem de ser
  output real do gerador ou não anima.
- **Qualquer coisa que se mexa em repouso.** O CLAUDE.md é explícito: "Nada
  anima em repouso." Todo o movimento acima é disparado por scroll, foco ou
  clique. A única exceção é o vídeo do hero, que é média, não interface.

---

# E. ASSET PLAN

| ID | Secção | Tipo | Estado | Notas |
|---|---|---|---|---|
| **A6** | §1 Hero | Vídeo (preferido) **ou** fotografia | **Novo — substitui a ficha do #7** | O #7 foi especificado para fundo com gradiente por cima. Full-bleed com título por dentro é outro enquadramento. Ficha completa em F.1 |
| #8–#11 | §4 O sistema | 4 fotografias | **Sem alteração** | Fichas em `2026-09-14-…-video.md` §5, Asset 2 |
| **A7** | §5 Para quem é isto | 4 fotografias | **Novo** | Ficha completa em F.2 |
| #14/#15/#16 | §6 Porquê | 3 fotografias | **Re-enquadrar** | Mesmo conteúdo, crop e luz para fundo claro. Ver F.3 |
| #12 | §8 BFApp — ecrã | Captura de interface | **BLOQUEADO** | Só quando o coach existir. **Não produzir.** |
| #13 | §8 BFApp — fundo | Fotografia ou vídeo curto | **Sem alteração** | Ficha em `2026-09-14-…-video.md` §5, Asset 3 |
| #17 | §9 Planos | 1 fotografia de contexto | **Sem alteração** | Ficha em `2026-09-14-…-video.md` §5, Asset 5 |
| — | §1–§11 | Placeholders | **Manter `ImagemEmFalta`** | Já reserva `aspect-ratio`, já descreve o que falta, já é inconfundível com conteúdo |
| — | §9 Planos | Visual por cartão | **NÃO PRODUZIR** | A WHOOP tem 3 produtos; nós temos 1. Três visuais diferentes seriam inventados |

**Imagem #1** (banda 21:9 em "O que o plano cobre") — sai da homepage com a
secção. Continua a fazer sentido em `/como-funciona`.

**Totais:** 1 asset de hero novo (vídeo ou foto), 4 fotografias novas, 3
re-enquadramentos, 1 bloqueado, tudo o resto inalterado.

---

# F. BRIEFINGS DETALHADOS

## F.1 — Asset A6 · Hero

1. **Localização** — §1, topo da página, primeiro elemento abaixo do nav.
2. **Secção** — Hero.
3. **Função narrativa** — abrir com uma pessoa, não com um produto. Mostrar
   alguém a meio de um esforço comum, de forma que quem já tentou e desistiu se
   possa imaginar ali.
4. **Objetivo** — que o visitante não consiga nomear a modalidade, e consiga
   nomear o estado: ordinário, real, a meio.
5. **Tipo de asset** — full-bleed, 100vw × ~86vh em desktop; 100vw × ~72vh em
   mobile (recorte vertical dedicado).
6. **Fotografia ou vídeo** — **vídeo é a primeira escolha**; fotografia é
   aceitável e não bloqueia a implementação. Se vídeo: 8–10 s, loop
   imperceptível, mudo, sem cortes, câmara quase parada.
7. **Pessoa/pessoas** — uma só. Se vídeo, pode haver uma segunda desfocada ao
   fundo.
8. **Idade aproximada** — 35–45. **Não** 25. A idade tem de ser legível no
   rosto ou nas mãos.
9. **Género** — indiferente, e é essa a questão: o enquadramento tem de
   funcionar com os dois. **Produzir duas versões, uma com mulher e uma com
   homem**, e decidir depois vendo-as na página. Nunca ficam as duas.
10. **Aparência** — normal. Não magro de revista, não musculado. Um corpo que
    não é um argumento.
11. **Roupa** — roupa de todos os dias que serve para mexer: t-shirt lisa,
    calças de treino ou jeans, ténis. **Sem marcas legíveis. Sem roupa técnica
    de desporto. Sem preto integral.** Cores neutras dessaturadas.
12. **Atividade** — a pausa antes ou depois, não o pico. A endireitar-se. A
    respirar com as mãos na cintura. A olhar para o chão entre séries.
13. **Pose** — não posada. O sujeito não olha para a câmara.
14. **Movimento** (se vídeo) — respiração, o peito a subir, uma mão a passar
    pela testa. Movimento mínimo. Nada de repetições completas.
15. **Expressão** — concentrada e cansada. **Não** sofrimento, **não**
    triunfo, **não** sorriso.
16. **Cenário** — uma sala de casa com a janela aberta, um parque de manhã, uma
    garagem arrumada. Reconhecível como Portugal ou sul da Europa.
17. **Ambiente** — luz natural, manhã ou fim de tarde. Nunca luz de ginásio,
    nunca néon, nunca fumo.
18. **Enquadramento** — plano médio ou americano. Corpo inteiro só se o cenário
    valer a pena.
19. **Posição do sujeito** — **no terço direito.** Obrigatório.
20. **Espaço negativo** — **os 45% da esquerda têm de ser superfície lisa e
    escura** (parede, sombra, chão). É onde o título de 96px assenta. Se este
    ponto falhar, o asset não serve, por melhor que seja.
21. **Iluminação** — uma fonte principal lateral. Sombras suaves e presentes.
    Sem preenchimento frontal.
22. **Profundidade** — fundo desfocado, f/2.8–f/4.
23. **Intensidade** — média-baixa. Não é uma foto de esforço máximo.
24. **Proporção** — 16:9 desktop, 4:5 mobile. **Duas produções, não um crop.**
25. **Dimensões** — 2560×1440 (desktop), 1200×1500 (mobile). Vídeo: H.264 +
    WebM, ≤2,5 MB, poster JPEG obrigatório.
26. **Obrigatório** — espaço negativo escuro à esquerda; rosto parcialmente
    visível; luz natural.
27. **Evitar** — torso nu, barra e discos, saco de boxe, argolas, corda,
    qualquer objeto que nomeie calistenia/militar/boxe; texto no
    enquadramento; espelhos de ginásio; qualquer ginásio comercial.
28. **Relação com o texto** — o título de 88–96px ocupa os 45% da esquerda,
    alinhado à esquerda, a `#F4F2EC`. Ler o contraste sobre o pixel mais claro
    dessa zona antes de aprovar. Se reprovar AA, é a foto que muda.
29. **Comportamento no scroll** — nenhum. Sobe com a página. **Sem parallax,
    sem zoom.** O hero não se mexe; o que muda é o nav a sair de cima dele.

## F.2 — Asset A7 · "Para quem é isto" (4 fotografias)

Aplicam-se a todas: **fotografia documental de vida real, nunca de treino.**
É esse o ponto. A WHOOP mostra uma mãe a segurar uma criança e alguém a apertar
um ténis, não gente a treinar — porque o carrossel responde a "quem é isto",
não a "o que é que isto faz".

**Comuns a A7.1–A7.4:**

- **Tipo** — fotografia, cartão vertical num carrossel.
- **Proporção / dimensões** — 3:4 · 1080×1440.
- **Enquadramento** — plano médio. Sujeito descentrado, um terço de espaço
  vazio na parte inferior (o título vive por cima do cartão, não dentro).
- **Iluminação** — natural, disponível, honesta. Fim de dia ou manhã cedo.
- **Intensidade** — baixa. Nenhuma destas fotos tem esforço físico.
- **Cenário** — casa, rua, transporte, escritório. Reconhecível como Portugal.
- **Evitar em todas** — ginásio, equipamento de treino, roupa desportiva de
  marca, sorriso de stock, olhar para a câmara, qualquer encenação de
  "antes/depois".
- **Relação com o texto** — título curto acima do cartão (ex.: "O pai
  ocupado"). A citação de `/historias` **não** entra no cartão; entra ao
  expandir. Copy já existe e está aprovada — **não reescrever**.
- **Comportamento no scroll** — nenhum próprio. Slide horizontal do carrossel
  (§D.9). O 4.º cartão sangra parcialmente pela direita, a indicar que há mais.

| | A7.1 · O pai ocupado | A7.2 · Quem já tentou muitas vezes | A7.3 · Quem passa o dia sentado | A7.4 · Quem nunca gostou de ginásios |
|---|---|---|---|---|
| **Função** | O tempo é que falta, não a vontade | O problema nunca foi a pessoa | O corpo paga o dia de trabalho | O sítio é que estava errado |
| **Pessoa** | 1 adulto + 1 criança pequena | 1 adulto sozinho | 1 adulto sozinho | 1 adulto sozinho |
| **Idade** | 35–42 | 30–38 | 40–50 | 28–35 |
| **Género** | Indiferente — **o conjunto dos 4 tem de ficar 2/2** | idem | idem | idem |
| **Roupa** | Roupa de casa, fim de dia | Roupa de dia, sem nada de especial | Camisa ou malha de escritório | Casaco, roupa de sair |
| **Atividade** | A vestir a criança, ou a arrumar a cozinha com ela ao lado | Sentada na beira da cama, ténis calçados, a olhar para o telemóvel | A endireitar-se na secretária, mão nas costas | A passar à porta de um ginásio, a seguir em frente |
| **Expressão** | Ocupada, não irritada | Duvidosa, não derrotada | Desconfortável, não em dor | Indiferente, não desdenhosa |
| **Cenário** | Cozinha ou sala ao fim do dia | Quarto, luz fraca | Escritório ou mesa de casa | Rua, passeio, montra iluminada ao lado |
| **Profundidade** | Rasa, f/2 | Média, f/2.8 | Média, f/2.8 | Rasa, f/2 — o ginásio ao fundo tem de ficar **irreconhecível** |
| **Obrigatório** | A criança nunca é o assunto | Os ténis visíveis e calçados | Ecrã visível mas ilegível | O ginásio nunca é identificável |
| **Evitar** | Foto de família posada | Chorar, cabeça nas mãos | Encenação de dor | Logótipo de qualquer ginásio real |

## F.3 — Re-enquadramento de #14 / #15 / #16 para a folha clara

Não são assets novos: é a mesma intenção, produzida para viver sobre branco.
Só muda o que segue. Tudo o resto mantém-se como na ficha do Asset 4
(`2026-09-14-…-video.md` §5).

1. **Localização** — §6, dentro da folha clara, alternando esquerda/direita.
2. **Proporção / dimensões** — 1:1 · 1400×1400 (era 4:5).
3. **Iluminação** — **clara e alta.** Estas três são as únicas fotografias do
   site com médias altas. Sobre `#F4F2EC`, uma foto escura abre um buraco.
4. **Cantos** — arredondados a 16px. É o único sítio do site com esse raio; é
   assim que se percebe que se está dentro da folha.
5. **Espaço negativo** — desloca-se para **dentro** da foto (o texto está ao
   lado, não por cima). O sujeito pode ocupar o centro.
6. **Relação com o texto** — título preto (`--color-fundo`) a 64px ao lado.
   Confirmar contraste do texto secundário com `--texto-secundario-claro`.
7. **A7.2 pode partilhar sessão com #15** ("Adapta-se a ti") — mesma pessoa,
   mesmo dia, enquadramentos diferentes. Poupa uma produção e ganha coerência.

---

# G. O QUE FICA

Sem alterações de fundo. Não mexer.

1. **`ContrasteSection`** — a afirmação tipográfica sobre preto. É o mecanismo
   certo, no sítio certo, pela razão certa. Só cresce de escala.
2. **`SistemaSection`** — os 4 painéis de foto com dado sobreposto. A única
   secção que já fala a língua do benchmark. Cresce, não muda.
3. **As duas colunas de transparência** em `PlanosCompletoSection` ("Incluído
   desde o primeiro dia" / "Próxima evolução do BFApp"). **Isto é melhor do que
   o que a WHOOP faz** — eles não dizem em lado nenhum o que ainda não existe.
4. **`ImagemEmFalta`** — reserva `aspect-ratio`, descreve o que falta em texto
   visível, é inconfundível com conteúdo. Continua a ser a forma certa de
   reservar espaço.
5. **`.bloco-futuro` e `.selo-futuro`** em torno do BFApp. A honestidade sobre
   os ecrãs 6–9 não negoceia.
6. **O gerador de plano real** (`gerarPlanoExemplo()`). Determinístico, sem
   rede, output verdadeiro. **É o nosso maior ativo visual** e vai passar a
   ser o centro da §3.
7. **Toda a copy aprovada.** Nada nesta proposta pede texto novo. O que muda é
   onde vive e a que tamanho.
8. **A paleta de 15 tokens** e `scripts/contraste.mjs`.

---

# H. O QUE MUDA

| # | O quê | De | Para | Esforço |
|---|---|---|---|---|
| 1 | Invólucro de secção | `max-w-6xl` + `border-t border-linha` em todas | Full-bleed; `max-w` só no texto; zero réguas | Médio, transversal |
| 2 | Escala tipográfica | 1 escala (34px de secção) | 4 escalas (96/64/40/16) | Baixo — tokens em `globals.css` |
| 3 | Hero | Split texto \| cartão | Média full-bleed, título por dentro | **Alto** |
| 4 | Nav | Sempre visível | Auto-hide ao descer / revela ao subir | Baixo |
| 5 | Chips de idioma + `Admin` | No nav | Idioma no rodapé; `Admin` fora do nav público | Baixo |
| 6 | Como funciona | 4 cartões paralelos | Acordeão + painel fixo com o plano real | **Alto** |
| 7 | O sistema | `max-w-6xl`, 260–420px | Full-bleed, 55–70vh, + fila de pills | Médio |
| 8 | Porquê o Black Forge | Tabs (2/3 escondido) | Folha clara full-bleed + sub-nav fixo | **Alto** |
| 9 | BFApp | Bloco dentro de contentor | Full-bleed, telemóvel maior | Médio |
| 10 | Planos completo | Botão único fora dos cartões | Botão dentro de cada cartão | Baixo |
| 11 | Rodapé | 1 linha | Wordmark grande + missão + idioma | Baixo |
| 12 | Entrada de títulos | `.entrada` uma vez por secção | Fade de opacidade por título, no viewport | Baixo |

---

# I. O QUE É SUBSTITUÍDO

| # | Sai | Porquê | Vai para onde |
|---|---|---|---|
| 1 | **"O que o plano cobre"** (4 cartões: Calistenia/Força/Resistência/Mobilidade) | Quatro cartões com uma palavra cada. Não informam nem convencem. E nomear modalidades na home aproxima-se do que o CLAUDE.md quer manter no catálogo | `/como-funciona`, onde já estão com contexto |
| 2 | **`PlanosTeaserSection`** (preço na posição 4) | Repete o preço na mesma página. A WHOOP mostra-o uma vez | Nada. O preço fica só na §9 |
| 3 | **Imagem #1** (banda 21:9) | Saía com a secção 1 | `/como-funciona` |
| 4 | **Tabs em `PorqueBlackForgeSection`** | Escondem 2/3 do argumento atrás de um clique | Substituídos por 3 blocos em sequência + sub-nav |
| 5 | **Os 3 destaques do hero** ("Feito a partir de ti" / "Onde treinares" / "Sem o que te magoa") | Não cabem num hero de uma ideia | Absorvidos pelo acordeão da §3 |
| 6 | **O gradiente do hero** (`HeroSection.tsx:56`) | Opaco a 40% e ainda a 70% aos 60% da largura — tapa a foto que estamos a pagar | Substituído por um scrim leve, só o necessário para o contraste do título |
| 7 | **Ficha do Asset #7** | Foi escrita para fundo sob gradiente. Full-bleed é outro enquadramento | Substituída pela ficha A6 (F.1) |

---

# J. O QUE É NOVO

| # | Novo | Onde | Custo |
|---|---|---|---|
| 1 | **CTA flutuante** com inversão de cor | Global | Baixo. **Maior impacto por esforço de toda a lista** |
| 2 | **Secção "Para quem é isto"** | §5 | Médio (código) + 4 fotografias |
| 3 | **Folha clara que sobe** com sub-nav fixo | §6 | Alto |
| 4 | **Acordeão com média fixa** | §3 | Alto |
| 5 | **Fila de pills** como sub-navegação de bloco | §4 | Baixo |
| 6 | **Nav com auto-hide** | Global | Baixo |
| 7 | **Hero em vídeo** (com poster e degradação) | §1 | Médio (código) + produção |
| 8 | **Entrada de título por opacidade** | Global | Baixo |
| 9 | **Secção de perguntas na home** | §10 | Baixo — conteúdo já existe |

## J.1 — Onde isto diverge do que já foi aprovado

A arquitetura aprovada a 2026-09-14 e registada no CLAUDE.md é:

> Nav → Hero → Como funciona → O sistema → Planos (compacto) → BFApp → Porquê o
> Black Forge → Planos (completo) → Histórias → FAQ → Rodapé

Divergências que esta proposta introduz, cada uma com a sua razão:

1. **"Planos (compacto)" desaparece.** Preço uma vez só. Razão: repetição na
   mesma página; e a única razão original para o ter cedo era "mostrar o preço
   antes do compromisso" — o CTA flutuante resolve isso melhor e sem gastar uma
   secção.
2. **Nasce "Para quem é isto" entre "O sistema" e "Porquê".** É o que a
   arquitetura aprovada chamava "Histórias", mas em fotografia em vez de texto,
   e movido para cima.
3. **"Afirmação de contraste" passa para antes do BFApp**, não depois de
   "Porquê". Razão: o corte para preto tem de vir logo a seguir à folha clara
   — é isso que lhe dá a força. Sai da folha, bate no preto, e só depois o
   BFApp.
4. **O hero deixa de ter o cartão do plano.** É a divergência mais consequente
   e a que precisa da tua decisão primeiro.

**Também já divergente antes desta análise:** a home implementada tem 8
secções e **não** tem "Histórias" nem "FAQ", que constavam da sequência
aprovada. Registo aqui porque o CLAUDE.md descreve a sequência completa como
aprovada e a implementação não a cumpre.

---

## Ordem de execução recomendada

Se aprovares, a sequência que eu seguiria — cada passo entrega valor sozinho,
nenhum depende de assets que ainda não existem:

| Fase | O quê | Depende de assets? |
|---|---|---|
| **1** | CTA flutuante + nav com auto-hide + escala tipográfica + remover réguas e `max-w` das secções | **Não** |
| **2** | §3 acordeão + painel do plano real; §4 full-bleed + pills | **Não** |
| **3** | §6 folha clara + sub-nav; §7 e §8 à escala nova | Não (placeholders) |
| **4** | §9 planos; §10 perguntas; §11 rodapé | Não |
| **5** | §1 hero full-bleed | **Sim — A6** |
| **6** | §5 "Para quem é isto" | **Sim — A7** |

As fases 1 a 4 mudam a página inteira sem uma única fotografia nova. A "coleção
de cards" resolve-se na fase 1; as fotografias fazem a página ser bonita, mas
não são o que a está a estragar.

---

## Próximo passo

Nada disto é para implementar ainda, conforme pediste. Preciso de decisão em
quatro pontos, por ordem de consequência:

1. **O hero perde o cartão do plano e passa a média full-bleed?** (§C.1, H.3,
   J.1.4) — é a decisão que condiciona todas as outras.
2. **O preço passa a aparecer uma vez só?** (I.2, J.1.1)
3. **Os tabs de "Porquê" passam a três blocos em sequência dentro de uma folha
   clara?** (H.8)
4. **Vídeo ou fotografia no hero?** (F.1.6) — decide se a fase 5 espera por uma
   produção de vídeo ou por uma sessão fotográfica.

Depois disso: canvas → implementação → browser → assets → integração final.

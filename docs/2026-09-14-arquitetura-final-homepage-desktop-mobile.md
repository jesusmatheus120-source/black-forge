# Arquitetura final da homepage — Black Forge como interpretação do WHOOP WEBSITE (desktop + mobile)

**Data:** 2026-09-14
**Modo:** proposta de arquitetura final, a partir da análise direta do vídeo (`docs/2026-09-14-whoop-website-analise-direta-video.md`) + as 8 decisões que aprovaste. **Ainda sem canvas nesta secção** — o canvas é reconstruído a seguir a este documento, na mesma sessão. **Zero código, zero implementação.**
**Base:** as 3 sessões anteriores desta linha de trabalho + o vídeo do WHOOP WEBSITE mobile que enviaste.

**Limite honesto que preciso de marcar já**: o vídeo que enviaste é **mobile**. Tudo o que está marcado **[FACT]** neste documento sobre o comportamento da WHOOP vem desse vídeo. Para **desktop**, não tenho gravação nem screenshot — o que proponho para desktop está marcado **[RECOMENDAÇÃO]**, baseado em padrões de product-marketing premium já corroborados nas fontes anteriores (norrly.io, gomarble.ai) e no que o mobile já revela sobre a intenção da marca, não em observação direta do desktop da WHOOP. Se quiseres o mesmo nível de certeza para desktop que já temos para mobile, o caminho é o mesmo que resultou desta vez: um vídeo ou screenshots do desktop real.

---

## 1. As 8 decisões, como ficaram fechadas

| # | Decisão | Estado | Nota |
|---|---|---|---|
| 1 | Cartão claro elevado como 2ª linguagem visual | **Aprovado** | Fundo continua escuro por defeito; claro só em superfícies transacionais/elevadas |
| 2 | CTA persistente | **Aprovado, com adaptação por viewport** | Ver secção 3 — soluções diferentes para desktop e mobile, pensadas desde a arquitetura |
| 3 | 3 divergências sem ação (parceria, prova social de atletas, bracelete) | **Aprovado** | Sem construção |
| 4 | Cortar "O método" como secção própria | **Aprovado** | Absorvido em "Como funciona" |
| 5 | "Porquê o Black Forge" | **Aprovado, com estrutura obrigatória** | claim + prova visual + diferenciação + benefício — nunca "4 vantagens" genéricas |
| 6 | Pricing 2×(compacto + completo) | **Aprovado** | Primeiro contacto rápido, segundo é a decisão de compra |
| 7 | Tabela de transparência | **Aprovado com alteração de tom** | "Agora → Próxima evolução", nunca ❌/✅ |
| 8 | 5 conjuntos de assets | **Aprovado, todos** | Specs completas já feitas no documento anterior; extensão desktop/mobile nesta secção 6 |

---

## 2. A pergunta que orienta tudo

> "Como contaríamos esta mesma história se o Black Forge tivesse sido construído com a mesma lógica de product marketing do WHOOP WEBSITE?"

```
WHOOP WEBSITE  → molde de experiência (arquitetura, ritmo, hierarquia, composição, storytelling, densidade, imagem, CTA, pricing, sensação premium)
BLACK FORGE    → interpretação dessa experiência, identidade e conteúdo 100% próprios
BFApp          → o produto/sistema que a experiência apresenta
DESKTOP+MOBILE → duas experiências completas, nenhuma é a outra "encolhida"
```

Nada do que se segue copia texto, imagem, identidade ou elementos proprietários da WHOOP — o que se adapta é a **lógica de construção**, secção a secção, com a razão de cada escolha explícita.

---

## 3. CTA persistente — solução por viewport

**[FACT]** No mobile, o CTA "Aderir ao WHOOP" está fisicamente sobreposto ao ecrã, fixo, do primeiro ao último frame do scroll — nunca desaparece, independentemente da secção por baixo.

**[RECOMENDAÇÃO — desktop, sem observação direta]** Em desktop, a solução equivalente mais comum em product-marketing premium (e a única que não rouba espaço vertical precioso, que em desktop é menos escasso do que em mobile) é o **CTA integrado no header fixo**: o nav fica sticky ao fazer scroll, e o botão "Começar questionário" que já existe no nav ganha destaque visual (preenchido a brasa, não só contorno) a partir do momento em que o hero sai do ecrã — ou seja, o header já existe, só muda de peso visual, não aparece um elemento novo.

**Proposta concreta**:

| Viewport | Solução | Porquê esta e não outra |
|---|---|---|
| **Desktop** | Nav sticky; o CTA do nav (hoje `btn-secundario`, contorno) passa a `btn-primario` (brasa, preenchido) assim que o hero deixa de estar visível. Nada de barra flutuante nova — usa o que já existe, só muda de peso | Em ecrãs largos, uma barra extra ao fundo é mais fácil de ignorar e ocupa espaço que o desktop não precisa de ceder; reforçar o que já está no nav é mais discreto e mais premium |
| **Mobile** | Barra fixa ao fundo do ecrã, altura ~56-60px, com o CTA principal ("Começar questionário") — **[DECISÃO TUA já dada]**: aprovada, "desde que não tape conteúdo nem prejudique a navegação" | É exactamente o padrão observado no vídeo — em ecrã pequeno, esconder o CTA atrás de um menu ou de um scroll para o fundo é fricção real |

**[DECISÃO TUA]**: aprovas este mecanismo específico (nav sticky que muda de peso em desktop; barra fixa ao fundo em mobile), ou preferes que eu also proponha uma alternativa de barra flutuante em desktop (mais parecida ao mobile, menos comum em sites de marketing premium)?

---

## 4. Arquitetura final — sequência

```
NAV (sticky, CTA muda de peso ao sair do hero — desktop) / NAV + barra fixa de CTA (mobile)
  ↓
HERO — foto de fundo (asset 1) + promessa + 1 CTA
  ↓
COMO FUNCIONA — comprimido, absorve "O método", tom afirmação→prova
  ↓
O SISTEMA — grelha de 4 painéis, cada um com foto+dado sobreposto (asset 2)
  ↓
PLANOS (compacto) — cartão claro elevado, preço único, aparece cedo
  ↓
BFAPP — revelação do produto + foto de contexto (asset 3)
  ↓
PORQUÊ O BLACK FORGE (nova) — claim + prova visual + diferenciação + benefício, 3 tabs (asset 4)
  ↓
PLANOS (completo) — foto de contexto (asset 5) + cartões completos + "Agora → Próxima evolução"
  ↓
HISTÓRIAS / FAQ
  ↓
Rodapé — Black Forge
```

---

## 5. Secção a secção — O QUE TEMOS / PROBLEMA / PROPOSTA / REFERÊNCIA WHOOP / RAZÃO / IMPACTO

### NAV + CTA

- **O QUE TEMOS**: nav estático, CTA secundário (contorno) sempre igual.
- **PROBLEMA**: nenhum — só falta o comportamento persistente.
- **PROPOSTA**: nav sticky (desktop) com CTA que ganha peso ao sair do hero; barra fixa ao fundo (mobile).
- **REFERÊNCIA WHOOP**: **[FACT]** CTA sempre visível durante todo o scroll mobile.
- **RAZÃO**: nunca obrigar o visitante a "voltar atrás" para agir.
- **IMPACTO**: mudança de comportamento, não de conteúdo — baixo custo de implementação, alto valor de conversão.

### HERO

- **O QUE TEMOS**: fundo de cor sólida, headline+subhead+CTA já correto.
- **PROBLEMA**: sem imagem, o hero não tem "prova de produto" nenhuma antes de explicar.
- **PROPOSTA**: adicionar foto de fundo (asset 1), overlay escuro para legibilidade do texto, mantendo a copy exactamente como está.
- **REFERÊNCIA WHOOP**: **[FACT]** hero com foto de produto a preencher o fundo, texto por cima.
- **RAZÃO**: o Black Forge não tem hardware para fotografar — a foto equivalente é a pessoa a treinar, não um objeto.
- **IMPACTO**: maior investimento de produção (precisa da foto real), zero mudança na copy já aprovada.
- **Desktop**: imagem full-bleed atrás de todo o hero, texto na coluna esquerda (como já está), ~55-60% da largura do ecrã como zona de leitura, resto é imagem.
- **Mobile**: imagem no topo (crop vertical dedicado, não o mesmo corte do desktop esticado), texto por baixo em fundo sólido — evita o problema clássico de texto ilegível sobre imagem em ecrã estreito.

### COMO FUNCIONA (absorve "O método")

- **O QUE TEMOS**: 2 secções separadas (Como funciona + Método), 4 passos + 4 pilares.
- **PROBLEMA**: 2 blocos explicativos seguidos quebram o ritmo — a WHOOP nunca faz isto.
- **PROPOSTA**: fundir em 1 secção só, 4 blocos curtos (afirmação+prova pequena), cortar duplicação entre "passos" e "pilares".
- **REFERÊNCIA WHOOP**: **[FACT]** nunca duas secções explicativas seguidas; blocos curtos, não parágrafos.
- **RAZÃO**: o público do Black Forge precisa de explicação (divergência já justificada), mas não de duas doses dela.
- **IMPACTO**: revisão de copy existente, sem conteúdo novo a criar.
- **Desktop**: 4 colunas lado a lado.
- **Mobile**: 4 blocos empilhados, cada um mais curto que a versão desktop (menos palavras por bloco, não só reflow).

### O SISTEMA

- **O QUE TEMOS**: grelha de 4 painéis já corrigida (pesos visuais variados), mas só com UI (chat, checklist, gráfico) — sem fotografia nenhuma.
- **PROBLEMA**: falta a técnica mais forte observada — dados sobrepostos em fotografia real.
- **PROPOSTA**: cada painel ganha uma foto de fundo (asset 2) com o dado/UI sobreposto por cima, não só cartão de interface isolado.
- **REFERÊNCIA WHOOP**: **[FACT]** carrossel de casos de uso — foto de ação real + dado sobreposto diretamente em cima (pose-tracking, anel de score).
- **RAZÃO**: é a peça de imagem estrutural mais importante de toda a análise — sem ela, a secção fica "UI a explicar-se", com ela fica "prova em ação".
- **IMPACTO**: alto — precisa das 4 fotos do asset 2, mas é a secção que mais ganha em credibilidade.
- **Desktop**: grelha horizontal (já desenhada), cada painel com a foto a preencher o fundo do cartão.
- **Mobile**: **[RECOMENDAÇÃO]** a grelha horizontal de 4 painéis com pesos variados não cabe de forma legível em ecrã estreito — proposta: em mobile, os 4 painéis tornam-se um carrossel horizontal com swipe (o mesmo padrão observado no vídeo para os casos de uso da WHOOP), 1 painel visível de cada vez, paginação por pontos.

### PLANOS — compacto

- **O QUE TEMOS**: não existe ainda nesta posição (só existe a versão completa, mais abaixo).
- **PROBLEMA**: preço só aparece ao fundo da página, depois de tudo o resto.
- **PROPOSTA**: versão condensada aqui — cartão claro elevado, preço mensal em destaque, 1 CTA.
- **REFERÊNCIA WHOOP**: **[FACT]** cartão de pricing compacto a meio da página, antes da prova social e do resto.
- **RAZÃO**: reduzir a objeção de preço cedo, sem esconder até ao fim.
- **IMPACTO**: duplicação controlada de `PlanosBFApp.dc.html` — versão condensada aqui, versão completa mais abaixo.
- **Desktop**: cartão único centrado, largura limitada (não full-width).
- **Mobile**: mesmo cartão, full-width com margem lateral padrão.

### BFAPP — revelação do produto

- **O QUE TEMOS**: ecrã Coach central + chamadas anotadas (já corrigido), fundo sólido.
- **PROBLEMA**: falta ancorar a interface a um momento de uso real.
- **PROPOSTA**: foto de contexto (asset 3) desfocada atrás/ao lado do telemóvel mockup.
- **REFERÊNCIA WHOOP**: **[FACT]** macro do dispositivo em uso real (secção "Feito para ser usado 24/7").
- **RAZÃO**: sem hardware, a "prova de uso real" tem de vir da pessoa, não do objeto.
- **IMPACTO**: médio — 1 foto nova, composição já existente mantém-se.
- **Desktop**: foto ocupa a coluna direita (como já está), telemóvel sobreposto por cima, à frente.
- **Mobile**: **[RECOMENDAÇÃO]** telemóvel + chamadas empilham verticalmente (texto → foto de contexto com telemóvel sobreposto → chamadas por baixo, não ao lado, porque não há largura para as chamadas ficarem lateralmente).

### PORQUÊ O BLACK FORGE (nova)

- **O QUE TEMOS**: não existe.
- **PROBLEMA**: nenhuma secção argumenta "porquê nós e não uma lista genérica" — a WHOOP nunca se explica sem se comparar, o Black Forge nunca se compara.
- **PROPOSTA**: secção nova, 3 tabs, cada uma: **claim curto → prova visual (foto, asset 4) → frase de diferenciação → benefício**. Nunca "vantagem 1/2/3/4" em grelha neutra.
- **REFERÊNCIA WHOOP**: **[FACT]** "Porquê o WHOOP?" — tabs (Minimalista/Abrangente/Personalizável/Sempre ligado/Orientado a objetivos), cada um com foto de vida real fora do contexto de treino, fecha com frase de contraste direto e tipográfica.
- **RAZÃO**: fecha a última objeção antes do pricing final — "porque é que isto e não uma app qualquer de exercícios".
- **IMPACTO**: secção nova de raiz — copy, estrutura e 3 fotos (asset 4).
- **Desktop**: tabs horizontais, conteúdo muda ao clicar, foto grande ao lado do texto.
- **Mobile**: tabs viram accordion ou swipe (não cabem lado a lado com o texto) — **[DECISÃO TUA]**: preferes accordion (tudo visível, expande) ou swipe (1 de cada vez, como o desktop)?

### PLANOS — completo (com transparência reformulada)

- **O QUE TEMOS**: cartões de período (mensal/trimestral/anual) + 1 nota "BFApp — em construção" solta.
- **PROBLEMA**: a nota atual lê-se como aviso de limitação, não como visão de produto — e falta a foto de contexto antes do preço.
- **PROPOSTA**: foto de contexto (asset 5) acima da grelha; a nota transforma-se numa secção curta **"Agora → Próxima evolução"** — duas colunas ou dois blocos, nunca ❌/✅: coluna 1 lista o que já está incluído hoje (questionário, plano completo, sem limites de treinos), coluna 2 lista o que chega com o coach (sempre no mesmo preço, nunca upsell), com tom de visão, não de desculpa.
- **REFERÊNCIA WHOOP**: **[FACT]** foto de contexto antes do pricing completo; **[FACT]** "coaching sempre incluído, nunca upsell" (estrutura de tiers da WHOOP).
- **RAZÃO**: honestidade sem transformar o que falta no centro da narrativa comercial — exactamente o que pediste.
- **IMPACTO**: rescreve a nota existente, adiciona 1 foto.
- **Desktop**: as duas colunas ("Agora"/"Próxima evolução") lado a lado, por baixo dos cartões de preço.
- **Mobile**: empilhadas, "Agora" sempre primeiro (o que já é real vem antes da visão futura).

### HISTÓRIAS / FAQ / Rodapé

Fora do âmbito desta reconstrução — não foram tocados pela investigação WHOOP nesta ronda.

---

## 6. Black Forge ↔ BFApp — arquitetura de marca por ponto de contacto

| Ponto de contacto | Hoje | Proposta |
|---|---|---|
| Header/Nav | Só "Black Forge" | Mantém-se — "BFApp" não compete com a marca no nível mais visível do site |
| Hero | Só "Black Forge" | Mantém-se, sem alteração |
| Navegação (menu) | Não existe item próprio | Sem alteração — BFApp não precisa de item de menu dedicado nesta fase (não há páginas próprias do produto ainda) |
| Storytelling ("O sistema") | "BFApp" nomeado pela 1ª vez aqui | Mantém-se — é o momento certo, já validado |
| CTAs | Nunca dizem "BFApp" (dizem "Começar questionário", "Aderir") | Mantém-se — CTA é sempre ação, nunca nome de produto |
| Pricing | "BFApp — em construção" (selo) | Passa a "Próxima evolução do BFApp" dentro da secção reformulada — tom de visão, não de aviso |
| Páginas futuras (`/como-funciona`, `/planos`) | "Black Forge" domina | Sem alteração nesta fase — fora do âmbito da homepage |
| Metadados (title, meta description) | Só "Black Forge" | **[DECISÃO TUA]**: manter fora dos metadados por agora (recomendo isto — "BFApp" ainda não é uma entidade que alguém procura no Google) |
| Eventual lockup visual (nome+logótipo juntos) | Não existe | Fica bloqueado até veres o logótipo real (R-B da Fase 0) — não avanço sem isso |

**Conclusão**: a arquitetura de nome não muda face ao que já estava decidido — "BFApp" continua concentrado e deliberado (sistema, reveal, pricing), nunca espalhado. O que muda é o tom da menção em pricing (visão, não aviso).

---

## 7. Assets — extensão desktop/mobile

As 5 fichas completas (15 pontos cada) já estão em `docs/2026-09-14-whoop-website-analise-direta-video.md`, secção 5, e continuam válidas integralmente — não as reescrevo aqui. Acrescento só o que falta, por pedires explicitamente diferenças de crop:

| Asset | Crop desktop | Crop mobile |
|---|---|---|
| 1 — Hero | Paisagem larga (21:9 a 16:9), pessoa deslocada para a direita, texto cai à esquerda | Vertical dedicado (4:5 ou 3:4), pessoa no terço inferior, topo da foto mais "vazio" para não competir com o texto que vem a seguir, por baixo |
| 2 — Sistema (×4) | Quadrado ou 4:5, cabem lado a lado na grelha | Igual proporção, mas enquadramento ligeiramente mais fechado (a foto vai ocupar o ecrã inteiro no carrossel mobile, não uma fração de uma grelha) |
| 3 — BFAppReveal | Retrato, desfocada, ocupa a coluna direita | Igual, mas mais central/menos lateral, já que em mobile a composição empilha |
| 4 — Porquê o Black Forge (×3) | 4:5, ao lado do texto de cada tab | 1:1, por cima do texto (empilhado), corte mais fechado para funcionar pequena |
| 5 — Pricing completo | Larga (16:9+), full-width acima da grelha | Mais próxima de 4:3, para não ficar demasiado baixa/estreita em ecrã de telemóvel |

**Confirmo, como já combinado**: nenhuma imagem final se cria agora. Isto define só a preparação de espaço no canvas. O levantamento e brief definitivo (o documento que vais usar para encomendar/produzir as imagens) fica para o fim da implementação, como pediste na primeira mensagem desta linha de trabalho — as fichas de hoje são o guia de trabalho até lá.

---

## 8. Mockups BFApp — qualidade sem fingir maturidade

Confirmado, sem alteração à regra já em vigor: os mockups (Coach, Treino, Nutrição, Progresso, o novo Sistema com foto+dado) podem ter qualidade visual equivalente à linguagem de produto da WHOOP — tipografia, hierarquia, profundidade — mas mantêm sempre a etiqueta "Conceito" e nunca mostram uma funcionalidade como já disponível. O site no seu todo (arquitetura, imagens reais de treino, o motor de regras real citado na secção de transparência) é que comunica "há um sistema real por trás disto" — os mockups de produto continuam honestamente conceptuais.

---

## 9. Questionário

Sem alteração: 17 passos fixos. Espaço aberto, nesta ou numa fase seguinte, para melhorar apresentação/narrativa/transições/sensação premium — mas isso é copy e microinteração, não estrutura, e não está no âmbito desta reconstrução de homepage.

---

## 10. Próximo passo

Vou agora reconstruir o canvas de acordo com esta arquitetura — as secções novas ou alteradas (Hero com foto, Sistema com foto+dado, Porquê o Black Forge, Pricing compacto, Pricing completo com transparência reformulada, BFAppReveal com foto de contexto), com espaços de imagem claramente marcados e sem nenhuma imagem final. Onde desktop e mobile divergem de forma relevante na composição (Hero, Sistema, Porquê o Black Forge), construo os dois; onde a diferença é só reflow simples, um artboard chega.

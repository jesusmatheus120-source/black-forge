# ESTADO DA RECONSTRUÇÃO DO WEBSITE — ponto de retoma

> **Este ficheiro é o ponto de retoma.** Numa sessão nova, basta dizer
> **"continua"** e ler este documento do topo. Tudo o que é preciso para
> retomar está aqui, incluindo como voltar a pôr o ambiente a funcionar.

**Atualizado:** 2026-09-25
**Branch:** `feat/redesenho-nova-direcao` — **nada commitado, nada em `main`**
**Fase:** 1 (sistema visual) · 2 (homepage) · 3 (`/como-funciona`) ·
**4 (`/planos`) concluídas** · a seguir: **Fase 5 (`/historias`)**

---

## 0. LEITURA OBRIGATÓRIA, POR ORDEM

1. `docs/DIRECAO-MESTRA-BLACK-FORGE-WEBSITE.md` — **manda em tudo.** Em
   conflito com qualquer outro documento (incluindo o `CLAUDE.md`), ganha
   este.
2. Este ficheiro.
3. `docs/2026-09-21-whoop-benchmark-reconstrucao-homepage.md` — análise do
   benchmark e briefings de asset em formato longo.
4. `docs/2026-09-21-auditoria-website-sistema-visual-global.md` — auditoria
   das 7 páginas e plano de 10 fases.

---

## 1. COMO REPOR O AMBIENTE (não é óbvio — ler)

### Servidor
```bash
cd /home/matheusj83/black-forge
(nohup npm run dev > /tmp/dev.log 2>&1 &) ; sleep 18
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/pt
```

### Browser para verificação visual
O Chromium do Playwright **não arranca de raiz** nesta máquina: faltam
`libnspr4`, `libnss3`, `libnssutil3`, `libsmime3` e `libasound2`, e não há
`sudo`. Resolve-se sem tocar no sistema:

```bash
mkdir -p /tmp/libs && cd /tmp/libs
apt-get download libnspr4 libnss3 libasound2t64
for d in *.deb; do dpkg-deb -x "$d" root/; done
export LD_LIBRARY_PATH="/tmp/libs/root/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH"
```
Depois `npm i playwright-core` numa pasta temporária e usar
`executablePath: ~/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome`
com `args: ['--no-sandbox']`.

**Os MCPs de browser (Playwright / Chrome DevTools) NÃO estão disponíveis
nesta sessão** — `ToolSearch` não os encontra. O método acima substitui-os.

### Verificações obrigatórias antes de fechar qualquer fase
```bash
npx tsc --noEmit              # tem de dar 0
npx eslint                    # baseline: 12 erros em ficheiros NÃO tocados
npm run build                 # ✓ Compiled successfully
node scripts/contraste.mjs    # FALHA: 0
```
**Baseline de lint (não são regressões):** `src/app/page.tsx` (2),
`MobileNav.tsx` (3), `LanguageSwitcher.tsx` (2), `QuizResponseModal.tsx` (1),
`UserModal.tsx` (1), `FAQPage.tsx` (3). Delta tem de ser **0**.

---

## 2. DECISÕES FECHADAS — não reabrir

| # | Decisão | Quando |
|---|---|---|
| 1 | WHOOP = molde da **experiência**. Black Forge = marca. BFApp = produto. | — |
| 2 | Hero full-bleed, título dentro da média, sem cartão do plano | aprovado |
| 3 | Preço aparece **uma vez** na homepage | aprovado |
| 4 | "Porquê" deixa de ser tabs → folha clara com sub-nav sticky | aprovado |
| 5 | Nav auto-hide; `Admin` fora da barra pública; locale no rodapé | aprovado |
| 6 | Escala tipográfica sobe **globalmente** (não duas escalas paralelas) | aprovado |
| 7 | **Sem roadmap no site público.** Nada de "próxima evolução", "ainda não existe", "em breve" | aprovado |
| 8 | UI conceptual do BFApp **só como placeholder de desenvolvimento**, substituída por capturas reais antes do lançamento | aprovado |
| 9 | Website e BFApp **lançam juntos** | aprovado |
| 10 | **Nunca escolher imagens aleatórias.** Espaço reservado + ficha, sempre | aprovado |
| 11 | 17 passos do questionário **fixos**; preços fixos; logo fixo | aprovado |

---

## 3. O QUE JÁ ESTÁ FEITO

### Fase 1 — sistema visual global · `APPLIED` + `VERIFIED` no browser

**`src/app/globals.css`**
- Escala: `.display-hero` 44→96px · `.display-capitulo` e `.display-pagina`
  32→72px · `.display-secao` 28→44px · `.display-bloco` 22→28px ·
  `.display-cartao` inalterado
- `.secao-full` (4rem / 6.5rem), `.gutter`, `.medida-texto` (65ch),
  `.medida-titulo` (18ch), `.medida-titulo-largo` (26ch)
- `.folha-clara` — secção clara full-bleed com raio 40px/24px só no topo
- Tokens de motion: `--motion-rapido/base/lento/ease`
- `html { overflow-x: clip }` — corrige o scroll horizontal do drawer mobile
- Override dos espaços de média dentro da folha clara
- **23 separadores `secao border-t border-linha` removidos** (17 divisores
  legítimos dentro de componentes mantidos)

**Componentes novos em `src/components/ui/`**
| Ficheiro | O que é |
|---|---|
| `Revelar.tsx` | Scroll reveal, variantes `titulo` (opacidade 0.15→1) e `bloco` |
| `PillNav.tsx` | Sub-nav em pills + hook `useSeccaoAtiva`. Extraído do `FAQPage` |
| `Acordeao.tsx` | Variantes `lista` (FAQ) e `narrativa`. Extraído de `FAQPage` + `PorqueBlackForgeAccordion` |
| `BlocoMedia.tsx` | Acordeão + média `sticky`. Mobile: média por baixo de cada item |
| `MediaFullBleed.tsx` | Vídeo com poster/fallback/reduced-motion/reduced-data, ou espaço reservado |
| `CtaFlutuante.tsx` | CTA persistente com inversão de cor sobre `[data-ambiente="claro"]` |
| `ImagemEmFalta.tsx` | **Redesenhado** — superfície preenchida com ficha nos cantos, não caixa tracejada vazia |

**Outros**
- `src/components/layout/NavShell.tsx` — auto-hide (novo)
- `src/lib/motion.ts` — `EASE` + `DUR`; `SlideWrapper` do quiz passou a ler daqui
- `src/lib/assets.ts` — registo de média; `ficheiro: null` = por produzir
- `Navbar.tsx` — dentro do `NavShell`, sem `Admin`, sem `LanguageSwitcher`
- `Footer.tsx` — wordmark grande, tagline à escala, locale

### Fase 2 — homepage · `APPLIED` + `VERIFIED` no browser

**Composição final** (`src/app/[locale]/page.tsx`) — 9 secções:
```
Navbar
→ HeroSection          (média full-bleed, título 96px por dentro)
→ PausaSection         (tipográfica, sem imagem)
→ PlanoSection         (acordeão + plano real sticky)
→ MomentosSection      (4 momentos do produto, foto + UI por cima)
→ PersonasSection      (grelha masonry)
→ PorqueBlackForgeSection  ── FOLHA CLARA + sub-nav sticky
→ ContrasteSection     (corte seco para preto)
→ PlanosCompletoSection ── FOLHA CLARA (preço, uma vez só)
→ PerguntasSection     (6 perguntas, título sticky)
→ Footer → CtaFlutuante
```

**Ritmo claro/escuro:** escuro (hero→personas) → **CLARO** (argumento) →
escuro (corte) → **CLARO** (decisão de comprar) → escuro (perguntas,
rodapé). Duas subidas para a luz, cada uma com função distinta.

| Secção | Ficheiro | Estado |
|---|---|---|
| Hero | `HeroSection.tsx` | Full-bleed, título 96px dentro da média, 1 CTA |
| Do questionário ao plano | `PlanoSection.tsx` | `BlocoMedia` + plano real de `gerarPlanoExemplo()` |
| Momentos do produto | `MomentosSection.tsx` | 4 momentos: coach, treino, alimentação, progresso |
| UI conceptual | `UIConceptualBFApp.tsx` | `UI-01..04`, todos com selo `Conceito` |
| Personas | `PersonasSection.tsx` | Grelha masonry, 4 personas de `/historias` |
| Porquê | `PorqueBlackForgeSection.tsx` + `PorqueBlackForgeFolha.tsx` | Folha clara + sub-nav sticky |
| Contraste | `ContrasteSection.tsx` | `display-capitulo` + `Revelar` |
| Planos | `PlanosCompletoSection.tsx` | Folha clara, CTA por cartão, **sem bloco de roadmap** |
| Pausa tipográfica | `PausaSection.tsx` | Copy de `stories.method`, assimétrica |
| Perguntas | `PerguntasSection.tsx` | 6 chaves de `faqPage.*`, `Acordeao` variante `lista` |

**Apagados:** `ComoFuncionaSection`, `PlanosTeaserSection`,
`PorqueBlackForgeAccordion`, `SistemaSection`, `BFAppRevealSection`.

**i18n:** `momentos.*` e `personas.*` adicionados em **PT, EN e ES**.

### Métricas medidas no browser (1440×900)

| | Antes | Agora |
|---|---|---|
| `h1` | 60px | **96px** |
| `max-w-6xl` | 21 | **0** |
| `.secao-full` | 0 | **7** |
| `.folha-clara` | 0 | **2** |
| `.superficie` (cartões) | ~20 | **2** |
| Scroll horizontal | 1752px | **1440px (resolvido)** |
| Nav auto-hide | não | **−73px / 0** |
| Erros de consola | — | **0** |
| Altura da página | 7737px | 14363px (16 ecrãs) |
| Secções | 8 | **9** |
| Scroll horizontal mobile | — | **nenhum (390px)** |
| Chaves i18n | — | **1236 em PT/EN/ES, zero divergências** |

### Bugs corrigidos nesta ronda
1. CTA do hero colidia com a ficha do placeholder → `fichaNoTopo`
2. `CtaFlutuante` ficava preso em claro → passou a manter um `Set` das secções a cruzar
3. `CtaFlutuante` tapava CTAs → centrado em mobile, à direita em desktop
4. Scroll horizontal → `overflow-x: clip` + transbordo da UI reduzido de −14% para −6%
5. Vazios de ~400px → `.secao-full` de 9rem para 6.5rem
6. Overlays a 11px → resolvidos pela substituição da `SistemaSection`

---

## 4. O QUE FALTA — retomar por aqui

### Fase 2 — fechada
- [x] Folha clara verificada no browser; placeholders invertem corretamente
- [x] Secção de perguntas na homepage
- [x] Pausa tipográfica entre hero e plano
- [x] Mobile dos `MomentosSection` confirmado (UI desce para baixo da foto)

### Fase 3 — `/como-funciona` · `APPLIED` + `VERIFIED` · fechada

`HowItWorksPage.tsx` reescrita. 8 secções, 6,6 ecrãs, 0 contentores
estreitos, 1 folha clara, h1 a 96px, sem scroll horizontal, 0 erros.

**Sequência:** Hero próprio → Pausa → O que isto é → Processo
(`BlocoMedia`, 4 passos) → **FOLHA CLARA** (90 dias) → O que recebes →
Perguntas → Fecho.

| Mudança | Porquê |
|---|---|
| **Hero próprio (B1)** | Duplicava o da homepage. A distinção é de assunto: a home é sobre a PESSOA, esta sobre o MOMENTO DA DECISÃO — alguém a responder, nunca a treinar |
| **"Para quem é isto" (8 cartões) → removido** | Pior bloco do site. Pertence a `/historias`. Chaves `howItWorks.forWho.*` intactas |
| **Tabela comparativa → removida** | Vai para `/planos` na Fase 4. Chaves `howItWorks.comparison.*` intactas |
| **Passo 2 usa o plano REAL** | É o passo em que o produto aparece |

**Copy de roadmap removida** (Direção Mestra §6/§7), três sítios:
`includes.i5` ("Coach por conversa (em desenvolvimento)"),
`includes.i8` ("Registo alimentar (em desenvolvimento)"),
`process.step4P2` ("A progressão automática … ainda não existe").
As chaves continuam em `messages`; simplesmente não são renderizadas.
**Verificado no browser: zero ocorrências de copy de roadmap na página.**

### Fase 4 — `/planos` · `APPLIED` + `VERIFIED` · fechada

`PlanosPage.tsx` reescrita. 6 secções, 5,8 ecrãs, 0 contentores estreitos,
1 folha clara, h1 a 96px, sem scroll horizontal, 0 erros de consola.

**Sequência:** Hero (C1) → Pausa ("Não falhaste por falta de vontade") →
**FOLHA CLARA** (preços + o que o produto faz) → Tabela comparativa →
Perguntas → Fecho.

| Mudança | Porquê |
|---|---|
| **Hero com média (C1)** | Tinha hero de texto centrado e **zero imagens** na página toda |
| **Recebe a tabela comparativa** | Vinda de `/como-funciona`. É o "Compare the lineup" e pertence à página onde a decisão se toma. Chaves continuam `howItWorks.comparison.*` |
| **CTA por cartão** | Havia um botão único por baixo dos três |
| **Bloco "A caminho antes do lançamento" removido** | Ver abaixo |

**Preços intactos e verificados no browser:** 9,99 € · 26,99 € · 89,99 €,
todos de `PLAN_PRICING_LIST`.

### ⚠️ A DECISÃO MAIS CONSEQUENTE DE TODAS

`pricingPage.soon.*` era o último bloco de roadmap do site. Dizia que três
funcionalidades não existiam e eram condição de lançamento.

O teste da Direção Mestra §7 é: *"esta funcionalidade existe no BFApp que
será disponibilizado quando o website for lançado?"* Para as três a
resposta é **sim** — são exatamente condição de lançamento, e o website e
o BFApp lançam juntos. Logo entram como funcionalidades, sem ressalva.

`INCLUDED_FEATURES` e `IN_DEVELOPMENT_FEATURES` **continuam separadas em
`lib/pricing.ts`** — a distinção é interna e continua a valer. O que mudou
é que a UI pública deixou de as apresentar como categorias diferentes.

> **🔴 CONSEQUÊNCIA QUE NÃO PODE SER ESQUECIDA**
>
> A copy do site assume agora um produto completo.
> **O SITE NÃO PODE IR A PÚBLICO ANTES DE AS TRÊS EXISTIREM.**
> Enquanto `IN_DEVELOPMENT_FEATURES` não estiver vazia, um deploy público
> é uma afirmação falsa. Está escrito também em `lib/pricing.ts`.

### Varrimento de copy de roadmap — método e resultado

**Método que funciona:** browser real, `document.body.innerText`, **com
todos os acordeões abertos primeiro**. Um varrimento por `curl` + strip de
tags dá falsos positivos, porque apanha o bundle i18n serializado no
payload RSC — as strings estão no HTML mas não são visíveis.

| Página | Estado |
|---|---|
| `/` | ✓ limpo |
| `/como-funciona` | ✓ limpo |
| `/planos` | ✓ limpo |
| `/historias` | ⚠ **falso positivo** — ver abaixo |
| `/perguntas` | ⚠ real, tratar na Fase 6 |

**`/historias` é falso positivo e NÃO deve ser "corrigido":**
`stories.founding.title1` e `stories.finalCta.title1` dizem *"A próxima
história ainda não existe. Porque ainda não começaste."* É um recurso
retórico sobre o visitante, não uma promessa de funcionalidade. **Fica.**

**Ainda por tratar, com o sítio exato:**

| Chave | Fase |
|---|---|
| `faqPage.navAI`, `faqPage.catAITitle`, `faqPage.ai1a` | 6 |
| `faqPage.p4a`, `faqPage.pay4a` | 6 |
| `howItWorks.faq.a5` | 6 (renderizada em `/como-funciona`; rever) |
| `quiz.step17.soonTitle`, `quiz.step17.soonNote` | 7 |
| `auth.conta.progressoDescricao`, `auth.conta.brevemente` | 8 |

### Mudança de paleta — superfície clara (2026-09-25)

Decisão do dono: adotar **só o tratamento da superfície clara** do
benchmark, não as cores dele. A brasa continua a ser o acento.

| Token | Valor | Nota |
|---|---|---|
| `--color-superficie-clara` | **`#F5F5F7`** | **NOVO.** Fundo de `.folha-clara` e `.cartao-claro`. Antes usavam `--color-branco-cinza`, que é a cor de TEXTO — as duas decisões estavam presas uma à outra |
| `--color-verde-escuro` | **`#0F7A38`** | **NOVO.** Verde para superfície clara |

**Defeito de acessibilidade encontrado e corrigido:** `--color-verde`
(`#22C55E`) dá 18.9:1 sobre o fundo escuro mas **2.09:1 sobre `#F5F5F7`**
— o selo "Poupa 10%" dos planos estava praticamente ilegível desde que a
secção passou a folha clara. `#0F7A38` dá **4.99:1**. O
`scripts/contraste.mjs` não apanhou isto porque só valida contra a escada
de fundos escuros. **Regra:** sobre escuro usa-se `--color-verde`; sobre
`.folha-clara`/`.cartao-claro` usa-se `--color-verde-escuro`.

Contraste do texto na folha subiu de 17.67:1 para **18.17:1**.

### Resta da Fase 2, de prioridade baixa
- [ ] **Menu mobile full-screen.** O benchmark usa um painel branco a ecrã
      inteiro com tipografia grande; o nosso é um painel lateral de 320px.
      Funciona e não tem defeito — é uma melhoria, não uma correção.

### Fases seguintes
- [x] **Fase 3** — `/como-funciona` — **feita**
- [x] **Fase 4** — `/planos` — **feita**
- [ ] **Fase 5** — `/historias`: conduzida por fotografia, 6 personas (os outros 3 perfis ficam preservados em `messages` até decisão explícita)
- [ ] **Fase 6** — `/perguntas`: acordeão premium, timeline como momento
      visual, pills já lá estão. **Tratar 5 chaves de roadmap** — ver a
      tabela na secção da Fase 4. Rever também `howItWorks.faq.a5`
- [ ] **Fase 7** — `/questionario`: **não reconstruir**; só herdar tokens. 17 passos fixos
- [ ] **Fase 8** — autenticação: painel esquerdo com média. Prioridade baixa
- [ ] **Fase 9** — substituir espaços reservados pelos assets reais
- [ ] **Fase 10** — refinamentos, transições entre páginas

### Pendente de decisão do dono
- [ ] **`CLAUDE.md` contradiz a Direção Mestra.** Continua a mandar usar
      `.selo-futuro`/`.bloco-futuro` e copy condicional para os ecrãs 6-9. A
      Direção Mestra §1 diz que ganha ela. **O `CLAUDE.md` tem de ser
      atualizado pelo dono.**
- [ ] `/planos` ainda mostra `IN_DEVELOPMENT_FEATURES` (`pricingPage.soon.*`).
      Foi removido só da homepage. Alinhar na Fase 4.

---

## 5. ASSET LIST

Cada espaço reservado no código corresponde a um id desta lista. Os
`numero` usados em `ImagemEmFalta` são os que aparecem no ecrã.

### Regras comuns a TODAS as fotografias
- Nunca estúdio. Sempre um sítio real, legível como Portugal/sul da Europa
- Idades 25–55, distribuídas. Géneros equilibrados **no conjunto da página**
- Ninguém posa em forma. Ninguém olha para a câmara
- Sujeito descentrado; o espaço negativo é onde o texto assenta
- **Evitar sempre:** torso nu, barra e discos, saco de boxe, argolas, corda,
  espelhos de ginásio, roupa de marca legível, ginásio comercial
  identificável, qualquer coisa que nomeie calistenia / militar / boxe,
  sorriso de stock, pose de vitória

---

### FOTOGRAFIAS

**IMG-06 · Hero da homepage** — `numero={6}`, `HERO_HOME` em `lib/assets.ts`
- Secção: Hero · desktop e mobile
- Objetivo: abrir com uma pessoa, não com um produto
- Pessoa: 1 adulto, 35–45. **Produzir duas versões, homem e mulher**, decidir vendo na página
- Roupa: roupa de todos os dias que serve para mexer. Sem marcas
- Ação: a pausa antes ou depois, nunca o pico. A endireitar-se, a respirar
- Expressão: concentrada e cansada. Nem sofrimento nem triunfo
- Cenário: sala de casa com janela aberta, parque de manhã, garagem arrumada
- Enquadramento: plano médio/americano · **sujeito no terço DIREITO**
- **Espaço negativo: os 45% da esquerda têm de ser superfície escura e lisa.** Se falhar, o asset não serve
- Luz: natural, lateral, manhã ou fim de tarde. Sombras presentes
- Proporção: **16:9 desktop (2560×1440) + 4:5 mobile (1200×1500) — duas produções, não um crop**
- Movimento: se vídeo, ver VIDEO-01
- Scroll: nenhum. Sem parallax, sem zoom

**IMG-20 · Momento Coach** — `numero={20}`
- Pessoa: 35–45, sentada em casa ao fim do dia, telemóvel na mão
- Expressão: concentrada e calma · Enquadramento: **terço esquerdo**, resto livre para a UI entrar por cima
- Luz: natural de fim de tarde · Proporção: 4:3 · 1800×1350
- Evitar: roupa de treino, ginásio

**IMG-21 · Momento Treino** — `numero={21}`
- Pessoa: a meio de um treino em casa ou na rua, esforço genuíno, nunca no pico
- Enquadramento: corpo inteiro ou plano americano, **sujeito à direita**
- Luz: natural · Proporção: 4:3 · 1800×1350

**IMG-22 · Momento Alimentação** — `numero={22}`
- Pessoa: a preparar ou comer uma refeição simples, cozinha real, luz de janela
- Enquadramento: plano médio, **sujeito à esquerda** · Proporção: 4:3 · 1800×1350
- Obrigatório: comida caseira · Evitar: food styling, batidos, suplementos, tupperware alinhado

**IMG-23 · Momento Progresso** — `numero={23}`
- Pessoa: 40–50, momento tranquilo em casa depois do treino
- Expressão: satisfeita e contida, **nunca celebração** · Enquadramento: plano médio, sujeito à direita
- Luz: natural suave · Proporção: 4:3 · 1800×1350

**IMG-30 · Persona "O pai ocupado"** — `numero={30}`
- 35–42, ao fim do dia em casa, criança pequena por perto — **a criança nunca é o assunto**
- Cozinha ou sala, luz de fim de tarde · Ocupado, não irritado · 4:5 · 1080×1350

**IMG-31 · Persona "Já tentou dezenas de vezes"** — `numero={31}`
- 30–38, sentado na beira da cama, ténis calçados, a olhar para o telemóvel
- Quarto, luz fraca · Duvidoso, **nunca derrotado — sem cabeça nas mãos** · 1:1 · 1200×1200

**IMG-32 · Persona "Passa o dia sentado"** — `numero={32}`
- 40–50, a endireitar-se na secretária, mão nas costas
- Ecrã visível mas ilegível · Desconforto, **nunca encenação de dor** · 1:1 · 1200×1200

**IMG-33 · Persona "Nunca gostou de ginásios"** — `numero={33}`
- 28–35, passa à porta de um ginásio e segue em frente, casaco, roupa de sair
- Rua, fim de tarde · **O ginásio ao fundo tem de ficar irreconhecível** · 4:5 · 1080×1350

**IMG-14 / IMG-15 / IMG-16 · Folha clara "Porquê"** — `numero={14,15,16}`
- Vida real fora do ginásio · **1:1 · 1400×1400**
- **Luz alta e clara** — são as únicas fotos do site com médias altas, porque vivem sobre `#F4F2EC`
- Cantos a 16px · IMG-15 pode partilhar sessão com IMG-31

**IMG-17 · Planos** — `numero={17}`
- 1–2 pessoas em momento pós-treino relaxado, satisfação genuína
- 21:9 · 1680×720 · Vive dentro da folha clara → luz alta

---

### VÍDEOS

**VIDEO-01 · Hero da homepage** — primeira escolha para IMG-06
- 8–10 s, loop imperceptível, **mudo**, sem cortes, câmara quase parada
- Movimento: respiração, peito a subir, mão a passar na testa. **Nada de repetições completas**
- H.264 + WebM, ≤2,5 MB, **poster JPEG obrigatório** (desktop e mobile)
- Mesmas regras de enquadramento e espaço negativo do IMG-06

**VIDEO-02 · Hero de `/como-funciona`** — Fase 3. **Tem de ser diferente do da homepage**
**VIDEO-03 · Hero de `/planos`** — Fase 4. Pessoas, não produto

> Os três heros podem sair da **mesma sessão de filmagem**, com
> enquadramentos diferentes. Vale a pena planear assim.

---

### SCREENSHOTS / UI REAIS DO BFAPP

Substituem a UI conceptual em `UIConceptualBFApp.tsx`. **Obrigatórias antes
do lançamento público.**

| ID | Ecrã | Substitui | Conteúdo |
|---|---|---|---|
| **UI-01** | Coach | `UICoach` | Conversa real: pedido de ajuste + resposta do sistema |
| **UI-02** | Treino de hoje | `UITreino` | Sessão real com exercícios, séries e progresso semanal |
| **UI-03** | Registo alimentar | `UIAlimentacao` | Refeições registadas em linguagem normal |
| **UI-04** | Progresso | `UIProgresso` | Peso atual, meta, início, histórico semanal |

Formato: captura real do ecrã, sem moldura de telemóvel (a moldura é do
website). Fundo escuro nativo da app. Sem dados de utilizador real.

---

### ASSETS QUE **NÃO** DEVEM SER PRODUZIDOS NESTA FASE

| Asset | Porquê |
|---|---|
| **IMG-12** — ecrã Coach como fotografia | **BLOQUEADO.** Só quando o coach existir. Não encomendar |
| Visual por cartão de preço | A WHOOP tem 3 produtos; nós temos 1. Três visuais seriam inventados |
| Fotografia de atletas / parceiros | Não temos. Não inventar prova social |
| **Qualquer estatística de eficácia** | O benchmark usa "91 more minutes of weekly activity". **Não temos dados. Não fabricar nenhum** |
| IMG-01 (banda 21:9 de `/como-funciona`) | Sai da homepage com a secção; decidir na Fase 3 |
| Foto da timeline de `/perguntas` | Opcional. Decidir na Fase 6 |
| Assets de `/historias` (IMG-40..45) | Ficha na Fase 5, quando a composição estiver fechada |
| Asset de autenticação | Ficha na Fase 8 |

---

## 6. ARMADILHAS JÁ ENCONTRADAS — não repetir

1. **Screenshots `fullPage` falseiam o `whileInView`.** Os títulos aparecem
   esbatidos e parece um bug que não existe. **Verificar sempre com scroll
   real**, não com `fullPage`.
2. **`overflow-x: hidden` parte o `position: sticky`.** Usar `clip`.
3. **Transbordos em `%` saem do gutter.** Máximo −6% com `overflow-x: clip`
   de rede na secção.
4. **`IntersectionObserver` só entrega as entradas que MUDARAM.** Manter um
   `Set`, nunca decidir estado a partir do último lote.
5. **`ImagemEmFalta` escura sobre folha clara lê-se como buraco.** Já tem
   override em `globals.css` via `[data-media-reservada]`.
6. **O `NavbarCtaButton` só renderiza sem sessão.** Gravações feitas com
   sessão iniciada não mostram o CTA — não é regressão.
7. **Estilo inline ganha sempre ao CSS.** O fundo do `ImagemEmFalta` estava
   inline e a inversão dentro da folha clara nunca se aplicava. Fundos que
   têm de reagir ao ambiente vivem em `globals.css`, nunca em `style={{}}`.
8. **`scripts/contraste.mjs` só valida contra a escada de fundos ESCUROS.**
   Qualquer cor nova usada sobre `.folha-clara` tem de ser verificada à mão
   — foi assim que o verde a 2.09:1 apareceu. Calcular sempre.

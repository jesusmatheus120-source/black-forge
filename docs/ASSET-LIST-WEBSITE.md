# ASSET LIST — o que o website precisa, por categoria

**Atualizado:** 2026-10-02 — fecho da fase de QA/narrativa
**Branch:** `feat/narrativa-coach-bfapp`
**Fonte:** o código atual. Cada asset desta lista corresponde a um espaço
**renderizado hoje** numa secção real — o `numero` do selo no ecrã
(`FOTOGRAFIA · 24`, `VÍDEO · 6`) ou o id do ecrã conceptual (`UI-01`).
A ficha completa de cada espaço de média é o campo `descricao` em
`src/lib/assets.ts` (é o texto que aparece no espaço reservado).

**Estratégia:** o website fica quase final agora; o BFApp é desenvolvido
em paralelo. Quando o BFApp existir, troca-se **CONCEITO → PRODUTO REAL**
mudando uma linha em `src/lib/assets.ts` por asset — nenhuma página muda.

**Nada nesta lista foi produzido. Nada deve ser escolhido de stock.**
Enquanto faltar qualquer asset, o deploy público está bloqueado
(`launchGate.ts`, L10 e L11).

## Visão geral

| Categoria | O que é | Quantidade | Quando |
|---|---|---|---|
| **A** | Assets **independentes da app** | **23** (3 vídeos · 14 fotografias · 6 logos) | **Já podem ser produzidos** |
| **B** | Assets que **dependem do BFApp real** | **14** capturas de ecrã | Quando cada ecrã existir no BFApp |
| **C** | **UI conceptual** em produção no site, marcada "Conceito" | **14** ecrãs (os mesmos ids de B) + elementos de exemplo | Fica até B chegar — não se produz nada |
| **D** | **Não produzir** | — | Nunca, ou não nesta estrutura |

---

## 0. REGRAS QUE SE APLICAM A TODAS AS FOTOGRAFIAS

Não se repetem em cada ficha. Valem sempre.

**Pessoas**
- Idades 25–55, distribuídas. Nunca só gente de 25
- Géneros equilibrados **ao nível do conjunto de cada página**, não de cada foto
- Corpos normais. Não magro de revista, não musculado
- **Ninguém posa. Ninguém olha para a câmara**

**Luz e cor**
- Luz natural, disponível. Manhã cedo ou fim de tarde
- Sombras presentes e suaves. Sem preenchimento frontal
- Cor natural, ligeiramente dessaturada

**Cenário**
- Nunca estúdio. Sempre um sítio real, legível como Portugal / sul da Europa
- Casa, rua, parque, cozinha, ginásio de bairro irreconhecível

**Roupa**
- Roupa de todos os dias que serve para mexer
- **Sem marcas legíveis. Sem roupa técnica de desporto**

**EVITAR SEMPRE — se aparecer, o asset não serve**
- Torso nu · barra e discos em primeiro plano · saco de boxe · argolas · corda
- Espelhos de ginásio · qualquer ginásio comercial identificável · logótipos
- Qualquer objeto que nomeie **calistenia, militar ou boxe**
- Sorriso de stock · pose de vitória · celebração exagerada
- Suplementos · batidos · tupperware alinhado · food styling

**Formato de entrega**
- JPEG qualidade 85 ou WebP · sRGB · sem marca de água
- Nome do ficheiro = número do espaço (`MEDIA-24.jpg`)

---

# A. INDEPENDENTES DA APP — já podem ser produzidos

Fotografia, vídeo e logo. Não mostram o BFApp, por isso não esperam por ele.

## A1. HEROS — vídeo (com fotografia como alternativa)

Full-bleed, título por dentro. Desktop 86vh, mobile 72vh com **recorte
vertical dedicado** (duas produções, não um crop).
**Os 45% da esquerda têm de ser superfície escura e lisa** — é onde
assenta o título. Se falhar, o asset não serve.

Vídeo: **mudo · em loop · sem cortes · câmara quase parada.** Poster JPEG
obrigatório (desktop e mobile). H.264 + WebM. **≤ 2,5 MB.** Com
`prefers-reduced-motion` ou poupança de dados mostra-se só o poster.

| Nº | Página | Tipo | Proporção · resolução | O que mostra (resumo — ficha completa em `assets.ts`) |
|---|---|---|---|---|
| **6** | `/` hero | vídeo | 16:9 · 2560×1440 / 1200×1500 | 1 pessoa 35–45 na **pausa** de um treino — a endireitar-se, a respirar. Nunca o pico. Casa ou rua |
| **101** | `/como-funciona` hero | vídeo | 16:9 · 2560×1440 / 1200×1500 | Pessoa 30–45 sentada, telemóvel na mão, **a responder a perguntas — nunca a treinar**. Casa ou café |
| **102** | `/planos` hero | vídeo | 16:9 · 2560×1440 / 1200×1500 | **2–3 pessoas** de idades e géneros diferentes, a caminhar e a falar depois de treinar. O único hero com mais de uma pessoa |
| **103** | `/historias` hero | fotografia | 16:9 · 2560×1440 / 1200×1500 | Pessoa 30–50 em casa num momento calmo — à janela ou à mesa, telemóvel pousado. **Nunca a treinar** |

Sujeito sempre no **terço DIREITO**. 6, 101 e 102 podem sair da mesma
sessão de filmagem, com enquadramentos e elencos diferentes.

---

## A2. HOMEPAGE — capítulos

| Nº | Capítulo | Proporção · resolução | Sujeito | Espaço livre para | O que mostra |
|---|---|---|---|---|---|
| **24** | 02 · O coach | 16:9 · 2560×1440 / 1200×1500 (full-bleed) | terço ESQUERDO-centro | ecrã do coach (UI-01) à direita | Pessoa 30–45 em casa ao fim do dia, a olhar para o telemóvel **com ar de quem está a decidir** — não a fazer scroll |
| **25** | 03 · Treino › Em casa | 4:3 · 1800×1350 | ESQUERDA | ecrã do treino (UI-02) à direita | A treinar na sala, sem equipamento — agachamento ou prancha entre o sofá e a mesa |
| **26** | 03 · Treino › No parque | 4:3 · 1800×1350 | ESQUERDA | ecrã do treino à direita | Parque urbano português, banco ou barra baixa — step-up, flexão inclinada. Sem "street workout" |
| **27** | 03 · Treino › No ginásio | 4:3 · 1800×1350 | ESQUERDA | ecrã do treino à direita | Ginásio de bairro, numa máquina (leg press, remada). **Ginásio irreconhecível** |
| **22** | 04 · Alimentação | 4:3 · 1800×1350 | DIREITA | ecrã de alimentação (UI-03) à esquerda | Refeição simples numa cozinha real, telemóvel pousado ao lado. Comida caseira |
| **17** | Planos (homepage) | 21:9 · 1680×720 | livre | — | 1–2 pessoas pós-treino, satisfação contida. **Luz alta e clara** — vive na folha clara |

**27 (ginásio) e 52 (ginásio)** podem ser produzidas já, mas a promessa
"no ginásio" depende do catálogo de ginásio (`launchGate.ts`, L8). A foto
não espera; o lançamento sim.

**25, 26 e 27 trocam entre si com as pills** (cross-fade): têm de funcionar
como um conjunto — mesma luz, mesmo enquadramento, sítios diferentes.

> O capítulo 05 · Registo, 06 · Progresso, 07 · Adaptação e 08 · Todos os
> dias **não levam fotografia** — mostram só ecrãs do BFApp (categoria B/C).

---

## A3. OUTRAS PÁGINAS

### `/planos`
Usa o **17** (o mesmo da homepage, na folha clara de preços). Nada mais.

### `/historias` — seis situações
Retrato **4:5 · 1200×1500**. Documental, vida real. Alternam esquerda /
direita com o texto ao lado (não por cima).

| Nº | Situação | O que mostra |
|---|---|---|
| **50** | Pouco tempo | Adulto 35–45 ao fim do dia, ainda com roupa de trabalho, a calçar ténis na entrada de casa. Mochila escolar ao fundo |
| **51** | Em casa | Adulto 28–40 a treinar no chão da sala, sem equipamento, móveis afastados |
| **52** | No ginásio | Adulto 30–50 a olhar para o telemóvel ao lado de uma máquina. Ginásio irreconhecível |
| **53** | No parque | Adulto 35–55 num parque português de manhã, junto a um banco, entre dois exercícios |
| **54** | Rotina que muda | Adulto 30–45 com farda ou roupa de turno (saúde, logística, restauração), a sair do trabalho de manhã cedo. Cansado, não derrotado |
| **55** | Voltar | Adulto 40–55 num primeiro treino leve em casa ou na rua, a recomeçar com calma |

**O conjunto dos seis tem de ficar equilibrado em género** (3/3).
51/25, 52/27 e 53/26 podem partilhar sessão — mesma pessoa ou mesmo sítio,
enquadramentos diferentes.

### `/perguntas`
Sem média. Nada a produzir.

### `/login` e `/registo`
| Nº | Onde | Proporção · resolução | O que mostra |
|---|---|---|---|
| **60** | painel lateral (só desktop) | 3:4 · 1440×1920 | Pessoa 30–45 em casa, de manhã, telemóvel na mão, pronta para sair — calma. **Terço inferior escuro** para o texto; o logo vive no canto superior esquerdo |

---

## A4. LOGO — versões em falta

O ficheiro atual (`public/images/black-forge-BF-logo.png`, 1536×1024) é um
**render**: fundo preto gravado, glow, muito padding. Funciona porque todos
os sítios onde aparece têm fundo escuro; o `LogoBF` recorta-o por CSS.

| ID | Versão | Para quê | Urgência |
|---|---|---|---|
| **LOGO-01** | Monograma, **fundo transparente**, SVG | Substituir o recorte por CSS | Alta |
| **LOGO-02** | Monograma **para fundos claros** (marca escura) | As folhas claras hoje **não podem levar logo** | Alta |
| **LOGO-03** | Lockup completo (monograma + "BLACK FORGE"), transparente | Rodapé e ecrãs de marca | Média |
| **LOGO-04** | Ícone da app, versão escura | PWA, favicon | Média |
| **LOGO-05** | Ícone da app, versão clara | PWA em tema claro | Baixa |
| **LOGO-06** | Favicon 32×32 e 180×180 | Separador do browser, iOS | Média |

---

# B. DEPENDEM DO BFAPP REAL — ficam para mais tarde

Capturas do ecrã real do BFApp. **Só podem ser feitas quando o ecrã existe
e funciona** — uma captura de um ecrã que não existe seria um mockup, e um
mockup apresentado como captura é uma afirmação falsa.

Registo: `src/lib/assets.ts` → `ECRAS_BFAPP` (hoje todos `null`).
**Formato:** captura do ecrã real, **sem moldura de telemóvel** (a moldura
é do website). Fundo escuro nativo. PNG, 2×. **Sem dados de utilizador
real.** O conteúdo deve corresponder ao que o ecrã conceptual mostra hoje,
porque é isso que a copy à volta descreve.

| Id | Ecrã | Onde aparece | Depende de |
|---|---|---|---|
| **UI-01** | Coach — "O que treino hoje?" | `/` › O coach | L1 |
| **UI-01-tempo** | Coach — "Hoje só tenho 30 minutos." | `/` › Adaptação | L1, L2 |
| **UI-01-parque** | Coach — "Hoje estou no parque." | `/` › Adaptação · `/como-funciona` | L1, L2 |
| **UI-01-equipamento** | Coach — "Estou fora e não tenho equipamento." | `/` › Adaptação | L1, L2 |
| **UI-01-semana** | Coach — "Esta semana só consigo treinar 3 vezes." | `/` › Adaptação | L1, L2 |
| **UI-01-limitacao** | Coach — "Ando com dores no ombro." | `/` › Adaptação | L1, L2 |
| **UI-02-casa** | Treino de hoje — em casa | `/` › Treino, Registo · `/como-funciona` | L3 |
| **UI-02-parque** | Treino de hoje — no parque | `/` › Treino · `/como-funciona` | L3 |
| **UI-02-ginasio** | Treino de hoje — no ginásio | `/` › Treino | L3, **L8** |
| **UI-03-registo** | Alimentação — refeições registadas | `/` › Registo · `/como-funciona` | L4 |
| **UI-03-sugestao** | Alimentação — sugestão do coach | `/` › Alimentação · `/como-funciona` | L1, L4 |
| **UI-04** | Progresso | `/` › Progresso | L7 |
| **UI-05** | Dashboard de treino | `/` › Registo · `/como-funciona` | L5 |
| **UI-06** | Dashboard de alimentação | `/` › Registo | L6 |

Todas fecham **L10**. **UI-04 é a mais importante:** não pode ser "Peso:
91 kg" — tem de mostrar início → agora → objetivo → o que mudou → quanto
falta → próxima ação.

---

# C. UI CONCEPTUAL — continua marcada "Conceito"

Não é para produzir: **já está no site**, em código, e é o que ocupa o
lugar de B até o BFApp existir.

| O quê | Onde vive | Marca visível | Sai quando |
|---|---|---|---|
| 14 ecrãs do BFApp (ids da tabela B) | `landing/components/bfapp/EcrasBFApp.tsx` + `EcraBFApp.tsx` | selo `UI-0x · CONCEITO` | a captura correspondente entra em `ECRAS_BFAPP` — o selo desaparece sozinho |
| Exemplos de conversa em `/historias` (6) | `StoriesPage.tsx` | selo `EXEMPLO DE CONVERSA` | ficam como exemplo; têm de bater certo com o comportamento real do coach (L1/L2) antes do lançamento |
| "O que o coach fica a saber" em `/` › Contexto | `ContextoSection.tsx` | selo `EXEMPLO` | fica — são respostas de exemplo ao questionário, que já existe |

> O **plano de exemplo** de `/como-funciona` não é conceptual: é gerado pelo
> motor real a partir de um perfil de exemplo, e está identificado como tal.

---

# D. NÃO PRODUZIR

| Asset | Porquê |
|---|---|
| **40, 41, 42** (`PROCESSO_COMO_FUNCIONA` em `assets.ts`) | Estão no registo mas **nenhuma página os usa** desde a reescrita de `/como-funciona`. Registo morto — a remover numa limpeza |
| IMG-20, 21, 23, 30–33, 14–16 (lista de 2026-09-25) | Pertenciam à arquitetura anterior da homepage. Já não existem |
| Mockups/renders do BFApp a fingir capturas | Ou é captura real (B), ou é a UI conceptual com selo (C). Não há terceira via |
| Média para `/perguntas` | A página não tem espaço de média |
| Visual por cartão de preço | Há **1** produto, não 3 |
| Fotografia de atletas ou parceiros | Não há nenhum. **Não inventar prova social** |
| Qualquer estatística de eficácia | Não há dados. Não fabricar nenhum |
| Testemunhos com cara e nome | `/historias` são **situações**, não clientes. O produto já teve de remover testemunhos fabricados uma vez |

---

# RESUMO

| Categoria | Itens | Estado |
|---|---|---|
| A — vídeos de hero | 6, 101, 102 | por produzir — **pode começar já** |
| A — fotografias | 103 · 24, 25, 26, 27, 22, 17 · 50–55 · 60 (14) | por produzir — **pode começar já** |
| A — logo | LOGO-01 a 06 | por produzir — **pode começar já** |
| B — capturas do BFApp | 14 (UI-01 ×6, UI-02 ×3, UI-03 ×2, UI-04, UI-05, UI-06) | `BLOCKED(on BFApp real)` |
| C — UI conceptual | 14 ecrãs + exemplos | em produção no site com selo — sai com B |
| D — não produzir | ver tabela | — |

**Total a produzir: 37** (23 já · 14 depois do BFApp).

> O defeito da versão de 2026-09-25 (`/historias` a usar o número 6, que
> colidia com o hero da homepage) **já não existe**: a página reescrita usa
> 50–55 e 103.

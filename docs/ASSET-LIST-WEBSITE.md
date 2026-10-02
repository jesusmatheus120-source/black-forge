# ASSET LIST — todas as imagens e vídeos que o website precisa

**Atualizado:** 2026-10-02 (depois do QA da narrativa do coach)
**Branch:** `feat/narrativa-coach-bfapp`
**Âmbito:** só os espaços que **existem e são renderizados** no código hoje.
Cada item corresponde ao `numero` visível no selo do espaço reservado
(`FOTOGRAFIA · 24`, `VÍDEO · 6`…) e a uma entrada em `src/lib/assets.ts`.
A ficha de produção completa de cada espaço é o campo `descricao` desse
ficheiro — é o mesmo texto que aparece no ecrã.

**Nada nesta lista foi produzido. Nada deve ser escolhido de stock.**
Enquanto um espaço tiver `ficheiro: null`, o site mostra o espaço
reservado — e o deploy público está bloqueado (`launchGate.ts`, L10 e L11).

> **Substitui a versão de 2026-09-25.** Essa versão listava fichas da
> arquitetura anterior (IMG-20/21/23, IMG-30–33, IMG-14–16, IMG-40–42) que
> **já não existem em nenhuma página**. Não produzir nada contra esses ids.

**Como entra um asset:** muda-se uma linha em `src/lib/assets.ts`
(`ficheiro: null` → o caminho do ficheiro). Nenhuma página muda.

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

## 1. HEROS — vídeo (com fotografia como alternativa)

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

## 2. HOMEPAGE — capítulos

| Nº | Capítulo | Proporção · resolução | Sujeito | Espaço livre para | O que mostra |
|---|---|---|---|---|---|
| **24** | 02 · O coach | 16:9 · 2560×1440 / 1200×1500 (full-bleed) | terço ESQUERDO-centro | ecrã do coach (UI-01) à direita | Pessoa 30–45 em casa ao fim do dia, a olhar para o telemóvel **com ar de quem está a decidir** — não a fazer scroll |
| **25** | 03 · Treino › Em casa | 4:3 · 1800×1350 | ESQUERDA | ecrã do treino (UI-02) à direita | A treinar na sala, sem equipamento — agachamento ou prancha entre o sofá e a mesa |
| **26** | 03 · Treino › No parque | 4:3 · 1800×1350 | ESQUERDA | ecrã do treino à direita | Parque urbano português, banco ou barra baixa — step-up, flexão inclinada. Sem "street workout" |
| **27** | 03 · Treino › No ginásio | 4:3 · 1800×1350 | ESQUERDA | ecrã do treino à direita | Ginásio de bairro, numa máquina (leg press, remada). **Ginásio irreconhecível** |
| **22** | 04 · Alimentação | 4:3 · 1800×1350 | DIREITA | ecrã de alimentação (UI-03) à esquerda | Refeição simples numa cozinha real, telemóvel pousado ao lado. Comida caseira |
| **17** | Planos (homepage) | 21:9 · 1680×720 | livre | — | 1–2 pessoas pós-treino, satisfação contida. **Luz alta e clara** — vive na folha clara |

**25, 26 e 27 trocam entre si com as pills** (cross-fade): têm de funcionar
como um conjunto — mesma luz, mesmo enquadramento, sítios diferentes.

> O capítulo 05 · Registo, 06 · Progresso, 07 · Adaptação e 08 · Todos os
> dias **não levam fotografia** — mostram só ecrãs do BFApp (secção 4).

---

## 3. OUTRAS PÁGINAS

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

## 4. CAPTURAS REAIS DO BFAPP — 14

Substituem a UI conceptual (`landing/components/bfapp/EcrasBFApp.tsx`).
Registo em `src/lib/assets.ts` → `ECRAS_BFAPP`. **Obrigatórias antes do
lançamento público** (`launchGate.ts`, L10). Enquanto não existirem, cada
ecrã renderiza com o selo `UI-0x · CONCEITO`.

**Formato:** captura do ecrã real, **sem moldura de telemóvel** — a
moldura é do website. Fundo escuro nativo da app. PNG, 2×. **Sem dados de
utilizador real.** O conteúdo de cada captura deve corresponder ao que o
ecrã conceptual mostra hoje (é o que a copy à volta descreve).

| Id | Ecrã | Onde aparece |
|---|---|---|
| **UI-01** | Coach — "O que treino hoje?" | `/` › O coach |
| **UI-01-tempo** | Coach — "Hoje só tenho 30 minutos." | `/` › Adaptação |
| **UI-01-parque** | Coach — "Hoje estou no parque." | `/` › Adaptação · `/como-funciona` |
| **UI-01-equipamento** | Coach — "Estou fora e não tenho equipamento." | `/` › Adaptação |
| **UI-01-semana** | Coach — "Esta semana só consigo treinar 3 vezes." | `/` › Adaptação |
| **UI-01-limitacao** | Coach — "Ando com dores no ombro." | `/` › Adaptação |
| **UI-02-casa** | Treino de hoje — em casa | `/` › Treino, Registo · `/como-funciona` |
| **UI-02-parque** | Treino de hoje — no parque | `/` › Treino · `/como-funciona` |
| **UI-02-ginasio** | Treino de hoje — no ginásio | `/` › Treino |
| **UI-03-registo** | Alimentação — refeições registadas | `/` › Registo · `/como-funciona` |
| **UI-03-sugestao** | Alimentação — sugestão do coach | `/` › Alimentação · `/como-funciona` |
| **UI-04** | Progresso | `/` › Progresso |
| **UI-05** | Dashboard de treino | `/` › Registo · `/como-funciona` |
| **UI-06** | Dashboard de alimentação | `/` › Registo |

**UI-04 é a mais importante.** Não pode ser "Peso: 91 kg". Tem de
comunicar o percurso: início → agora → objetivo → o que mudou → quanto
falta → próxima ação.

**UI-02-ginasio depende do catálogo de ginásio** (`launchGate.ts`, L8 —
hoje o catálogo é só peso corporal).

---

## 5. LOGO — versões em falta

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

## 6. NÃO PRODUZIR

| Asset | Porquê |
|---|---|
| **40, 41, 42** (`PROCESSO_COMO_FUNCIONA` em `assets.ts`) | Ainda estão no registo, mas **nenhuma página os usa** desde a reescrita de `/como-funciona`. Registo morto — a remover |
| IMG-20, 21, 23, 30–33, 14–16 (lista antiga) | Pertenciam à arquitetura anterior da homepage. Já não existem |
| Visual por cartão de preço | Há **1** produto, não 3. Três visuais diferentes seriam inventados |
| Fotografia de atletas ou parceiros | Não há nenhum. **Não inventar prova social** |
| **Qualquer estatística de eficácia** | Não há dados. Não fabricar nenhum |
| Testemunhos com cara e nome | `/historias` são **situações**, não clientes. O produto já teve de remover testemunhos fabricados uma vez |

---

## 7. RESUMO

| Tipo | Quantidade | Números |
|---|---|---|
| Vídeos de hero (com poster) | **3** | 6, 101, 102 |
| Fotografias | **14** | 103 · 24, 25, 26, 27, 22, 17 · 50–55 · 60 |
| Capturas do BFApp | **14** | UI-01 (×6), UI-02 (×3), UI-03 (×2), UI-04, UI-05, UI-06 |
| Versões de logo | **6** | LOGO-01 a 06 |
| **Total a produzir** | **37** | |

Todos `WRITTEN` como espaço reservado em código; **nenhum produzido**.

> O defeito conhecido da versão anterior (`StoriesPage.tsx` a usar o
> número 6, que colidia com o hero da homepage) **já não existe**: a
> `/historias` reescrita usa 50–55 e 103.

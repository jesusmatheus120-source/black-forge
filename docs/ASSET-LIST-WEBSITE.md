# ASSET LIST — todas as imagens e vídeos que o website precisa

**Data:** 2026-09-25
**Âmbito:** todos os espaços reservados que **já existem em código**. Cada
item corresponde a um `numero` visível no ecrã do espaço reservado.
**Nada nesta lista foi produzido. Nada deve ser escolhido de stock.**

**Estado das páginas:** `/`, `/como-funciona` e `/planos` reconstruídas.
`/historias` e `/perguntas` ainda na arquitetura antiga — os seus assets
entram neste documento quando as fases 5 e 6 fecharem.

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
- Casa, rua, parque, cozinha, quarto, escritório

**Roupa**
- Roupa de todos os dias que serve para mexer
- **Sem marcas legíveis. Sem roupa técnica de desporto**

**EVITAR SEMPRE — se aparecer, o asset não serve**
- Torso nu · barra e discos · saco de boxe · argolas · corda
- Espelhos de ginásio · qualquer ginásio comercial identificável
- Qualquer objeto que nomeie **calistenia, militar ou boxe**
- Sorriso de stock · pose de vitória · celebração exagerada
- Suplementos · batidos · tupperware alinhado · food styling

**Formato de entrega**
- JPEG qualidade 85 ou WebP · sRGB · sem marca de água
- Nome do ficheiro = id do asset (`IMG-20.jpg`)

---

## 1. FOTOGRAFIAS

### IMG-06 · Hero da homepage
*(usar só se não houver VIDEO-01)*

| Campo | Valor |
|---|---|
| **Página / secção** | `/` · Hero, primeiro elemento |
| **Localização no código** | `lib/assets.ts` → `HERO_HOME` |
| **Objetivo narrativo** | Abrir com uma pessoa, não com um produto |
| **O que deve aparecer** | A pausa antes ou depois do esforço — a endireitar-se, a respirar, mãos na cintura |
| **Pessoa** | 1 adulto. **Produzir duas versões, homem e mulher** — decide-se vendo na página |
| **Idade** | 35–45. Tem de ser legível no rosto ou nas mãos |
| **Roupa** | T-shirt lisa, calças de treino ou jeans, ténis. Cores neutras |
| **Ambiente** | Sala de casa com janela aberta, parque de manhã, ou garagem arrumada |
| **Ação** | Nunca o pico do esforço. O antes ou o depois |
| **Pose / expressão** | Concentrada e cansada. **Nem sofrimento nem triunfo** |
| **Enquadramento** | Plano médio ou americano |
| **Posição do sujeito** | **Terço DIREITO** |
| **Espaço negativo** | **Os 45% da esquerda têm de ser superfície escura e lisa.** É onde assenta um título de 96px. Se falhar, o asset não serve |
| **Iluminação** | Uma fonte lateral. Sombras suaves e presentes |
| **Profundidade** | Fundo desfocado, f/2.8–f/4 |
| **Proporção** | **Duas produções, não um crop:** 16:9 (desktop) e 4:5 (mobile) |
| **Resolução** | 2560×1440 · 1200×1500 |
| **Movimento** | Nenhum no scroll. Sem parallax, sem zoom |
| **Obrigatório** | Espaço negativo escuro à esquerda · rosto parcialmente visível · luz natural |
| **Desktop** | Full-bleed, 86vh |
| **Mobile** | Full-bleed, 72vh, recorte vertical dedicado |

---

### IMG-20 · Momento Coach
| Campo | Valor |
|---|---|
| **Página / secção** | `/` · Momentos do produto, 1.º |
| **Objetivo** | Mostrar que o sistema se ajusta por conversa |
| **Pessoa / idade** | 1 adulto, 35–45 |
| **Ação** | Sentada em casa ao fim do dia, telemóvel na mão |
| **Expressão** | Concentrada e calma. Não preocupada |
| **Ambiente** | Sala ou cozinha, fim de tarde |
| **Enquadramento / posição** | Plano médio · **terço ESQUERDO** |
| **Espaço negativo** | Os 40% da direita livres — **a interface do BFApp entra por cima** |
| **Proporção / resolução** | 4:3 · 1800×1350 |
| **Evitar** | Roupa de treino, ginásio |
| **Desktop** | 7 de 12 colunas, UI sobreposta a transbordar −6% |
| **Mobile** | Largura total, UI logo abaixo |

### IMG-21 · Momento Treino
| Campo | Valor |
|---|---|
| **Página / secção** | `/` · Momentos, 2.º |
| **Objetivo** | O treino de hoje, já decidido |
| **Ação** | A meio de um treino em casa ou na rua. **Esforço genuíno, nunca no pico** |
| **Idade** | 30–45 |
| **Enquadramento / posição** | Corpo inteiro ou plano americano · **sujeito à DIREITA** |
| **Espaço negativo** | 35% à esquerda para a UI |
| **Proporção / resolução** | 4:3 · 1800×1350 |
| **Mobile** | Lado invertido — a UI desce para baixo |

### IMG-22 · Momento Alimentação
| Campo | Valor |
|---|---|
| **Página / secção** | `/` · Momentos, 3.º |
| **Objetivo** | O registo é simples e cabe no dia |
| **Ação** | A preparar ou a comer uma refeição simples |
| **Idade** | 30–50 |
| **Ambiente** | Cozinha real, luz de janela |
| **Enquadramento / posição** | Plano médio · **sujeito à ESQUERDA** |
| **Proporção / resolução** | 4:3 · 1800×1350 |
| **Obrigatório** | Comida caseira reconhecível |
| **Evitar** | Food styling, batidos, suplementos, tupperware alinhado |

### IMG-23 · Momento Progresso
| Campo | Valor |
|---|---|
| **Página / secção** | `/` · Momentos, 4.º |
| **Objetivo** | O percurso, não o resultado |
| **Ação** | Momento tranquilo em casa, depois de treinar |
| **Idade** | 40–50 |
| **Expressão** | Satisfeita e contida. **Nunca celebração** |
| **Enquadramento / posição** | Plano médio · **sujeito à DIREITA** |
| **Iluminação** | Natural suave |
| **Proporção / resolução** | 4:3 · 1800×1350 |

---

### IMG-30 a IMG-33 · Personas (homepage)

Comuns: **documental, vida real, NUNCA treino.** É esse o ponto — a secção
responde a *"consigo ver-me nesta situação?"*, não a *"que tipos de
utilizador existem?"*. Um terço inferior mais vazio (o título vive por
cima do cartão). Luz disponível, fim de dia ou manhã.

| ID | Persona | Pessoa / idade | Ação | Ambiente | Expressão | Proporção |
|---|---|---|---|---|---|---|
| **IMG-30** | O pai ocupado | 35–42 + criança pequena — **a criança nunca é o assunto** | A vestir a criança ou a arrumar a cozinha | Cozinha/sala, fim de tarde | Ocupada, **não irritada** | 4:5 · 1080×1350 |
| **IMG-31** | Já tentou muitas vezes | 30–38 | Sentada na beira da cama, ténis calçados, a olhar o telemóvel | Quarto, luz fraca | Duvidosa. **Nunca derrotada — sem cabeça nas mãos** | 1:1 · 1200×1200 |
| **IMG-32** | Passa o dia sentado | 40–50 | A endireitar-se na secretária, mão nas costas | Escritório ou mesa de casa | Desconforto. **Nunca encenação de dor** | 1:1 · 1200×1200 |
| **IMG-33** | Nunca gostou de ginásios | 28–35 | Passa à porta de um ginásio e segue em frente | Rua, fim de tarde, casaco | Indiferente, **não desdenhosa** | 4:5 · 1080×1350 |

**O conjunto dos quatro tem de ficar 2 homens / 2 mulheres.**
**IMG-33:** o ginásio ao fundo tem de ficar **irreconhecível** — f/2, nenhum logótipo real.

---

### IMG-14, IMG-15, IMG-16 · Folha clara "Porquê o Black Forge"

| Campo | Valor |
|---|---|
| **Página / secção** | `/` · dentro da `.folha-clara` |
| **Objetivo** | Vida real fora do ginásio — o produto cabe no dia que já existe |
| **⚠ Iluminação** | **Clara e alta.** São as únicas fotos do site com médias altas, porque vivem sobre `#F5F5F7`. Uma foto escura abre um buraco na folha |
| **Enquadramento** | Sujeito pode ocupar o centro — o texto está ao lado, não por cima |
| **Cantos** | Arredondados a 16px (feito em CSS) |
| **Proporção / resolução** | **1:1 · 1400×1400** |
| **Nota** | **IMG-15 pode partilhar sessão com IMG-31** — mesma pessoa, mesmo dia, enquadramentos diferentes. Poupa uma produção |

---

### IMG-17 · Planos
| Campo | Valor |
|---|---|
| **Página / secção** | `/` e `/planos` · dentro da folha clara de preços |
| **Objetivo** | O depois: alguém que já está do lado de dentro |
| **Pessoa** | 1–2 adultos, momento pós-treino relaxado |
| **Expressão** | Satisfação genuína e contida |
| **Iluminação** | **Alta** — vive sobre fundo claro |
| **Proporção / resolução** | 21:9 · 1680×720 |

---

### IMG-40, IMG-41, IMG-42 · Processo (`/como-funciona`)

| ID | Passo | Ação | Posição | Proporção |
|---|---|---|---|---|
| **IMG-40** | 01 Respondes | A responder ao questionário no telemóvel, sentada | ESQUERDA | 4:5 · 1200×1500 |
| **IMG-41** | 03 Treinas | A meio de um treino, esforço genuíno, nunca no pico | DIREITA | 4:5 · 1200×1500 |
| **IMG-42** | 04 Ajustas | 40–50 anos, a rever o plano ao fim do dia, **sinais de vida à volta — não é um estúdio** | ESQUERDA | 4:5 · 1200×1500 |

**IMG-40:** ecrã visível mas **ilegível**. Sem roupa de treino.
*(O passo 02 não leva fotografia — mostra o plano real gerado.)*

---

## 2. VÍDEOS

Comuns a todos: **mudos · em loop · sem cortes · câmara quase parada.**
Poster JPEG obrigatório (desktop e mobile). H.264 + WebM. **≤ 2,5 MB.**
Mesmas regras de enquadramento e espaço negativo da fotografia equivalente.

| ID | Onde | Duração | Movimento | Substitui |
|---|---|---|---|---|
| **VIDEO-01** | `/` Hero | 8–10 s | Respiração, peito a subir, mão a passar na testa. **Nada de repetições completas** | IMG-06 |
| **VIDEO-02** | `/como-funciona` Hero | 8–10 s | Alguém a pensar antes de responder. Um toque no ecrã, no máximo | IMG-101 |
| **VIDEO-03** | `/planos` Hero | 8–10 s | Duas ou três pessoas a caminhar e a falar, ao ar livre, descontraídas | IMG-102 |

**VIDEO-02 — o assunto tem de ser diferente do VIDEO-01.** A homepage é
sobre a *pessoa*; `/como-funciona` é sobre o *momento da decisão*: alguém
a responder, **nunca a treinar**. Sem roupa de treino, sem ginásio.

**VIDEO-03 — o único com mais de uma pessoa.** A home é sobre ti sozinho;
este é sobre pertencer.

> **Os três podem sair da mesma sessão de filmagem**, com enquadramentos
> e elencos diferentes. Vale a pena planear assim.

---

## 3. CAPTURAS REAIS DO BFAPP

Substituem a UI conceptual em `UIConceptualBFApp.tsx`.
**Obrigatórias antes do lançamento público.** Enquanto não existirem, os
quatro ecrãs renderizam com selo `Conceito` visível.

| ID | Ecrã | Substitui | O que tem de mostrar |
|---|---|---|---|
| **UI-01** | Coach | `UICoach` | Conversa real: pedido de ajuste + resposta do sistema |
| **UI-02** | Treino de hoje | `UITreino` | Sessão real com exercícios, séries e progresso semanal |
| **UI-03** | Registo alimentar | `UIAlimentacao` | Refeições registadas em linguagem normal |
| **UI-04** | Progresso | `UIProgresso` | **Peso atual · meta · quanto falta · ponto de partida · histórico** |

**Formato:** captura do ecrã real, **sem moldura de telemóvel** — a moldura
é do website. Fundo escuro nativo da app. PNG, 2× (`750×1624` @2x).
**Sem dados de utilizador real.**

**UI-04 é a mais importante.** Não pode ser "Peso: 91 kg". Tem de comunicar
o percurso: onde estavas → onde estás → quanto falta → próxima ação.

---

## 4. LOGO — versões em falta

O ficheiro atual (`public/images/black-forge-BF-logo.png`, 1536×1024,
916 KB) é um **render**: fundo preto gravado, glow, muito padding. Funciona
onde está porque todos os sítios têm fundo escuro, e o `LogoBF` recorta-o
por CSS sem tocar no ficheiro.

A folha de marca (`LogoTemplate.png`) mostra 7 variantes. **Nenhuma existe
como ficheiro isolado.** Em falta:

| ID | Versão | Para quê | Urgência |
|---|---|---|---|
| **LOGO-01** | Monograma, **fundo transparente**, SVG | Substituir o recorte por CSS | Alta |
| **LOGO-02** | Monograma **para fundos claros** (marca escura) | As duas folhas claras hoje **não podem levar logo** | Alta |
| **LOGO-03** | Lockup completo (monograma + "BLACK FORGE"), transparente | Rodapé e ecrãs de marca | Média |
| **LOGO-04** | Ícone da app, versão escura | PWA, favicon | Média |
| **LOGO-05** | Ícone da app, versão clara | PWA em tema claro | Baixa |
| **LOGO-06** | Favicon 32×32 e 180×180 | Separador do browser, iOS | Média |

---

## 5. ASSETS QUE **NÃO** DEVEM SER PRODUZIDOS

| Asset | Porquê |
|---|---|
| **IMG-12** — ecrã Coach como fotografia | **BLOQUEADO.** Só quando o coach existir. Não encomendar |
| Visual por cartão de preço | Temos **1** produto, não 3. Três visuais diferentes seriam inventados |
| Fotografia de atletas ou parceiros | Não temos nenhum. **Não inventar prova social** |
| **Qualquer estatística de eficácia** | O benchmark usa *"91 more minutes of weekly activity"*. **Não temos dados. Não fabricar nenhum** |
| Testemunhos com cara e nome | Este produto já teve de remover testemunhos fabricados uma vez |
| Assets de `/historias` | Ficha na Fase 5, quando a composição fechar |
| Asset opcional de `/perguntas` | Decidir na Fase 6 |
| Asset de autenticação | Fase 8 |

---

## 6. RESUMO

| Tipo | Quantidade | Estado |
|---|---|---|
| Fotografias com ficha fechada | **15** | IMG-06, 14-17, 20-23, 30-33, 40-42 |
| Vídeos | **3** | VIDEO-01 a 03 |
| Capturas do BFApp | **4** | UI-01 a 04 |
| Versões de logo | **6** | LOGO-01 a 06 |
| Bloqueados | **1** | IMG-12 |
| Por especificar (fases 5-8) | ~8 | `/historias`, `/perguntas`, auth |

---

## 7. DEFEITO CONHECIDO — a corrigir na Fase 5

`StoriesPage.tsx:305` usa `numero={6}`, que **colide com o hero da
homepage** (`HERO_HOME`, também 6). É resto da numeração antiga. A página
`/historias` ainda não foi reconstruída; a colisão resolve-se quando for.
**Não produzir nada contra o número 6 de `/historias`.**

# Análise: a nova visão do produto vs. o site que existe

**Data:** 2026-08-28
**Modo:** `AUDIT` + `BFPD` — zero alterações a ficheiros, exceto este.
**Base:** `main` em `7ee2897` (já com a reconciliação de copy mergeada).
**Objeto:** o texto de visão fornecido pelo dono ("O Black Forge deixou de ser 'um site que te dá um plano de treino'").
**Método:** leitura do texto contra as 1133 chaves de `messages/*.json`, contagem de hex e tipografia em `src/`, cálculo de rácios de contraste WCAG, e grep pelas funcionalidades que a visão implica.

---

## Resumo

O texto é a coisa mais convincente que li deste projeto. Descreve um produto com uma razão clara para existir, e resolve sozinho o problema que a auditoria de 28/08 identificou como central: dá ao Black Forge algo que não é "mais uma app de treinos".

Também é, quase palavra por palavra, o género de texto que passámos esta sessão inteira a remover do site. Está escrito em tempo presente sobre funcionalidades que têm **zero linhas de código**. Não pode ir para o site como está — não por burocracia, mas porque é exatamente o padrão que acabou de virar regra no `BF-EOS.md` há três commits.

Além disso, três coisas concretas:

1. **O tom de marca do site e o tom deste texto são de dois produtos emocionalmente diferentes.** O site é sargento. O texto é aliado atento. O texto está certo; o site é que tem de mudar.
2. **O texto contradiz-se a si próprio** ("Respondes ao questionário — como sempre" … "Sem formulários"). O questionário tem 18 passos e 34 campos. Se o coach é conversacional, o questionário é a primeira coisa que ele devia substituir.
3. **A cor de marca para texto secundário falha o contraste mínimo de acessibilidade**, em 243 sítios, num produto para 30+. Isto é anterior à visão e independente dela, mas é a correção com melhor relação custo/benefício de tudo o que encontrei.

---

## PARTE 1 — O texto contra o site

### 1.1 A hierarquia está invertida

No texto, **o coach é o produto**. O plano é o que acontece antes do coach entrar.

No site, depois da reconciliação de ontem, é o contrário: o plano é o herói, e o coach de IA é um dos três itens da lista "Em desenvolvimento", ao lado do registo alimentar e do dashboard.

Isso não foi um erro da reconciliação — era fielmente o que o código dizia. Mas se esta visão é a direção, a estrutura de `/planos` e do passo 18 está construída à volta da coisa errada. Não é copy: é a arquitetura da página.

**O que isto implica:** a secção "O que já funciona / Em desenvolvimento" que criei ontem passa a ser a estrutura errada. Se o coach é o produto, ele não pode ser um bullet cinzento com um ponto em vez de um visto.

### 1.2 Tom de voz — dois produtos diferentes

| O site diz | O texto diz |
|---|---|
| "Sem desculpas." | "Ele percebe, regista, responde." |
| "Disciplina forja resultados." | "não precisas de explicar nada duas vezes" |
| "A Missão Começa Agora." | "alguém a olhar para os teus dados" |
| "Calistenia & Estilo Militar" | "como falarias com um personal trainer no WhatsApp" |
| "Forja a mente." | "Falas, ele trata do resto." |

O site vende **exigência**. O texto vende **alívio de carga cognitiva**. São propostas de valor diferentes, dirigidas a estados emocionais diferentes.

E o texto está certo para o produto que descreve. Um coach que "percebe e regista" não combina com um site que grita "sem desculpas" — combina com um que diz "não tens de te lembrar de nada".

Ordem de grandeza da mudança: as palavras "disciplina", "militar", "missão", "forja", "superação" e "sem desculpas" aparecem em pelo menos **30 chaves de topo** (hero, footer, método, pilares, CTA final, `/como-funciona`, `/historias`). Não é uma reescrita de uma página — é uma reescrita de posicionamento.

**Não estou a dizer para deitar fora o registo militar.** Há uma versão que funciona: a disciplina é o *resultado* que o produto entrega, não o *tom* com que ele te fala. "Um sistema que te tira o esforço de decidir" é uma promessa de disciplina sem gritar contigo. `stories.profiles.noDisciplineClosing` já acerta nisto — *"Disciplina não é um traço de personalidade. É uma consequência de ter um sistema."* Essa frase é a ponte entre os dois tons, e já está escrita.

### 1.3 "Sem formulários" — a contradição dentro do próprio texto

O texto diz, com três parágrafos de distância:

> "Respondes ao questionário — como sempre"

> "Sem formulários, sem andar a pesar comida numa app."

O questionário atual tem **18 passos e 34 campos** (`TOTAL_STEPS = 18`, `types.ts`). É o maior formulário do produto, e é a primeira coisa que um visitante encontra.

Se o coach é conversacional e "já sabe o teu objetivo, o teu nível e as tuas limitações", há uma pergunta óbvia por responder: **porque é que ele não descobre isso a falar?**

A resposta honesta hoje é: porque o gerador de planos é um motor de regras e precisa dos campos preenchidos. Mas isso é uma limitação da implementação atual, não do produto que o texto descreve.

**Recomendação concreta:** reduzir o questionário aos campos que o motor de regras não consegue dispensar — objetivo, experiência, local, dias, duração, limitações. São **6**, não 18. O resto (água, obstáculo, tipo de corpo atual e desejado, áreas de foco, compromisso) é material de conversa, não de formulário. Isso encurta o funil e torna verdadeira a promessa de "sem formulários".

### 1.4 O único ponto de alinhamento total

> "Um preço, tudo incluído."

Isto **já está no site**, desde ontem: um produto, três periodicidades, sem escalões. É a única frase do texto que não exige mudar nada.

---

## PARTE 2 — Nome e marca

**"Black Forge"** — forja: moldar metal com força e calor. É unidirecional, impessoal e violento por definição. O metal não é ouvido; é batido até ceder.

O texto descreve o oposto: escuta, memória, adaptação a alguém.

**Não recomendo mudar o nome.** É caro, o domínio existe, e um nome forte tolera bem um posicionamento que evolui — "Nike" não quer dizer sapatilha. O nome não é o problema.

O problema é o que está **colado** ao nome:

| Elemento | Estado |
|---|---|
| `hero.tag` "Calistenia & Estilo Militar" | Define o produto pela modalidade e pela estética, não pelo benefício. Puxa forte para o lado errado. |
| `footer.tagline` "Disciplina forja resultados." | Duplica a metáfora do nome e reforça o tom de sargento. |
| Escalões "Recruta / Elite / Comando" | **Já removidos** ontem do produto — mas continuam vivos em `subscriptions.plan` e no dashboard do admin (H-1 na `AUDITORIA.md`). |
| Paleta ónix/brasa/dourado | Funciona nos dois posicionamentos. Não é o problema. |

A marca visual aguenta a mudança. É a **linguagem** à volta dela que não aguenta.

---

## PARTE 3 — Design e cores: o que está no código

### 3.1 A paleta declarada não é a paleta usada

A marca tem 5 cores. O código tem **89 valores hexadecimais distintos** em `src/`.

**O dourado existe em cinco versões:**

| Hex | Usos | Estado |
|---|---|---|
| `#D4A017` | **126** | Não é a cor da marca |
| `#D4A12A` | 50 | **É a cor oficial** |
| `#C9A84C` | 34 | Não é a cor da marca |
| `#E0B33A` | 8 | Hover |
| `#B88A12` | 4 | Active |

O dourado oficial é o **segundo** mais usado. O mais usado (`#D4A017`) não existe na paleta.

**O fundo existe em 18 versões:** `#050505`, `#050507`, `#060608`, `#07070A`, `#080808`, `#0A0A0C`, `#0B0B0B`, `#0B0B0D`, `#0B0B0E`, `#0C0C0E`, `#0E0E10`… O Ónix oficial (`#0E0E10`) é dos menos frequentes.

**O vermelho tem duas versões:** `#D62828` (oficial, 11 usos) e `#C8102E` (8 usos).

Os tokens existem e estão corretos em `globals.css` (`--color-onix`, `--color-brasa`, `--color-dourado`, `--color-branco-cinza`, `--color-aco`). O problema é que **37 ficheiros usam `style={{}}` com hex literais** em vez das classes.

Consequência prática: se um dia quiseres ajustar o dourado — e este posicionamento novo provavelmente pede uma paleta mais quente e menos metálica — tens de editar 89 valores à mão, sem garantia de os apanhar todos.

### 3.2 Tipografia

Barlow Condensed aparece em **27 de 161 componentes (17%)**. O resto herda a fonte de sistema. O `body` continua sem Barlow.

Numa marca cuja identidade visual assenta numa condensada forte, 83% da interface não a usa.

### 3.3 Contraste — o achado mais duro desta análise

Rácios WCAG calculados sobre o fundo Ónix (`#0E0E10`). O mínimo para texto normal é **4.5:1**.

| Cor | Rácio | Veredito | Usos |
|---|---|---|---|
| Branco cinza `#F4F2EC` | 17.23 : 1 | AA | — |
| Dourado `#D4A12A` | 8.20 : 1 | AA | — |
| `#9a9aa2` | 6.90 : 1 | AA | 11 |
| Brasa `#D62828` | 3.85 : 1 | só texto grande | 11 |
| `#6a6a70` | 3.59 : 1 | só texto grande | — |
| **Aço `#4A4A4D`** | **2.18 : 1** | **FALHA** | **243** (`text-aco`) + 32 inline |
| `#5A5A5D` | 2.81 : 1 | **FALHA** | 11 |
| `#3A3A3A` | **1.70 : 1** | **FALHA** | 7 |

**O Aço é a cor de marca designada para texto secundário no `CLAUDE.md`, e falha o mínimo por metade.** Está em 243 sítios.

Pior: `#3A3A3A`, a 1.70:1, é usado no paywall do passo 18 — no rótulo do período de cobrança e no texto da cadência. Ou seja, **a informação sobre quanto e de quantos em quantos meses vais pagar está escrita numa cor praticamente invisível**, no ecrã onde se pede o dinheiro.

O público declarado é **homens 30+**. A sensibilidade ao contraste começa a degradar-se nessa faixa. É o pior público possível para ter texto a 1.7:1.

**Nota, sem ser advogado:** o European Accessibility Act (Diretiva (UE) 2019/882) entrou em aplicação em junho de 2025 e cobre serviços de comércio eletrónico vendidos a consumidores. Vale confirmar com quem te tratar do enquadramento legal se um serviço de subscrição online cai no âmbito — se cair, isto deixa de ser boa prática e passa a requisito.

---

## PARTE 4 — O que a visão implica e não existe

Grep em `src/`:

| A visão precisa de | Ficheiros que existem |
|---|---|
| Interface de chat | **0** |
| Persistência de conversa | **0** |
| Registo de refeições | **0** |
| Streaming de respostas | **0** |
| Registo de peso longitudinal | 0 (13 ficheiros referem "peso", todos do questionário) |
| Integração Anthropic | **0** (as 5 ocorrências de "anthropic" são placeholders do admin e nomes de tipos) |

Tabelas na base de dados: 11 migrações, **nenhuma** para mensagens, refeições ou pesagens.

### O que é preciso construir, por ordem de dificuldade real

1. **Integração Anthropic + UI de chat com streaming.** Trabalho conhecido, dias. É a parte fácil.
2. **Persistência de conversa com contexto longo.** Tabela de mensagens, RLS, e uma estratégia para o contexto não crescer sem limite. Semanas.
3. **Parsing de linguagem natural para nutrição.** *"comi arroz com frango ao almoço"* → que quantidades? que macros? Isto é o item mais subestimado do texto inteiro. Sem base de dados nutricional e sem estimativa de porções, a análise que o texto promete não é possível. É a diferença entre um chat simpático e o produto descrito.
4. **A análise longitudinal.** *"estás a comer bem, mas só fazes duas refeições por dia — é por isso que a proteína não sobe."* Isto é o que realmente diferencia, e exige dados consistentes durante semanas, de um utilizador que não desistiu. É a última coisa a funcionar, não a primeira.

### A conta que ainda não foi feita

"Um preço, tudo incluído" + "chat 24/7". A **9,99 €/mês**, quantas mensagens com contexto longo é que isso paga, depois de IVA e da comissão do Stripe?

Não sei a resposta e não a invento. Mas é uma conta que tem de existir **antes** de a promessa ir para o site, porque "sem limites" é uma promessa que se paga por utilizador ativo. É o género de coisa que só dói quando o produto começa a resultar.

---

## PARTE 5 — Riscos que a visão levanta

### 5.1 O RGPD muda de escala, não de grau

**Hoje:** limitações físicas, num campo separado, com consentimento explícito. É pontual e delimitado — e a política corrigida ontem descreve-o corretamente.

**Com esta visão:** peso registado ao longo do tempo, alimentação diária, dores relatadas em conversa livre. Isso deixa de ser "um campo de categoria especial" e passa a ser **um perfil de saúde contínuo**.

Consequências concretas:
- A Política de Privacidade que acabámos de corrigir **não cobre isto**. Cobre o questionário.
- É preciso base legal e consentimento novos, específicos para o registo contínuo.
- Tratamento em larga escala de categorias especiais de dados aciona provavelmente a obrigação de **Avaliação de Impacto sobre a Proteção de Dados** (art. 35.º do RGPD). Isto é trabalho de quem te tratar do enquadramento legal, não meu.
- Os dados passam a ser enviados para a Anthropic — a política atual diz explicitamente *"Nenhum dado teu é hoje enviado a estes dois serviços"*. Isso deixa de ser verdade no dia em que o chat existir.

### 5.2 Aconselhamento nutricional

*"estás a comer bem, mas só fazes duas refeições por dia"* é orientação nutricional, não informação genérica.

Os Termos §8 já dizem que o conteúdo não substitui um profissional de saúde, e isso é necessário — mas não é obviamente suficiente para um sistema que analisa a alimentação de alguém e lhe diz o que mudar. Em Portugal, a nutrição é profissão regulada (Ordem dos Nutricionistas). Vale confirmar onde está a fronteira antes de construir, não depois.

### 5.3 Um detalhe pequeno do texto

O "hoje pesei **90,8**" é um exemplo concreto. Se este texto for para o site tal e qual, é um número específico numa página de marketing. Este projeto já teve de remover dados fabricados uma vez. Num exemplo de conversa fica claro que é ilustrativo — mas vale a pena ter cuidado com a moldura.

---

## PARTE 6 — O que corrigir, por ordem

### Agora, e independente da visão

1. **Contraste.** `text-aco` em 243 sítios a 2.18:1, e `#3A3A3A` a 1.70:1 no paywall. Escurecer o fundo não chega — o Aço tem de subir para pelo menos `#8A8A8F` (≈5.5:1). É uma alteração mecânica, mensurável, e o público é 30+. Melhor relação custo/benefício de tudo nesta análise.
2. **Consolidar dourado e fundos em tokens.** 5 dourados → 1, 18 fundos → 3. Sem isto, qualquer mudança futura de paleta é impraticável — e esta visão provavelmente pede uma.
3. **Barlow no `body`.** 17% → 100%, uma linha em `globals.css`, e depois remover as declarações inline redundantes.

> Estes três já estavam na auditoria de 28/07 como P2/P3 "corrigem-se depois do Stripe". O contraste **não é P3** — é uma falha de acessibilidade medida, não polimento. Mudo a minha própria recomendação anterior.

### Antes de escrever mais copy

4. **Decidir o posicionamento.** Sargento ou aliado? Não dá para ser os dois, e cada chave nova escrita antes dessa decisão é trabalho que se deita fora.
5. **Decidir o destino do questionário.** 18 passos ou 6? Muda o funil, a copy e a promessa de "sem formulários".

### Antes de construir o coach

6. Fazer a conta do custo por utilizador.
7. Falar com quem trata do enquadramento legal sobre categorias especiais e fronteira nutricional.
8. Só depois: Anthropic, chat, persistência.

---

## PARTE 7 — O que fazer com este texto

Ele não deve ir para o site como está. Mas seria um desperdício guardá-lo numa gaveta.

**Três usos legítimos, por ordem de utilidade:**

1. **Documento de direção interno.** É a coisa mais clara que existe sobre o que o Black Forge quer ser. Vale mais do que qualquer roadmap em bullets — deve viver no repositório e governar as decisões de produto.
2. **Landing de pré-lançamento com enquadramento explícito.** Com um título do género "É isto que estamos a construir" e datas ou estados, o texto funciona tal e qual, sem mentir. Serve para captar lista de espera e validar a proposta antes de investir meses a construí-la.
3. **Copy de produto** — **só depois de o coach estar `VERIFIED`**, e aí quase sem alterações, porque já está escrito no tom certo.

**O que ele não pode ser** é copy de produto hoje. Não por regra burocrática: porque descreve, em presente, exatamente as três funcionalidades que o site lista como "em desenvolvimento", e porque o primeiro cliente que pagar 9,99 € à procura desse coach não o vai encontrar. É a mesma falha dos testemunhos fabricados e do "IA Coach 24/7" — a terceira ocorrência do mesmo padrão neste projeto em dois meses.

---

## Estado

| Item | Estado |
|---|---|
| Análise do texto contra o site | `VERIFIED` — grep e cálculo sobre o código em `main` `7ee2897` |
| Contagens de cor, hex e tipografia | `VERIFIED` — medidas, não estimadas |
| Rácios de contraste | `VERIFIED` — calculados por fórmula WCAG 2.1 |
| Verificação visual das páginas | `NOT VERIFIED` — sem browser neste ambiente |
| Enquadramento legal (EAA, nutrição, DPIA) | `NOT VERIFIED` — sinalizado para revisão por quem trata disso; não sou advogado |
| Custo por utilizador do chat | `NOT VERIFIED` — conta por fazer |

**Nenhum ficheiro foi alterado nesta análise.**

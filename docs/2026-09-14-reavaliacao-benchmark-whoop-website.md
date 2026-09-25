# Reavaliação — o website está ao nível do WHOOP WEBSITE, ou só é um bom site de fitness?

**Data:** 2026-09-14
**Modo:** reavaliação exigente, com a hierarquia de benchmark que fixaste nesta sessão: **WHOOP WEBSITE = benchmark principal** para arquitetura, navegação, hero, hierarquia, sequência de secções, ritmo, composição, storytelling, apresentação de produto, imagens, densidade, pricing, CTAs, prova social, transições, sensação premium. **WHOOP APP** fica só como referência secundária para os mockups do produto futuro. **Zero alterações a canvas, código, copy ou documentos antigos nesta sessão.** O único artefacto é este ficheiro.
**Base:** `docs/2026-09-14-fase0-investigacao-bfapp-whoop.md` (secção B), `docs/2026-09-14-revisao-critica-bfapp.md`, `docs/2026-09-14-recomendacoes-storytelling-bfapp.md`, e nova investigação desta sessão (ver secção 2).

---

## 1. Resposta direta à tua pergunta de diagnóstico

> "Se compararmos este website diretamente com o WHOOP WEBSITE, estamos realmente a reproduzir o mesmo nível de experiência ou estamos apenas a fazer um bom website de fitness?"

**Resposta honesta: ainda é a segunda opção.** Não por falta de esforço nas duas peças que reconstruí na iteração anterior (a grelha de 4 painéis e o reveal com chamadas anotadas) — essas resolveram o problema que resolviam (deixar de parecer 3 cards iguais / 3 telemóveis em leque). O problema é maior do que essas duas peças: está na **arquitetura da página como um todo**, que nunca foi reconstruída secção a secção a partir do que o site real da WHOOP faz. Foi construída por instinto de "o que faria sentido para um site de fitness premium", com "WHOOP" a funcionar como vocabulário de qualidade, não como molde estrutural. É exatamente a diferença que apontaste na tua mensagem.

Três razões concretas, não uma impressão vaga:

1. **A arquitetura atual tem secções que a WHOOP não tem, e falta-lhe ritmo que a WHOOP tem.** A WHOOP vai de hero direto para uma grelha densa de prova (ver secção 3). O Black Forge intercala dois blocos explicativos por etapas ("Como funciona", "O método") antes de mostrar prova nenhuma do sistema. Isto pode ser uma divergência justificada (secção 5) — mas nunca foi tratada como decisão, foi herdada.
2. **Onde a WHOOP repete o CTA ao longo da página, o Black Forge tem um CTA por secção-âncora e mais nada.** A WHOOP varia "afirmação forte → prova → afirmação forte" com o mesmo apelo à ação a reaparecer — confirmado agora por três fontes independentes (secção 2). O Black Forge hoje só tem CTA no nav, no hero e no pricing.
3. **A densidade continua a ler-se como página de funcionalidades de SaaS, não como montra de produto de consumo.** Isto já estava escrito, sem rodeios, na tua própria revisão anterior (`revisao-critica-bfapp.md`, secção 5: *"um `box-shadow` genérico e cartões `border-radius:10px` são objetivamente o mesmo vocabulário visual de qualquer dashboard SaaS de 2024"*). As duas peças que refiz na iteração passada não resolvem isto — resolvem hierarquia interna dentro do mesmo vocabulário de cartão. O problema é o vocabulário em si, não o layout dentro dele.

Portanto: **ainda não aprovado**, como pediste que fosse a conclusão se a resposta fosse a segunda opção.

---

## 2. O que consegui verificar nesta sessão — e um facto que ficou contestado

Tentei aceder de novo a `whoop.com` diretamente e via proxy leitor (o mesmo método que funcionou parcialmente na Fase 0). Resultado:

- **Homepage e página de membership continuam bloqueadas** (403, mesmo via proxy) — não consegui melhorar o que a Fase 0 já tinha como `NÃO VERIFICADO` para densidade/proporção/imagem exatas da homepage real.
- **`/how-it-works` voltou a responder** (via proxy) e deu uma leitura nova e útil, mas é uma página de especificação de funcionalidades (Sleep, Healthspan, Hormonal Insights, Blood Pressure, ECG), não a homepage de marketing — 9 secções curtas, uma funcionalidade por bloco, **sem CTA repetido nenhum** (só uma instrução de interação no ECG). Isto é consistente com "compressão radical, claim curto por bloco", mas não substitui ver a homepage real.
- Encontrei e li por completo três artigos de terceiros com medições diretas: **925studios.co** (breakdown de design, separa explicitamente o site de marketing — refeito pela agência BASIC/DEPT em Next.js/Contentful — da app nativa), **norrly.io** (extração de paleta/tom do site de marketing) e **gomarble.ai** (análise de 250 anúncios pagos da WHOOP, não do site orgânico, mas com dados quantificados sobre CTA e ritmo criativo).

**Facto que ficou contestado, preciso da tua confirmação**: a Fase 0 (secção B, confirmada por duas fontes na altura) diz que **o site de marketing da WHOOP é claro** (fundo branco, texto preto, CTA azul-violeta `#4a53ff`) e só a app é escura. O norrly.io, agora, classifica o próprio site de marketing como **"Dark · Energetic"**, com preto na paleta extraída. Não consigo resolver esta contradição sem ver o site — e é uma contradição que interessa, porque a decisão já tomada de "o Black Forge é escuro porque o modelo é a app da WHOOP, não o site dela" (F2, reforçada na Fase 0, secção R item 4) **assume que o site da WHOOP é claro**. Se isso não for verdade, o fundamento dessa decisão muda, mesmo que a conclusão prática (Black Forge fica escuro) se mantenha por outras razões (marca, identidade, WCAG já feito).

**[DECISÃO TUA / PEDIDO CONCRETO]**: se te lembrares de como é o fundo de `whoop.com` (claro ou escuro), diz-me — ou envia-me 2-3 screenshots (homepage, membership, uma secção de meio de página) da próxima vez que abrires o site. Sem isso, qualquer afirmação minha sobre "tamanho de secção", "proporção imagem/texto" ou "quantidade de espaço negativo" da homepage real fica no mesmo nível de incerteza que já estava na Fase 0 — não quero fingir mais confiança do que tenho.

O resto desta análise (ritmo, repetição de CTA, estrutura de prova, disciplina de acento) **não depende** de resolver esta contradição — está corroborado por 3-4 fontes independentes e não é afetado pela cor de fundo.

---

## 3. O que está confirmado, por múltiplas fontes independentes, sobre o site da WHOOP

| Princípio | Evidência | Fonte(s) |
|---|---|---|
| Hero = headline + subheadline + **um único CTA**, nada mais | *"The wearable designed for lasting progress"* / *"WHOOP turns 24/7 health insights into personalized coaching..."* / CTA único "Join Now" | Fase 0 (fetch direto), confirmado por norrly.io |
| Depois do hero, vai direto para uma **grelha densa de blocos curtos** (claim + prova), não para secções explicativas por etapas | Homepage real: "valor core → grelha de 8 painéis de funcionalidades → CTA de produto → Advanced Labs → prova social → testemunhos → disclaimers" | Fase 0, fetch direto à homepage |
| O acento de cor é reservado a **um só elemento por ecrã**, sempre o CTA principal | *"On dark themes, reserve one bright accent for the primary CTA only"* | norrly.io — coincide exatamente com a Regra 1 já em vigor no Black Forge (`globals.css`) |
| O ritmo varia deliberadamente: **afirmação forte → prova → afirmação forte**, não um só tom constante | *"Vary section rhythm — big statement, then proof, then statement again"* | norrly.io |
| O CTA e a mensagem central **repetem-se ao longo da página/funil**, não aparecem uma vez só | Estrutura de anúncios: "capability statement → specific benefit → call-to-action", com tagline recorrente *"See where WHOOP can take you"* | gomarble.ai (250 anúncios, não é o site orgânico, mas confirma a disciplina de repetição que a marca aplica em todo o lado) |
| A prova nunca é estatística inventada — é qualitativa e ligada ao produto | *"ads are notably low on quantitative claims... emphasize qualitative outcomes"* | gomarble.ai — coincide com a regra dura do próprio Black Forge contra dados fabricados |
| Pricing por tier de hardware, coaching sempre incluído, nunca upsell de funcionalidade | 3 planos (One/Peak/Life, $199/$239/$359), todos com coaching incluído; a diferença é hardware/sensores, não acesso a funcionalidades de software | Fase 0 + pesquisa desta sessão (Lifestack, TrackerVS, sandiegojay) |
| Um score/decisão só, nunca gráfico cru como primeira camada | *"Recovery, Strain, Sleep... answer the only question that matters at 6 AM: 'How should I train today?'"* — tipografia do número âncora a ~72pt, texto de apoio pequeno de propósito | 925studios.co (nota: isto é sobre a **app**, referência secundária, mas o princípio de compressão é o mesmo que a Fase 0 já tinha confirmado para o site) |

**O que isto confirma que já está bem feito no Black Forge**: a disciplina "um acento por ecrã" e a regra "nunca dados fabricados" já existem e já batem, sozinhas, com o que a WHOOP faz — não precisam de ser inventadas, só mantidas.

**O que isto expõe como não feito**: a estrutura "grelha densa logo a seguir ao hero" e a repetição de CTA/mensagem ao longo da página. Nenhuma das duas existe hoje na arquitetura do Black Forge.

---

## 4. A pergunta aplicada secção a secção — WHOOP real vs. Black Forge hoje

Para cada secção, apliquei exatamente o teste que pediste: *"Se esta secção fosse do WHOOP WEBSITE, como seria apresentada?"* → *"Como traduzimos essa função para Black Forge/BFApp?"*

| Secção WHOOP (função real) | Como a WHOOP apresenta | Existe equivalente funcional no Black Forge hoje? | Veredicto |
|---|---|---|---|
| Hero — promessa + 1 CTA | Headline curta, subheadline de 1 frase, 1 botão | `Main.dc.html` — headline + subheadline + 1 CTA primário + 1 link secundário | **Já bate.** Já foi confirmado na iteração anterior (recomendação A, "não mexer") e continua correto |
| Grelha densa de prova (8 painéis, claim+prova cada) | Blocos pequenos, lado a lado, muitos ao mesmo tempo, densidade alta, é a secção mais extensa da página | `SistemaBFApp.dc.html` — mas com **4** painéis (correto, adaptado aos 4 estágios do loop, não copiado às cegas) numa caixa de ~960×700, dimensionada como um bloco de apoio a meio da página, não como o corpo principal denso e extenso que a grelha é na WHOOP | **Parcial.** A lógica interna (claim+prova, pesos variados) já foi corrigida na iteração passada; a escala/protagonismo da secção no conjunto da página ainda não foi tratada — continua a ler-se como "mais uma secção", não como o centro de gravidade da página |
| Revelação de produto (imagem de produto anotada com dados) | Uma imagem de produto real (dispositivo/dashboard), com 2-3 chamadas de dados sobrepostas | `BFAppReveal.dc.html` — ecrã de interface (não há hardware para fotografar), com chamadas ao lado | **Parcial, com divergência justificada.** Não há produto físico a fotografar — a tradução para "ecrã de interface anotado" é a correta dado o que o produto é. Falta decidir se este é o momento de maior investimento visual da página (na WHOOP, a imagem de produto é o elemento mais dominante da homepage a seguir ao hero) ou só mais um bloco do mesmo tamanho que os outros |
| CTA de produto (repetição a meio da página) | Reaparece o mesmo apelo à ação, não só no fim | **Não existe.** Nav tem CTA secundário, hero tem CTA primário, pricing tem CTA — nada a meio | **Em falta.** Candidato óbvio: depois do `BFAppReveal`, antes de Planos |
| Advanced Labs (funcionalidade premium extra, mostrada como showcase próprio) | Secção dedicada a uma capacidade mais profunda, reforça credibilidade/seriedade técnica | **Não existe equivalente.** O Black Forge tem "um preço, tudo incluído" — não há upsell nem funcionalidade extra a mostrar | **Divergência justificada, mas função por substituir.** Não precisamos de um upsell — mas a *função* (mostrar profundidade/seriedade técnica do sistema, não só a superfície bonita) ainda não tem equivalente nenhum na página. Candidato: mostrar o motor de regras real por trás do plano (já existe, `RuleBasedPlanGenerator`, é `VERIFIED`) como prova de seriedade técnica, não como upsell |
| Prova social (atletas de elite, testemunhos) | Nomes reconhecíveis + testemunhos comuns | **Corretamente ausente** — regra dura do projeto contra prova social fabricada, sem atletas nem testemunhos para mostrar | **Divergência correta, sem ação necessária** |
| Pricing (grelha de tiers, tudo incluído) | 3 tiers por hardware, coaching sempre incluído | `PlanosBFApp.dc.html` — 3 opções por período (mensal/trimestral/anual), preço único, tudo incluído | **Já bate.** A estrutura "um preço, tudo incluído, nunca upsell de funcionalidade" já é exatamente o princípio WHOOP |
| Disclaimers/rodapé | Avisos médicos, rodapé denso de marca | Rodapé Black Forge (não revisto nesta linha de trabalho) | Fora de âmbito desta reavaliação |

**Duas secções sem equivalente na WHOOP, que o Black Forge tem** — "Como funciona" (4 passos) e "O método" (4 pilares):

Estas não aparecem na tabela acima porque a WHOOP homepage não tem nada parecido — vai de hero direto para a grelha de prova. Isto **não significa automaticamente que devem ser cortadas**. A WHOOP pode dar-se a esse luxo porque, como a própria Fase 0 registou, *"a página assume que o visitante já sabe o problema"* — o público da WHOOP já é fisicamente ativo e já sabe o que quer. O público do Black Forge é explicitamente o oposto: "já tentou sozinho várias vezes e desistiu", "não quer que lhe gritem" — alguém que provavelmente **precisa** de um "como funciona" mais do que o visitante da WHOOP precisa.

Isto é exactamente a distinção que pediste para eu fazer — "arquitetura equivalente" não é "arquitetura idêntica". A recomendação aqui não é cortar estas duas secções por imitação cega da WHOOP. É **tratá-las como decisão consciente**, não como coisas que sobreviveram só porque já lá estavam — e considerar se as duas precisam mesmo de ser secções inteiras separadas, ou se cabem, comprimidas, dentro do ritmo "afirmação → prova → afirmação" que as fontes desta sessão confirmam ser o padrão real da WHOOP.

---

## 5. Arquitetura revista proposta (texto — não mexi no canvas)

Isto não é a arquitetura final — é a arquitetura corrigida à luz de tudo acima, para tu aprovares ou corrigires antes de eu voltar a tocar em qualquer mockup:

```
Nav — Black Forge
  ↓
Hero — promessa + 1 CTA (mantém-se, já bate com o benchmark)
  ↓
Como funciona — comprimido, tom "afirmação → prova", não formulário de 4 passos iguais
  (decisão consciente de manter, por causa do público; mas construído com o ritmo WHOOP, não como bloco explicativo neutro)
  ↓
O sistema — grelha de 4 painéis (já corrigida na iteração anterior), mas dimensionada
  para ser o CENTRO DE GRAVIDADE visual da página, não um bloco de apoio a meio
  ↓
CTA intermédio — repete a promessa central + apelo à ação (peça em falta, nova)
  ↓
BFApp — revelação do produto (já corrigida), com investimento visual equivalente
  ao que a WHOOP dá à imagem do dispositivo — o elemento mais forte da página a seguir ao hero
  ↓
Profundidade/seriedade técnica — mostra o motor de regras real como prova de rigor,
  não como upsell (equivalente funcional ao Advanced Labs, sem vender nada extra) — peça nova
  ↓
Planos — já bate com o benchmark (preço único, tudo incluído)
  ↓
Histórias / FAQ
  ↓
Rodapé — Black Forge
```

**O que mudou face à arquitetura da iteração anterior** (`Arquitetura.dc.html`): "O método" (4 pilares) fica absorvido/comprimido dentro de "Como funciona" em vez de ser uma secção própria — duas secções explicativas separadas é mais do que a densidade que o benchmark suporta; um CTA intermédio novo; uma secção nova de "profundidade técnica" a substituir a função (não a forma) do Advanced Labs; e uma nota explícita de que "O sistema" e "BFApp" precisam de ganhar peso visual/protagonismo na página, não só correção interna.

**[DECISÃO TUA]**: aprovas esta arquitetura revista (com ou sem ajustes), antes de eu voltar a mexer em qualquer artboard do canvas? Prefiro perder uma ronda a escrever isto do que gastar mais uma iteração de canvas em cima de uma arquitetura que ainda podes querer mudar — foi exactamente o erro que a tua mensagem apontou.

---

## 6. Sobre o levantamento de assets

Registei o pedido (secção da tua mensagem sobre imagens: função, narrativa, tipo de fotografia/render, pessoa, pose, cenário, iluminação, dimensões, etc.) mas **não o faço agora** — fica para o fim da fase de implementação, como pediste explicitamente ("no final da implementação, faz um levantamento completo"). Fazer isso agora, antes de a arquitetura de secções estar fechada, arriscaria descrever imagens para secções que ainda podem mudar de forma ou desaparecer.

---

## 7. Próximos passos

1. Resolves o facto contestado da secção 2 (claro vs. escuro no site real da WHOOP) — ou confirmas que não importa e seguimos com o Black Forge escuro por decisão de marca própria, independente do que a WHOOP faz.
2. Aprovas, corriges ou rejeitas a arquitetura revista da secção 5.
3. **Só depois** volto ao canvas — desta vez para dar às duas secções centrais ("O sistema", "BFApp") o peso visual de centro de gravidade que esta reavaliação diz que lhes falta, e para desenhar as duas peças novas (CTA intermédio, secção de profundidade técnica).
4. Implementação de código continua bloqueada até essa ronda de canvas ser aprovada — sem alteração ao que já estava combinado.

**Nenhum ficheiro de produto, nem o canvas, foi alterado nesta sessão.**

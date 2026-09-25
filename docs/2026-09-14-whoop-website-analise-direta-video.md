# WHOOP WEBSITE — análise direta a partir do vídeo real + arquitetura proposta para Black Forge

**Data:** 2026-09-14
**Modo:** investigação visual direta (sem artigos de terceiros) + proposta de arquitetura + levantamento de assets. **Zero alterações a canvas, código, copy ou documentos antigos.** O único artefacto é este ficheiro.
**Base:** o vídeo que enviaste — gravação de ecrã, mobile, 592×1280px, 30fps, ~60 segundos, do `whoop.com` real, em português.
**Método:** extraí 60 fotogramas do vídeo (1 por segundo, cobertura total dos 60s) com `ffmpeg` a correr localmente, e revi-os como imagens reais. Isto é observação direta do que gravaste — não é leitura de artigo, não é inferência de texto extraído. Onde o vídeo não é claro ou pode ser ruído do telemóvel (barra de estado, indicador de gravação, chrome do browser), digo-o explicitamente, para não misturar facto com suposição.

---

## 0. O que é ruído do telemóvel, não conteúdo do WHOOP (para não confundir na leitura abaixo)

- A barra vermelha "⏺ 18:2x" e os ícones de wifi/bateria no topo — barra de estado do telemóvel.
- A barra "whoop.com ↺ ⋯" com setas de avançar/recuar no fundo — chrome do browser mobile (Chrome/Safari), não o rodapé do site.
- Um pequeno círculo azul com um "✓" que aparece fixo a meio da coluna esquerda em praticamente todos os fotogramas — não consegui confirmar com certeza se é um selo de confiança do próprio WHOOP ou um ícone do gravador de ecrã/da app do telemóvel. **Não o tratei como facto do site.**
- Um popup "Não incomodar — Ativo" com um X — parece notificação do sistema operativo do telemóvel, não conteúdo da página.
- Em dois momentos, aparece o chrome do Safari a envolver a página (separador, barra de endereço) — sinal de que houve uma troca de app/aba durante a gravação, não uma secção do site.

O que sobra depois de filtrar isto é consistente e claro o suficiente para a análise que pediste.

---

## 1. A questão clara vs. escuro — resolvida por observação direta, com precisão que faltava

**Não é uma resposta binária, e é mais interessante do que "claro" ou "escuro".** O que observei directamente:

| Momento | Fundo | O que lá está |
|---|---|---|
| Hero | **Escuro** | Fotografia de produto (bandas/correias em still life), texto branco por cima |
| Secção parceria Natural Cycles | **Claro** (branco/creme) | Foto de mão a segurar telemóvel com ecrã de app, texto preto |
| "Cria melhores hábitos..." | **Escuro** | Foto de pessoa a correr em trilho, texto branco |
| Carrossel de casos de uso (dados sobre foto) | **Escuro** | Fotos de ação com overlay de dados por cima |
| Cartões de pricing (compactos e completos) | **Claro** (cartão branco/creme sobre fundo escuro) | Foto pequena do produto + checklist, texto preto dentro do cartão |
| "Começar gratuitamente" (trial) | **Claro** | Fundo branco, CTA azul |
| Prova social (atletas/testemunhos) | **Escuro** no cabeçalho, **cartões claros** por cima | Retratos de atletas + fotos de clientes, dentro de cartões brancos |
| "Feito para ser usado 24/7" | **Escuro**, quase preto | Macro/vídeo do dispositivo no pulso |
| Personalização de bracelete (LeatherLuxe...) | **Claro** | Fotografia editorial de mão/pulso, tom quente |
| "Porquê o WHOOP?" (tabs de diferenciação) | **Escuro** | Fotos de vida real (escritório em casa, cozinha) |
| Rodapé | **Escuro** | Texto branco, legal |

**O padrão real, não uma regra única**: a página é **escura por defeito**, e muda para **claro em dois tipos de momento muito específicos** — (1) quando é uma ação transacional/comercial (aderir a uma oferta de parceiro, começar um trial grátis, escolher um acessório para comprar) e (2) como um **dispositivo de cartão elevado** — pricing e testemunhos são sempre cartões claros pousados em cima do fundo escuro, nunca o inverso. A fotografia em si nunca é tratada a escuro — as pessoas e os ambientes aparecem sempre com luz natural e cor real, mesmo quando o fundo da secção à volta é preto.

**Tradução direta para o Black Forge, sem copiar a regra literalmente**: o site fica escuro por defeito (decisão de marca já tomada, mantém-se). Mas os momentos de "isto é uma ação, não uma história" — os cartões de planos, um eventual bloco de "começa grátis"/trial — ganham o mesmo tratamento de cartão claro elevado sobre o fundo escuro, em vez de serem só mais uma superfície `.superficie` cinzenta igual ao resto. Isto é uma peça nova de linguagem visual que ainda não existe no Black Forge — vale a pena adotá-la deliberadamente, não só nos mockups mas como regra.

**[DECISÃO TUA]**: aprovas introduzir "cartão claro elevado" como um segundo tipo de superfície (além das 3 escuras já existentes — fundo, superfície, superfície alta), reservado só para pricing e para o momento de conversão principal?

---

## 2. Arquitetura real observada — sequência completa

Ordem real, filtrando o menu (que o utilizador abriu manualmente durante a gravação — não é uma secção de scroll, trato-o à parte no fim):

```
Barra de promoção fixa (topo, persiste durante todo o scroll)
Nav fixo (logótipo + hamburger)
  ↓
HERO
  ↓
Parceria (Natural Cycles) + Hábitos personalizados  [par lado a lado/empilhado]
  ↓
"Perspetiva completa da tua saúde" → carrossel de casos de uso (foto + dados sobrepostos)
  ↓
Pricing compacto (carrossel One/Peak/Life) + "Começar gratuitamente" (trial)
  ↓
Prova social — atletas + testemunhos (carrossel misto, um vídeo)
  ↓
"Feito para ser usado 24/7" — macro/vídeo do dispositivo
  ↓
Personalização de bracelete/acessório (tabs, fotografia editorial)
  ↓
"Porquê o WHOOP?" — diferenciação por tabs → linha de comparação forte (bold, preto/branco)
  ↓
Pricing completo ("Assinaturas perfeitas para ti") + fotografia de contexto
  ↓
"Compara as funcionalidades" (tabela — o vídeo corta antes do corpo da tabela)
  ↓
Avisos legais/médicos
  ↓
Rodapé (colunas de links, captura de email, missão, copyright)

CTA "Aderir ao WHOOP" — fixo, sobrepõe TODO o scroll, do hero ao rodapé
```

**O facto mais importante que esta gravação traz, que a investigação por texto nunca teria dado**: **não é uma grelha densa de 8 painéis iguais.** É uma sequência de ~13 secções bastante diferentes entre si em formato — carrossel, tabs, cartão de pricing, bloco de tipografia pura, macro de produto — cada uma com fotografia grande e real a fazer trabalho estrutural, não decorativo. E há um **CTA fixo permanente**, não só repetido por secção — está sempre visível, do primeiro ao último pixel de scroll. Isto muda a recomendação que tinha feito antes com base em artigos (que apontava para "repetir o CTA a meio da página"); a WHOOP não repete o CTA a espaços — **nunca o esconde**.

**[DECISÃO TUA]**: aprovas um CTA fixo persistente (mobile, pelo menos) no Black Forge, em vez de um CTA intermédio pontual como tinha proposto no documento anterior?

---

## 3. Tabela secção-a-secção

| WHOOP WEBSITE | Função | Como é construído | Equivalente Black Forge | Decisão |
|---|---|---|---|---|
| **CTA fixo "Aderir ao WHOOP"** | Nunca deixar o visitante sem ação disponível | Pílula preta, fixa, sobre todo o scroll, sempre visível, independente da secção por baixo | Não existe hoje. Candidato a CTA fixo mobile no Black Forge, mesmo texto que o do hero ("Começar questionário") | **[DECISÃO TUA]**: adotar? |
| **Hero** | Promessa + prova de produto físico, sem explicar nada ainda | Fundo escuro, foto still-life do produto (correias), headline curta + subheadline de 1 frase + 1 CTA. Imagem domina o fundo, texto por cima com overlay para legibilidade | `Main.dc.html` já bate (headline+subhead+1 CTA) — falta só a imagem de fundo, que o Black Forge ainda não tem (é só cor sólida) | Manter estrutura; **[DECISÃO TUA]**: preparar espaço para imagem de fundo no hero (asset #1 abaixo)? |
| **Parceria + Hábitos** (par) | Mostrar valor imediato através de parceria + comportamento, ainda antes de "como funciona" | 2 blocos lado a lado (mobile: empilhados), um claro (parceria, foto de UI-em-mão) um escuro (hábitos, foto lifestyle), cada um com CTA próprio | Sem equivalente direto — o Black Forge não tem parceiros nem quer prometer "hábitos" sem o coach existir. **Divergência justificada**: esta função (prova de valor imediato, cedo) pode ser cumprida de outra forma — ver secção 4 | **[DECISÃO TUA]**: aceitar que esta secção não se traduz 1:1? |
| **Perspetiva completa + carrossel de casos de uso** | Provar profundidade de dados através de exemplos de vida real, não de specs | Fotografia de ação real (treino, gelo, pesos) com **dados sobrepostos diretamente na imagem** (pontos de pose, anéis de score) — não é UI ao lado da foto, é UI *sobre* a foto. Carrossel horizontal, paginação por pontos | Isto é a peça de imagem mais forte de toda a análise — ver asset #2. Sem hardware, o Black Forge não tem pose-tracking nem anéis de sensor, mas pode usar a mesma técnica com dados que já são reais (exercícios feitos, sets, tempo) sobrepostos numa foto de treino | **[DECISÃO TUA]**: adotar "dados sobre foto" como técnica central de `SistemaBFApp`/`BFAppReveal`? |
| **Pricing compacto (carrossel)** | Deixar experimentar o preço cedo, sem esperar pelo fim da página | Cartão claro, foto pequena do dispositivo + anel de score, checklist curto, 2 CTAs (primário preto + secundário contorno) | `PlanosBFApp.dc.html` já tem a lógica de "um preço, tudo incluído" — falta o cartão claro elevado e o par de CTAs (hoje só tem 1) | **[DECISÃO TUA]**: mover pricing para aparecer mais cedo na página (não só ao fundo)? |
| **"Começar gratuitamente" (trial)** | Reduzir fricção de entrada com oferta simples e isolada | Bloco claro autónomo, 1 frase, 1 CTA | O Black Forge já tem o equivalente estrutural — o próprio questionário gratuito. Não precisa de secção nova, mas pode ganhar um momento próprio de destaque, não só o botão do hero | Sem ação nova necessária — **manter** |
| **Prova social (atletas/testemunhos)** | Validação por terceiros reconhecíveis | Carrossel misto: retratos de atletas (estúdio, fundo neutro) + cartões de testemunho de clientes reais (foto+citação+nome+papel), um com vídeo | **Regra dura do projeto proíbe isto** — zero testemunhos fabricados, zero atletas. **Divergência correta, sem ação.** Se um dia houver testemunhos reais de utilizadores, é aqui que entrariam — não antes disso | Confirmar: **não construir esta secção agora** |
| **"Feito para ser usado 24/7"** | Mostrar o produto como objeto físico de qualidade, em detalhe extremo | Macro/vídeo full-bleed do dispositivo no pulso, quase preto, luz muito controlada, texto mínimo ao lado (2 bullets curtos) | Sem hardware físico, não há equivalente direto de "macro do dispositivo". Mas a função (mostrar seriedade técnica através de detalhe) pode passar para o motor de regras real — ver arquitetura proposta, secção 4 | **[DECISÃO TUA]**: aceitar a tradução via "profundidade técnica" em vez de imagem de produto? |
| **Personalização de bracelete** | Vender variação/customização como parte da experiência premium | Tabs de estilo, fotografia editorial (mão/pulso, tom quente, flores), fundo claro | Sem equivalente — o Black Forge não vende hardware nem variações físicas. **Sem ação, divergência correta** | Sem ação |
| **"Porquê o WHOOP?" (diferenciação por tabs)** | Argumentar por que este produto e não outro, sem parecer defensivo | Tabs (Minimalista/Abrangente/Personalizável/Sempre ligado/Orientado a objetivos), cada um com foto de vida real (não de ginásio — escritório, cozinha) + copy curta. Fecha com uma frase de contraste direto, tipografia pura, sem foto | **Esta é a secção que mais falta ao Black Forge.** Hoje "Como funciona"/"O método" explicam o produto; nenhuma secção argumenta *porque este método e não outro*. Candidato forte a secção nova | **[DECISÃO TUA]**: criar uma secção "Porquê o Black Forge" com a mesma lógica (tabs + foto de vida real, não de ginásio) + frase de fecho tipo "Uma app genérica dá-te uma lista. O Black Forge dá-te um plano que já sabe quem és"? |
| **Pricing completo** | Fechar a decisão de compra com contexto emocional antes do preço | Foto de contexto (pessoas reais, candid, a rir) acima dos cartões completos (mesma estrutura do pricing compacto, mais detalhe) | Reforça o ponto acima: `PlanosBFApp.dc.html` precisa de uma foto de contexto antes da grelha de preços — hoje vai direto ao preço, sem aquecer | **[DECISÃO TUA]**: adicionar foto de contexto antes do pricing final? Ver asset #6 |
| **"Compara as funcionalidades"** | Responder à objeção "qual escolher" com factos lado a lado | Tabela comparativa (corpo não capturado no vídeo) | Com um preço único, o Black Forge não tem tiers para comparar — mas pode ter uma tabela "o que está incluído hoje vs. o que chega com o coach", honesta sobre o que existe e o que não existe | **[DECISÃO TUA]**: vale a pena esta tabela de transparência, dado que já é uma prática forte do projeto (nunca fingir o que não existe)? |
| **Avisos legais/médicos** | Cobertura legal específica de claims de saúde | Texto denso, numerado, antes do rodapé | Equivalente já existe (centro legal PT/EN/ES) — sem ação nova | Sem ação |
| **Rodapé** | Navegação secundária + captura de email + missão da marca | 2 colunas de links, captura de email, wordmark + frase de missão, copyright, seletor de país/idioma | Fora do âmbito desta linha de trabalho (não foi tocado) | Sem ação |

---

## 4. Arquitetura proposta para a homepage do Black Forge

Esta já não parte da estrutura antiga — parte do que a WHOOP mostrou funcionar, com as divergências da tabela acima já aplicadas:

```
Nav — Black Forge
  ↓
HERO
  Mostra: promessa + 1 CTA, agora com imagem de fundo (asset #1)
  Porque existe: primeiro contacto, produto como objeto de confiança antes de explicar
  Referência WHOOP: hero — headline+subhead+1 CTA+foto de produto
  Equivalente BFApp: mesma copy já aprovada ("Deixa de decidir o que treinar"), + foto
  Objetivo de conversão: entrar no questionário
  ↓
COMO FUNCIONA (comprimido, tom afirmação→prova)
  Mostra: os 4 passos, mas cada um com prova visual pequena, não só texto
  Porque existe: o público do Black Forge precisa de mais explicação do que o da WHOOP
    (divergência justificada, já registada no doc anterior)
  Referência WHOOP: n/a direto — mas o ritmo "afirmação curta, não parágrafo" vem de lá
  Equivalente BFApp: manter os 4 passos existentes, cortar densidade de texto por passo
  Objetivo de conversão: reduzir ansiedade antes do questionário
  ↓
O SISTEMA (grelha de 4 painéis, já corrigida) — com técnica "dados sobre foto"
  Mostra: Contexto→Coach, Ação→Treino, Registo→Nutrição, Progresso
  Porque existe: prova de profundidade sem specs — o equivalente ao carrossel de casos de uso
  Referência WHOOP: carrossel de casos de uso (foto de ação + dado sobreposto)
  Equivalente BFApp: cada painel ganha uma foto de treino real com o dado sobreposto
    (não só UI de chat) — ver asset #2
  Objetivo de conversão: "isto entende a minha situação específica"
  ↓
PRICING (compacto, aparece cedo) — cartão claro elevado
  Mostra: preço único, tudo incluído, cartão claro sobre fundo escuro
  Porque existe: a WHOOP não esconde o preço até ao fim — reduz fricção de decisão
  Referência WHOOP: cartões de pricing compactos a meio da página
  Equivalente BFApp: versão condensada de `PlanosBFApp.dc.html`
  Objetivo de conversão: remover a objeção de preço cedo
  ↓
BFAPP — revelação do produto (já corrigida) + foto de contexto de treino real
  Mostra: o ecrã Coach + chamadas anotadas, com uma foto de pessoa a treinar como pano de fundo
  Porque existe: equivalente ao "Feito para ser usado 24/7" — mostrar o produto em uso real
  Referência WHOOP: macro do dispositivo em uso
  Equivalente BFApp: sem hardware, a "prova de uso real" é uma foto de treino genuína +
    o ecrã do coach a reagir a isso (ver asset #3)
  Objetivo de conversão: "isto existe para o meu dia a dia, não só no papel"
  ↓
PORQUÊ O BLACK FORGE (nova, tabs) — a secção que mais falta
  Mostra: diferenciação direta (porquê nós e não uma lista genérica de exercícios)
  Porque existe: a WHOOP nunca se explica sem se comparar — o Black Forge ainda não o faz
  Referência WHOOP: "Porquê o WHOOP?" tabs + frase de fecho contrastante
  Equivalente BFApp: 3 tabs (ex.: "Não é uma lista", "Adapta-se a ti", "Não repetes o que já disseste")
    cada uma com foto de vida real (não de ginásio) — ver asset #4
  Objetivo de conversão: fechar a última objeção antes do pricing final
  ↓
PLANOS (completo) — com foto de contexto antes da grelha
  Mostra: preço único, tudo incluído, com uma foto de pessoas reais antes do preço
  Porque existe: aquecer emocionalmente antes do número
  Referência WHOOP: foto de contexto antes do pricing completo
  Equivalente BFApp: `PlanosBFApp.dc.html` + foto (asset #6)
  Objetivo de conversão: conversão final
  ↓
HISTÓRIAS / FAQ
  ↓
Rodapé — Black Forge

CTA fixo "Começar questionário" — considerar para mobile, sobre todo o scroll
```

**O que foi cortado da arquitetura anterior**: "O método" (4 pilares) deixa de ser secção própria — absorvido dentro de "Como funciona", porque a WHOOP nunca dá dois blocos explicativos separados seguidos. **O que é novo**: "Porquê o Black Forge" (tabs de diferenciação) e o pricing a aparecer duas vezes (compacto cedo, completo ao fundo), ambos diretamente copiados da lógica observada, não assumidos.

---

## 5. Levantamento de assets — o que vais ter de fornecer/criar

Verifiquei a lista já existente (F2/F3, resumida na Fase 0 secção Q): 1 foto de grupo na landing, 4 fotografias sequenciais no `/como-funciona`, 1 foto de mãos/antebraços em `/histórias`. Essas seis já usam os números 1-6 na lista global de `ImagemEmFalta` (`docs/ESTADO-2026-09-13.md` §4). Nenhuma cobre o que se segue, que é tudo novo — os 5 conjuntos abaixo continuam **1 a 5**, mas mapeiam para **11 espaços concretos no código**, numerados **7 a 17** na mesma lista global, sem colisão com os 6 já existentes:

| Conjunto | Espaços concretos | Número global | Estado |
|---|---|---|---|
| Asset 1 — Hero | 1 foto | **#7** | Por produzir |
| Asset 2 — O sistema | 4 fotos (1 por painel) | **#8, #9, #10, #11** | Por produzir |
| Asset 3 — BFAppReveal | 2 espaços: ecrã "Coach" + fundo de contexto | **#12** (ecrã) + **#13** (fundo) | **#12 é captura futura — não produzir agora, só quando o coach existir de facto.** #13 é fotografia/vídeo real, pode ser produzido já |
| Asset 4 — Porquê o Black Forge | 3 fotos (1 por separador) | **#14, #15, #16** | Por produzir. #15 é o separador claro |
| Asset 5 — Planos completo | 1 foto | **#17** | Por produzir |

**5 conjuntos narrativos → 11 assets/espaços concretos.** Nunca há dúvida de quantos ficheiros produzir: são 10 fotografias/vídeos reais (#7-11, #13-17) mais 1 captura de interface bloqueada (#12).

### Asset 1 — Fundo do hero — `#7`

1. **Localização**: Landing, hero, fundo atrás do texto.
2. **Função narrativa**: Estabelecer seriedade e produto antes de qualquer explicação — o equivalente à foto still-life de correias da WHOOP, mas sem hardware para fotografar.
3. **Tipo de asset**: Fotografia de treino/fitness ou outro visual de produto — nunca still-life de objeto (o Black Forge não tem hardware).
4. **Pessoa(s)**: 1 pessoa, 30-45 anos aprox., corpo comum (não atlético de elite) — compatível com homens e mulheres (esta imagem específica pode ser de qualquer género; ao longo do conjunto de imagens da landing, ambos têm de aparecer). Tem de ser alguém em que o público de 25-50 anos que já desistiu se reveja.
5. **Ação/pose**: Esforço genuíno e visível — **mas a pose não pode ler como uma modalidade específica** (nada de posição de calistenia reconhecível tipo prancha/flexão, nada de estética militar, nada de boxe). Prefere um gesto mais genérico de esforço/foco (a meio de um movimento, a respirar fundo, a concentrar-se) a um exercício nomeável. Não é pose de catálogo a sorrir para a câmara.
6. **Ambiente**: Espaço neutro — casa ou ginásio simples, sem logótipos de marcas de equipamento visíveis, sem barra fixa nem equipamento que identifique a modalidade.
7. **Enquadramento**: Plano largo/médio, pessoa deslocada para um dos lados do frame (não centrada) — deixa espaço negativo do lado oposto para o texto do hero.
8. **Iluminação**: Natural ou difusa, contraste moderado — nunca estúdio brilhante nem dramática ao estilo boxe.
9. **Direção estética**: Realista, sério, sem filtro de "instagram fitness". Nunca excessivamente masculina — se a produção só permitir uma imagem, prefere-se uma que não exclua metade do público à entrada (o motivo exato por que o `atleta.png` antigo saiu). Nunca stock genérico reconhecível.
10. **Composição**: Espaço negativo generoso no lado onde o texto do hero cai (esquerda, hoje); a pessoa nunca tapa a área de leitura.
11. **Formato**: Full-bleed, proporção ~16:9 a 21:9 para desktop, recorte vertical dedicado para mobile (não o mesmo corte esticado).
12. **Incluir**: esforço genuíno, roupa comum (não equipamento técnico de competição).
13. **Evitar**: sorriso de stock-photo, ginásio comercial cheio de máquinas, iluminação de "boxing poster", rosto identificável em grande plano (preferível corpo/ação a retrato, para não parecer testemunho), qualquer pose ou equipamento que nomeie uma modalidade específica (calistenia, militar, boxe), qualquer coisa excessivamente masculina.
14. **Relação com WHOOP**: adapta o hero da WHOOP (produto como fundo, texto por cima) sem hardware — o "produto" do Black Forge é o próprio ato de treinar, nunca uma modalidade nomeada.
15. **Relação com Black Forge/BFApp**: primeira imagem que a pessoa vê; tem de comunicar "isto é para alguém como eu", não "atleta de elite" nem "isto é uma app de calistenia". Cumpre a regra atualizada do `CLAUDE.md` a 2026-09-14 — ver esse ficheiro, secção "O que é".

### Asset 2 — Fotos de treino com dado sobreposto (grelha "O sistema") — `#8, #9, #10, #11`

Precisas de **4 fotos**, uma por painel (Contexto/Coach, Ação/Treino, Registo/Nutrição, Progresso) — a técnica "dados sobre foto" só funciona se cada painel tiver a sua própria imagem, não a mesma reaproveitada.

1. **Localização**: Landing, secção "O sistema", um por painel da grelha de 4.
2. **Função narrativa**: Provar que o sistema reage a uma pessoa real, não só a uma interface — equivalente direto ao carrossel de casos de uso da WHOOP.
3. **Tipo de asset**: Fotografia de ação + composição de dado sobreposto (a foto é a base; o dado sobreposto é trabalho de UI a fazer depois, não parte da fotografia).
4. **Pessoa(s)**: Podem ser 4 pessoas diferentes (reforça diversidade de público 25-50, homens e mulheres) ou a mesma pessoa em 4 momentos — decisão tua; recomendo pessoas diferentes.
5. **Ação/pose**: Painel 1 (Coach): a olhar para o telemóvel a meio de um treino, pausa breve. Painel 2 (Treino): a meio de um exercício de calistenia. Painel 3 (Nutrição): a preparar/comer uma refeição simples. Painel 4 (Progresso): a terminar um treino, postura de esforço satisfeito, não pose de vitória exagerada.
6. **Ambiente**: Casa ou espaço de treino simples, consistente com o asset 1.
7. **Enquadramento**: Médio, com espaço negativo onde o dado (número/ring/bolha) vai ficar sobreposto — normalmente um canto ou zona de fundo desfocado, nunca sobre o rosto.
8. **Iluminação**: Consistente entre as 4 (mesma sessão fotográfica, se possível) para não parecerem 4 fontes diferentes.
9. **Direção estética**: Realista, ligeiramente mais "quente"/pessoal do que o hero — são momentos individuais, não a promessa geral.
10. **Composição**: Zona de baixo contraste onde o overlay de dado assenta sem competir com detalhe da foto.
11. **Formato**: Quadrado ou 4:5, pensado para caber nos painéis de tamanhos variados já desenhados no canvas.
12. **Incluir**: variedade de corpos, idades dentro de 25-50, pelo menos uma mulher e um homem no conjunto de 4.
13. **Evitar**: 4 fotos visualmente idênticas em enquadramento (perde-se a variação de peso visual que já foi pedida para os painéis).
14. **Relação com WHOOP**: adapta diretamente a técnica de pose-tracking/anel-sobre-foto do carrossel de casos de uso.
15. **Relação com Black Forge/BFApp**: os dados sobrepostos são sempre coisas reais que o sistema já faz (exercício do dia, registo, streak) — nunca um score sintético inventado.

### Asset 3 — `BFAppReveal` — `#12` (ecrã, bloqueado) + `#13` (fundo, produzir já)

**Dois espaços, não um.** O ecrã "Coach" (`#12`) é uma **captura de interface**, não uma fotografia — só existe quando o coach for real; **não encomendar nem produzir agora**, o espaço fica reservado e bloqueado, tal como já acontece com a imagem 3 da lista antiga (o plano semanal capturado da conta real). Só a ficha abaixo, do fundo de contexto (`#13`), é uma fotografia/vídeo real a produzir já.

1. **Localização**: Landing, secção de revelação do produto, como pano de fundo atrás/ao lado do ecrã Coach.
2. **Função narrativa**: Ancorar a interface a um momento de uso real — equivalente ao macro do dispositivo em uso.
3. **Tipo de asset**: Fotografia lifestyle, plano mais fechado que o asset 1.
4. **Pessoa(s)**: 1 pessoa, a segurar ou consultar o telemóvel a meio de um treino.
5. **Ação/pose**: Mão segura o telemóvel visivelmente, olhar no ecrã, corpo ainda em contexto de treino (não sentada num sofá).
6. **Ambiente**: Igual à linha dos outros assets.
7. **Enquadramento**: Fechado nas mãos/telemóvel + parte do torso, rosto pode ficar fora de quadro (evita depender de expressão).
8. **Iluminação**: Suave, foco no ecrã do telemóvel como ponto de luz relativo.
9. **Direção estética**: Íntimo, quase documental.
10. **Composição**: Espaço negativo do lado oposto ao ecrã do telemóvel real (`BFAppReveal` já tem o telemóvel mockup ao centro — esta foto entra como camada de fundo, desfocada, atrás dele).
11. **Formato**: Retrato, pensado para ficar desfocado atrás de um elemento em primeiro plano — não precisa de nitidez total.
12. **Incluir**: mão + telemóvel + contexto de treino visível.
13. **Evitar**: mostrar um ecrã de telemóvel real fotografado (fica sempre ilegível/desatualizado) — o ecrã fica em branco ou desfocado, o mockup real do Coach é sobreposto por cima em CSS.
14. **Relação com WHOOP**: adapta "macro do dispositivo em uso real" sem teres um dispositivo.
15. **Relação com Black Forge/BFApp**: mostra o telemóvel como ponte para o mundo real do treino, não como objeto isolado.

### Asset 4 — 3 fotos para "Porquê o Black Forge" (tabs) — `#14, #15, #16`

`#15` é a foto do separador "Adapta-se a ti", o único em tratamento claro (`.cartao-claro`) — a foto em si não muda por causa disso, só o fundo à sua volta no código.

1. **Localização**: Nova secção de diferenciação, uma foto por tab.
2. **Função narrativa**: Mostrar o produto a caber na vida real, fora do ginásio — equivalente às fotos de escritório/cozinha da WHOOP em "Porquê o WHOOP".
3. **Tipo de asset**: Fotografia lifestyle candid, **fora do contexto de treino** (é essa a função — mostrar que o sistema pensa na tua vida toda, não só no treino).
4. **Pessoa(s)**: 3 pessoas diferentes ou a mesma em 3 momentos do dia; recomendo diferentes para reforçar "és tu, seja quem fores".
5. **Ação/pose**: Tab 1 ("Não é uma lista"): a olhar o telemóvel com expressão de alívio/descontração, não de ginásio. Tab 2 ("Adapta-se a ti"): num momento de rotina comum (a preparar o pequeno-almoço, a sair de casa para o trabalho). Tab 3 ("Não repetes o que já disseste"): num momento de descanso/família, telemóvel pousado.
6. **Ambiente**: Casa, rua, trabalho — deliberadamente NÃO ginásio, para contrastar com o resto da página.
7. **Enquadramento**: Médio, candid, como se a foto não fosse posada.
8. **Iluminação**: Natural, doméstica ou de rua — evitar luz de estúdio aqui especificamente, quebra a sensação de "vida real".
9. **Direção estética**: Editorial discreto, não still de publicidade.
10. **Composição**: Espaço negativo lateral para a copy curta de cada tab.
11. **Formato**: 4:5 ou 1:1, consistente entre as 3.
12. **Incluir**: sinais de vida quotidiana comum (25-50 anos, família, trabalho, rotina).
13. **Evitar**: qualquer coisa que pareça ginásio ou equipamento desportivo — é precisamente o contraste que a secção vende.
14. **Relação com WHOOP**: adapta a lógica "o produto cabe no teu dia todo, não só no treino" sem copiar os cenários exatos (a WHOOP mostra escritório/cozinha porque o dispositivo se usa 24/7; o Black Forge adapta para "o método pensa em todo o teu dia", mesmo sem dispositivo).
15. **Relação com Black Forge/BFApp**: reforça "alívio de carga", não "exigência" — tom de voz da marca, sem gritar.

### Asset 5 — Fotografia de contexto para o pricing final — `#17`

1. **Localização**: Secção de Planos completa, acima da grelha de preços.
2. **Função narrativa**: Aquecer emocionalmente antes do número — equivalente à foto de duas pessoas a rir antes do pricing completo da WHOOP.
3. **Tipo de asset**: Fotografia lifestyle candid, 1-2 pessoas.
4. **Pessoa(s)**: 1 ou 2 pessoas, tom genuinamente satisfeito, não pose de "sucesso" exagerada — homem e mulher, ou duas mulheres, ou dois homens, todos dentro de 25-50.
5. **Ação/pose**: Momento pós-treino relaxado — a rir, a conversar, a beber água — não a levantar os braços em vitória.
6. **Ambiente**: Espaço de treino simples ou exterior.
7. **Enquadramento**: Médio, candid.
8. **Iluminação**: Natural, quente.
9. **Direção estética**: Genuíno, próximo, nunca "campanha publicitária".
10. **Composição**: Espaço negativo por cima ou ao lado para o heading da secção.
11. **Formato**: Full-width, proporção larga (16:9 ou mais larga).
12. **Incluir**: satisfação genuína, sem exagero.
13. **Evitar**: poses de "casal de catálogo", sorriso forçado para câmara.
14. **Relação com WHOOP**: adapta diretamente a foto de contexto antes do pricing completo.
15. **Relação com Black Forge/BFApp**: humaniza o momento do preço, sem prometer nada que o produto não entrega.

---

## 6. Decisões que preciso que aproves antes de voltar ao canvas

1. Cartão claro elevado como segunda linguagem visual (pricing/conversão), secção 1.
2. CTA fixo persistente no mobile, secção 2.
3. Aceitar as 3 divergências corretas sem ação (parceria cruzada, prova social de atletas, personalização de bracelete).
4. Cortar "O método" como secção própria, absorvido em "Como funciona".
5. Adicionar "Porquê o Black Forge" como secção nova (tabs de diferenciação).
6. Pricing a aparecer duas vezes (compacto cedo + completo ao fundo) em vez de uma só.
7. Tabela de transparência ("o que está incluído hoje vs. o que chega com o coach") em vez de tabela de comparação de tiers.
8. Os 5 assets especificados na secção 5 — todos novos, nenhum stock, nenhum escolhido por mim.

**Só depois de teres respondido a isto volto ao canvas** — desta vez para desenhar a arquitetura completa (não só as duas peças que já tinha corrigido), com os espaços de imagem reservados nos tamanhos e proporções acima, sem imagens finais nenhumas.

# Redesenho — FASE D: questionário e roleta

**Data:** 2026-09-12
**Modo:** `IMPLEMENTATION` → `HARDENING`
**Branch:** `feat/redesenho-nova-direcao`
**Commits:** `d100a55` (en/es da Fase C) · `49653b7` (Fase D)

---

## 1. Antes de mais: três marcadores vieram por preencher

A tua mensagem trazia `[o que aprovas, o que queres diferente]` e dois
`[apaga / mantém]`. Como disseste "avança", tratei o PT como aprovado e segui.

Nas duas pendências fiquei em **manter**, e a razão é a assimetria: apagar é a
única das duas opções que não se desfaz por si. `hero.title1/2/3`,
`hero.slogan1/2`, `HeroParticles.tsx` e `MethodCarousel.tsx` continuam no
repositório, sem uso. Diz uma palavra e saem na Fase E.

---

## 2. en/es da Fase C — verificado à máquina, não a olho

262 chaves traduzidas. O que foi confirmado por script, e não por leitura:

| Verificação | Resultado |
|---|---|
| Toda a chave alterada em `pt` tem alteração correspondente em `en` e `es` | **PASS** — 3 chaves aparecem como "não alteradas" em EN porque o inglês anterior já era a frase certa |
| Placeholders de interpolação (`{objetivo}`, `{dias}`, `{percent}`…) idênticos nos três idiomas, chave a chave | **PASS** |
| As palavras de `pricingPage.whyFail.highlight1-3` ocorrem mesmo nas linhas `l1`–`l8` de cada idioma | **PASS** nos três |
| Paridade estrutural, comprimento de arrays incluído | **PASS** |

A terceira verificação existe porque o destaque a dourado em `/planos` é feito
por correspondência de texto: traduzir "decisões" para "decisions" sem que a
palavra aparecesse nas linhas traduzidas teria apagado o efeito em silêncio,
sem erro nenhum.

---

## 3. Passo 17 — o `readinessScore` saiu

Era `compromisso × 0.5 + frequência × 0.5`, com `Math.min(97, Math.max(55, …))`.
O clamp era a parte desonesta: **nenhuma combinação de respostas produzia um
número mau**, e estava desenhado como mostrador, o que lhe dava ar de medição.

O que entrou no lugar:

**a) O plano real subiu ao topo.** O `QuizPlanTeaser` — dias, exercícios,
minutos, tudo contagens do plano que acabou de ser gerado no passo 16 —
deixou de ser o rodapé do ecrã e passou a ser a primeira coisa a seguir ao
título. A prosa desceu.

**b) Bloco novo: o que ficou de fora.** Conta quantos exercícios do catálogo
estão contraindicados pelas limitações declaradas.

A frase é cuidadosa de propósito: *"{count} dos {total} exercícios do catálogo
são incompatíveis com o que indicaste. Nenhum deles entra no teu plano."*

- Diz **catálogo**, não plano. O plano filtra também por local e por nível, por
  isso o número de exercícios que ele efetivamente largou é outro.
- O que é garantido é a segunda frase, e essa é absoluta: `avoid` é um filtro
  duro no gerador, sem exceções nem avisos.
- `none` e `other` não contam. O gerador também não consegue filtrar por eles
  — anunciar exclusões que não acontecem seria inventar.
- O bloco só aparece quando há mesmo alguma coisa para dizer.

**c) O bloco "potencial de evolução" saiu.** Cinco parágrafos
(`opportunityP1`–`P5`) idênticos para toda a gente. Era o caso mais claro do
problema que apontaste: duas pessoas com o mesmo objetivo liam o mesmo texto.

**d) Emojis → SVG.** Os seis ícones dos cartões de perfil (🎯 ⚡ 📅 📍 💪 🎖️)
passaram a ícones de linha da mesma família da landing.

### Chaves que ficaram sem uso no passo 17

12, todas com o texto antigo intacto nos três idiomas:
`readinessLabel` · `strengthLabel` · `strengthText` · `challengeLabel` ·
`challengeText` · `opportunityTitle` · `opportunityP1`–`P5` · `opportunityH1` ·
`opportunityH2`. Não as apaguei pela mesma razão das outras.

---

## 4. Passo 16 — a checklist passou a esperar pelo trabalho

**O que já era verdade:** a geração do plano corre mesmo durante este ecrã.
Isso nunca foi falso.

**O que era falso:** a checklist. Seis frases genéricas ("A criar
recomendações") em tempos fixos — 400, 1050, 1700, 2400, 3100, 4000 ms — e um
total de 5200 ms independentemente do que o servidor fizesse. Se o plano
demorasse 8 segundos, o ecrã avançava aos 5,2 e o passo 17 encontrava-o vazio.

Agora:

| Antes | Depois |
|---|---|
| 6 frases fixas iguais para toda a gente | Linhas construídas com os dados da pessoa: `Limitações registadas: Joelho`, `Disponibilidade: 4 dias de 40 minutos`, `Local de treino: Em casa — sem equipamento` |
| Último item aos 4000 ms, sempre | Último item só fica dourado quando `generatePlanAction()` volta mesmo |
| Total fixo de 5,2 s | Acaba quando o trabalho acaba. Plano rápido, cerimónia curta |
| Sem travão | Máximo de 12 s, e avança na mesma — o passo 17 sabe lidar com um plano ainda por gerar |

As linhas com guião estão escritas como **factos no momento em que aparecem**
("Limitações registadas", não "A excluir exercícios"), porque aparecem antes de
o servidor responder. Só a última fala do resultado.

Bónus: `"A preparar..."` estava **escrito à mão em português dentro do
componente**, fora do sistema de traduções. Passou a chave.

---

## 5. Achado que tens de decidir: duas perguntas não alimentam nada

Ao escrever os subtítulos fui verificar, pergunta a pergunta, o que cada
resposta faz. O gerador usa: objetivo, objetivo secundário, experiência, local,
dias, minutos, áreas de foco, limitações — e **obstáculos** (passo 13), que
escolhem os hábitos sugeridos (`HABITS_BY_OBSTACLE` em `generator.ts:280`).

Não usa:

| Passo | Campo | Onde acaba |
|---|---|---|
| 12 | `agua` | Guardado. Não chega ao gerador e **não aparece em `/conta`** |
| 14 | `compromisso` | Guardado. Alimentava o `readinessScore`, que agora não existe |

Também não usa `sexo`, `idade`, `corpoAtual` nem `corpoDesejado` — mas esses
três pelo menos aparecem no perfil em `/conta`.

**O que fiz:** os subtítulos deixaram de dar a entender que influenciam o plano.
O passo 12 diz *"Não influencia os exercícios do teu plano. Fica no teu
perfil."* e o 14 diz *"Não muda o plano. Ajuda-nos a perceber quem chega aqui."*

**O que não fiz, e é teu:** decidir o que fazer com eles. Recolher dados que
nada usa é o oposto da minimização do artigo 5.º, c) do RGPD — e o
`types.ts` do gerador já tem um comentário orgulhoso sobre não pedir o email
por essa mesma razão. Três saídas:

1. **Ligar** — o compromisso podia mudar o tom das mensagens, a água entra no
   registo alimentar quando existir.
2. **Mostrar** — pelo menos aparecerem no perfil em `/conta`, como os outros.
3. **Tirar** — reduz o questionário a 16 passos. Disseste para não mudar o
   número de passos sem perguntar, por isso **estou a perguntar**.

Não mexi na estrutura de dados nem no número de passos.

---

## 6. Roleta

### 6.1 Aparece demasiadas vezes — resolvido de vez

A causa-raiz maior já tinha sido corrigida no teu trabalho por commitar: o
`WheelAutoOpen` saiu do layout de locale (onde montava em **todas** as páginas)
e passou a `/conta`.

O que faltava: o "fechei isto" estava em `sessionStorage`, que morre quando se
fecha o separador. Na visita seguinte a roleta voltava a saltar à frente de
quem já tinha dito que não. **Passou a `localStorage`**, com `try/catch` para
janelas privadas.

Quem já rodou nem chega aqui — o `WheelAutoOpen` (servidor) não monta o
componente. Isto cobre só quem fechou sem rodar, e o cartão em `/conta` mantém
o acesso manual, por isso fechar nunca tranca o prémio.

> **Proposta, não feita:** a versão durável é uma coluna `wheel_dismissed_at`
> em `profiles`, para o estado seguir a conta entre browsers. Exige migração,
> que é ação tua. Fica registada no código como `[CONFIRMAR]`.

### 6.2 Não diz o que se pode ganhar

Os números nos segmentos já lá estavam (trabalho teu). Faltava dizê-lo **em
palavras, antes do botão**: *"Podes ganhar 5%, 10% ou 15%."* — e o mesmo no
cartão de `/conta`, para a antecipação começar antes de o modal abrir.

### 6.3 A revelação — era isto que faltava

Antes: a roda parava a seco e aparecia uma caixa pequena por baixo, sem
ligação nenhuma ao sítio onde tinha parado, e sem ação seguinte além do ✕.

Agora, pela régua do BFPD (*"alguém quereria gravar este momento?"*):

1. **Travagem com peso** — passa 5° do alvo e recua em 320 ms com uma curva
   diferente. Antes era uma curva única de 3,5 s.
2. **A fatia vencedora acende** — recorte em `conic-gradient` dourado por cima,
   dentro do disco que roda, com o resto a `brightness(0.45)` e os números não
   vencedores a 30% de opacidade. Percebe-se onde parou sem ler nada.
3. **Batida de silêncio de 320 ms** antes do número aparecer.
4. **O número em grande, em dourado** — é exatamente para isto que o dourado
   passou a servir na Fase B.
5. **Código com botão de copiar** e confirmação, com `try/catch` para quando
   não há clipboard.
6. **Uma ação seguinte, honesta** — "Ver os planos", e por cima a nota de que
   os pagamentos ainda não estão ligados. Não podia ser "Usar agora".
7. **`prefers-reduced-motion`** salta tudo — overshoot, recuo e batida.

Nada disto toca no servidor, nos pesos (`WHEEL_WEIGHTS`) ou na geração do
código.

---

## 7. Tom dos 18 passos

22 chaves, nos três idiomas. A regra: **cada subtítulo diz para que serve a
resposta.** É o antídoto para o sinal de fricção nº 11 do BFPD.

| Passo | Antes | Depois |
|---|---|---|
| 04 | "Sê honesto — só assim conseguimos ajudar-te." | "Não há resposta boa nem má. É só o ponto de partida." |
| 08 | "Sê realista — a consistência é mais importante que a intensidade." | "Diz o que tens, não o que gostavas de ter. É com isso que o plano conta." |
| 11 | "Isto permite-nos evitar exercícios que possam causar dor." | "O que indicares aqui sai do plano. Não é um aviso ao lado — é um filtro." |
| 14 | "Estás disposto a comprometer-te com o teu plano?" | "Como te sentes em relação a começar?" |
| progresso | "A construir o teu perfil" | "A perceber o teu ponto de partida" |

O 04 e o 08 pressupunham que ias mentir ou exagerar. O 14 era um juramento de
lealdade a um plano que ainda não tinhas visto.

---

## 8. Emojis

Saíram 31, de sete ficheiros: passos 3, 7, 10, 11, 13, 14 e os oito de
`/como-funciona`.

**Não os substituí por SVG nos cartões de opção.** Desenhar vinte e cinco
ícones de linha distintos — abdómen, peito, costas, glúteos, tornozelo — daria
ícones maus, e o rótulo já diz o que o ícone tentava dizer. Os que ficaram
eram de famílias visuais diferentes umas das outras (🫁 🔙 🍑 ao lado de 🎯 ⚡),
o que é o sinal de fricção nº 18 do BFPD.

Os quatro do passo 18 (`🔒 ↩️ 👁️ ⚡`) **foram** substituídos por ícones de linha,
porque ali carregam significado e são só quatro.

Restam `✓`, `✕` e `⚠` no admin e na FAQ: são glifos tipográficos, não emojis.

---

## 9. Gates

| Gate | Resultado |
|---|---|
| `npm run build` | **PASS** |
| `npx tsc --noEmit` | **PASS** |
| `npm run lint` | **13 erros — delta 0** |
| `node scripts/contraste.mjs` | **exit 0** |
| Paridade pt/en/es | **PASS — 1141** |

A paridade subiu de 1133 para 1141: +2 no passo 17 (`excludedTitle`,
`excludedWith`), +6 na roleta (`premios`, `ganhasteLabel`, `copiar`, `copiado`,
`verPlanos`, `notaPagamentos`), e o passo 16 trocou 6 itens por 5 mais a chave
`preparing`. Todas entraram nos três idiomas ao mesmo tempo.

**Teste de fumo**, com o servidor de produção a correr:

| Rota | `/pt` | `/pt/questionario` | `/pt/planos` | `/pt/historias` | `/pt/perguntas` | `/pt/como-funciona` | `/en` | `/es` |
|---|---|---|---|---|---|---|---|---|
| | 200 | 200 | 200 | 200 | 200 | 200 | 200 | 200 |

E confirmei no HTML servido que a copy nova sai mesmo ("Deixa de decidir",
"Um sistema, não força de vontade", "Mobilidade") e que a antiga desapareceu
("Calistenia & Estilo Militar", "Disciplina forja", "CRIAR O MEU PLANO": zero
ocorrências).

---

## 10. O que NÃO consegui verificar

Continuo sem browser. Nada do que se segue está `VERIFIED`:

1. **A revelação da roleta.** É a peça desta fase com mais risco: a fatia
   vencedora tem de acender **exatamente** no segmento onde o ponteiro parou.
   A matemática está certa no código, mas isto vê-se ou não se vê. É o
   primeiro sítio onde deves ir.
2. **O passo 16 com rede lenta.** Não consigo simular um servidor a demorar
   8 segundos. O travão dos 12 s existe para esse caso e nunca correu.
3. **O passo 17 sem plano gerado** (`teaser === null`) — o cartão desaparece e
   o ecrã fica só com o perfil e a prosa. Deve ficar bem, mas não vi.
4. **Os cartões de opção sem ícone**, em 6 passos. É a mudança visual mais
   visível desta fase.
5. **O questionário inteiro num telemóvel real.**

---

## 11. Estados

| Peça | Estado |
|---|---|
| en/es das 262 chaves da Fase C | `APPLIED` — verificado por script |
| Passo 17 sem `readinessScore` | `APPLIED` — compila e serve; aparência `NOT VERIFIED` |
| Passo 16 ligado ao trabalho real | `APPLIED` — caminho rápido exercitado no build; caminho lento `NOT VERIFIED` |
| Roleta: persistência do fecho | `APPLIED` |
| Roleta: revelação | `APPLIED` — `NOT VERIFIED`, e é o que mais precisa de olhos |
| Tom dos 18 passos | `APPLIED` |
| `wheel_dismissed_at` em `profiles` | **proposto, não escrito** — precisa de migração |
| Destino de `agua` e `compromisso` | `BLOCKED(on dono)` — §5 |
| 12 chaves órfãs do passo 17 + 5 da landing | `BLOCKED(on dono)` — apagar ou manter |

---

## 12. Falta a Fase E

1. O resto do site no sistema visual: `/como-funciona`, `/planos`,
   `/historias`, `/perguntas`, `/conta`, área legal, admin. Todas continuam
   com hex literais e as classes legadas (`.cta-primary`, `.scroll-indicator`).
2. Tirar `--color-onix` e as classes legadas do `globals.css` quando já
   ninguém as usar.
3. Fechar o **H-4** na `AUDITORIA.md` — de 77 hex para ~14 tokens, com o
   número final medido.
4. Varrimento final: cada superfície a contar a mesma história, e tudo o que é
   futuro marcado como futuro com os três sinais (`selo-futuro`,
   `bloco-futuro`, zero interatividade).
5. As decisões pendentes do §11.
6. Fotografia nova, se e quando existir — briefings na Fase A §6.3.

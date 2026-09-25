# Direção visual concreta — BFApp / Black Forge

**Data:** 2026-09-14
**Modo:** proposta conceptual, com mockups visuais de apoio. **Zero alterações a código, CSS, copy, traduções, imagens, rotas, documentos antigos.** Os únicos artefactos desta sessão são este ficheiro e o canvas de design publicado (link abaixo).
**Base:** proposta conceptual aprovada (`docs/2026-09-14-proposta-redesign-bfapp.md`) + o teu feedback de correção na mesma sessão.
**Canvas visual de apoio:** https://claude.ai/code/artifact/582acf02-0367-47c0-93b8-388ee53d7cae — 7 mockups conceptuais (arquitetura, identidade Black Forge, primeira aparição de "BFApp", pricing, e os três blocos Coach/Treino-Progresso/Nutrição). Referenciado ao longo deste documento; não é o desenho final, é a base de discussão que pediste para poder ver antes de decidir.

## Como ler este documento

**[FACTO]** verificado diretamente. **[RECOMENDAÇÃO]** proposta profissional, não decisão tomada. **[DECISÃO TUA]** pergunta concreta que só tu respondes.

---

## 0. Nota sobre o logótipo — como pediste

**[DECISÃO TUA, já registada]** Não escolhi entre A/B/C, não criei nenhuma alternativa de logótipo, e o mockup "Identidade" no canvas usa o `logo.png` real, exatamente como está hoje — não uma versão simplificada.

**[RECOMENDAÇÃO — como o resto do sistema fica preparado para a substituição futura]** Três decisões concretas nesta proposta garantem que o logótipo futuro entra por troca de ficheiro, sem mexer em estrutura:
1. **O ícone e o wordmark são elementos separados**, não uma imagem única fundida — no mockup "Identidade", `logo.png` é um `<img>` de tamanho fixo pequeno ao lado do texto "Black Forge" em Barlow Condensed. Trocar o ficheiro da imagem não obriga a tocar no texto, e vice-versa.
2. **Nenhum componente novo depende da forma ou das cores específicas do emblema atual** — os mockups de Coach/Treino/Nutrição não usam o logótipo em lado nenhum; só aparece no header (mockup "Identidade") e seria, no código, o mesmo `<Image src="/logo.png">` já usado hoje em 5 sítios. Substituir o ficheiro `public/logo.png` por um novo, com proporção semelhante, não implica alterações nos componentes.
3. **Nada nesta proposta amplia o logótipo** — mantém-se aos tamanhos pequenos já existentes (34-40px no header, 26px no rodapé). Isso significa que, quando o logótipo novo existir, herda automaticamente o mesmo tratamento, sem decisão de escala nova.

Fica registado como ação futura, sem prazo: quando forneceres o novo ficheiro, a substituição é `public/logo.png` → novo ficheiro, sem tocar em `Navbar.tsx`, `Footer.tsx`, `MobileNav.tsx` ou `AuthLayout.tsx`, exceto se as proporções do novo ficheiro forem muito diferentes (nesse caso, um ajuste de `width`/`height` de uma linha).

---

## 1. Arquitetura final recomendada do website — avaliação crítica, não adição mecânica

**[RECOMENDAÇÃO]** Apliquei o teste que pediste — "esta página conta a história do BFApp da melhor forma possível?" — a cada peça da landing atual, não só ao que faltava.

| Peça | Preservar / Evoluir / Substituir | O que temos | Problema | Proposta | Razão | Impacto |
|---|---|---|---|---|---|---|
| Hero (headline + CTA + plano real) | **Preservar** | Mostra output real do gerador, não maquete (`gerarPlanoExemplo()`) | Nenhum — é a melhor peça do site atual | Sem alterações | É a afirmação mais verificável que o produto tem | — |
| Como funciona (4 passos) | **Preservar** | Estrutura curta e clara | Nenhum | Sem alterações | Já resolve bem "como funciona" | — |
| O método (4 pilares) | **Preservar** | Pilares do treino | Nenhum | Sem alterações | Descreve conteúdo real, legitimamente | — |
| **Transição hero → resto da página** | **Evoluir** | A página salta de "aqui está o teu plano" (hero) direto para "como funciona" — não há nenhum momento que diga "isto é maior do que um plano" | A ambição "produto tecnológico premium" não é sustentada só por 3 secções curtas — a página é honesta, mas rasa | Inserir a secção "O sistema" (mockup `SistemaBFApp` no canvas) entre "Como funciona" e "O método" | É o primeiro sítio onde a promessa do BFApp (contexto acumulado, não resposta pontual) pode ser sentida, não só lida | Acrescenta profundidade sem tocar no que já funciona |
| **Fim da landing** (hoje: Método → Rodapé) | **Substituir** | A página termina em "O método" e salta para o rodapé — não há nenhuma antevisão do produto real | É o maior espaço em branco face à ambição de "vender a experiência", não só o plano | Bloco de pré-visualização BFApp (Coach + Treino/Progresso + Nutrição) antes do rodapé | É onde a landing atual mais se distancia da profundidade de storytelling da WHOOP | Muda o fim da página de "aqui está o método" para "é isto que vais ter" |
| Planos | **Evoluir** | Grelha de preços, sem menção ao que "desbloqueia" | Comunica preço, não valor futuro | Uma frase + selo indicando que coach/nutrição/progresso entram no mesmo preço (mockup `PlanosBFApp`) | Reforça "um preço, tudo incluído" com significado, não só número | Pequeno, sem tocar na estrutura de preços |
| Histórias, FAQ | **Preservar** | Sem fabricação de testemunhos, acordeão acessível | Nenhum identificado nesta análise | Sem alterações propostas | Fora do âmbito desta revisão | — |

**Conclusão**: a arquitetura final não é "landing atual + 2 secções coladas". É **hero → como funciona → [NOVO] o sistema → método → [NOVO] pré-visualização BFApp → planos [evoluído] → histórias → FAQ**. Duas inserções deliberadas no meio do percurso, não um apêndice no fim.

---

## 2. Hierarquia das secções — visão de conjunto

Ver mockup **Arquitetura.dc.html** no canvas — wireframe de baixa fidelidade com a ordem completa, marcando o que existe hoje (cinzento) e o que é novo (vermelho). Não é desenho final, é o esqueleto para validares a ordem antes de qualquer visual definitivo.

---

## 3. Como Black Forge e BFApp coexistem — mostrado, não só descrito

**[RECOMENDAÇÃO]** Estudei isto sem fechar a "BFApp só numa secção" por defeito, como pediste. A conclusão, mostrada nos mockups:

| Touchpoint | Mockup no canvas | O que mostra |
|---|---|---|
| Header/nav | `Main.dc.html` | Só "Black Forge" — logótipo + wordmark, sem "BFApp" |
| Hero | `Main.dc.html` | Só "Black Forge" — a frase central, sem segundo nome |
| Primeira aparição de "BFApp" | `SistemaBFApp.dc.html` | Eyebrow vermelho "BFApp" + selo "Conceito", no momento exato em que se fala do sistema completo, não da montra |
| CTAs | `Main.dc.html`, `PlanosBFApp.dc.html` | Continuam a descrever a ação ("Começar questionário", "Escolher plano") — nunca "Entrar no BFApp" |
| Pricing | `PlanosBFApp.dc.html` | "BFApp" nomeado como o que se desbloqueia, com selo "em construção" — não como acesso imediato |
| Mockups de produto | `Coach.dc.html`, `TreinoProgresso.dc.html`, `Nutricao.dc.html` | Cada um assinado por função ("Coach", "Progresso", "Nutrição"), não por "BFApp" repetido em cada ecrã — o nome do produto não precisa de estar em toda a superfície para o sistema ser percebido como coerente |

**[DECISÃO TUA]** Depois de veres os mockups: concordas com esta amplitude (aparece 2 vezes de forma central — sistema e pricing — mais 3 vezes como assinatura de contexto), ou queres mais ou menos presença?

---

## 4. Proposta visual para o logo A/B/C

**Não incluída nesta fase, por instrução tua.** O logótipo mantém-se exatamente como está (secção 0). Esta secção fica reservada para quando decidires avançar com essa evolução — nesse momento, retomo a comparação A/B/C com mockups reais, não só descrição.

---

## 5. Direção visual dos mockups — o nível WHOOP, adaptado

**[RECOMENDAÇÃO]** A investigação da Fase 0 identificou que a WHOOP nunca apresenta uma funcionalidade como lista de specs — apresenta-a como consequência visível de um dado real. Apliquei o mesmo princípio, três vezes, para evitar "três cartões genéricos com texto":

- **Coach**: não é uma caixa de chat vazia com texto de exemplo — é uma troca concreta que demonstra memória de contexto real (a limitação do ombro, vinda do questionário, a impedir um exercício específico). É a prova em ação, não uma descrição da funcionalidade.
- **Treino/Progresso**: não é um "score" inventado (evitei deliberadamente qualquer coisa tipo "Recovery 87%", que seria fabricar um dado que o produto não tem forma de medir) — é uma contagem simples e honesta (4/5 treinos, 7 quadrados de consistência), ao estilo `.display-numero` já usado no hero real.
- **Nutrição**: não finge análise nutricional (calorias, macros) — mostra só registo, porque é isso que o produto pode honestamente prometer sem cruzar a fronteira legal identificada na Fase 0.

Isto é o "nível WHOOP" adaptado: não é imitar os anéis de dados da WHOOP (que dependem de sensores que o BFApp não tem) — é copiar o **princípio** de que cada ecrã prova uma coisa concreta, não decora um conceito abstrato.

---

## 6. Exemplos conceptuais — Coach, Treino/Progresso, Nutrição

Ver `Coach.dc.html`, `TreinoProgresso.dc.html`, `Nutricao.dc.html` no canvas. Os três seguem a mesma disciplina:
- Etiqueta "Conceito" sempre visível, sempre no mesmo sítio (canto superior direito do ecrã).
- Sem barra de estado iOS falsa nem teclado falso (o ecrã é só o conteúdo da app).
- Cores só das que já existem no produto — nenhuma cor nova.
- Copy ilustrativa, claramente de exemplo (a mesma disciplina do plano real do hero — "Peito & Tríceps, 4 exercícios, 32 min" é o tipo de frase que o motor de regras já produz hoje, não uma invenção fora do que o sistema sabe fazer).

**O sistema como percebido, não como diagrama** (o teu ponto 4): em vez de um fluxograma técnico com 8 nós rotulados, o mockup `SistemaBFApp.dc.html` mostra uma sequência de 3 quadros ligados por setas simples — "dizes → fica → conta" — que qualquer visitante lê em cinco segundos sem precisar de perceber "arquitetura de loop". A ideia "o sistema fica mais útil com mais contexto" está implícita na segunda caixa ("não precisas de repetir a próxima vez"), não explicada em texto técnico.

---

## 7. Tratamento de imagens e placeholders — protocolo de assets

**[RECOMENDAÇÃO]** Segui exatamente o que pediste: analisei primeiro se algo já existente serve, só depois de concluir que não, ou que é preciso algo novo, é que o registo abaixo.

### O que já estava definido (F2/F3) e continua válido — não repito aqui a especificação completa

As 6 fotografias/capturas já especificadas em `docs/ESTADO-2026-09-13.md` §4 (a imagem de grupo na landing, as 4 sequenciais em `/como-funciona`, a de `/historias`) **não mudam com esta proposta** — nenhuma das secções novas (Sistema, Pré-visualização BFApp) as substitui ou compete com elas.

### Assets novos necessários para esta proposta

**Nenhum.** Os três mockups de Coach/Treino/Progresso/Nutrição são interface conceptual, não fotografia — construí-os eu próprio como parte da proposta aprovada (canvas publicado), exatamente como a tua instrução previa ("para mockups conceptuais da BFApp, podes criar a própria interface conceptual"). Não há fotografia, vídeo, nem nenhum outro asset externo em falta para as peças desta fase.

**[DECISÃO TUA]** Se, ao rever os mockups, sentires falta de uma fotografia real nalguma das novas secções (por exemplo, uma pessoa a olhar para o telemóvel ao lado do mockup do Coach, para humanizar a apresentação), diz-me — nesse caso registo aqui a especificação completa (localização, tipo, proporção, enquadramento, ambiente, iluminação, o que incluir/evitar) antes de avançar, e não escolho a imagem por iniciativa própria.

---

## 8. Proposta para o questionário

**[RECOMENDAÇÃO]** Sem alteração à decisão de manter os 17 passos. A melhoria é de framing:
- Uma frase curta perto do início: **"É aqui que o Black Forge começa a conhecer-te"** — não uma pergunta nova, um contexto.
- No passo de análise (onde o motor de regras já corre de verdade), uma linha que confirme que a informação fica guardada — verdade hoje, não promessa.
- Nenhuma pergunta nova, nenhuma reestruturação de campos.

Não construí um mockup específico para isto — é uma mudança de copy pontual sobre uma estrutura que já existe e já está visualmente correta (`max-w-lg`, tipografia consistente), não justifica um mockup novo.

---

## 9. Sistema visual final

**[FACTO + RECOMENDAÇÃO]** Confirmado ao construir os mockups, usando os valores reais de `src/app/globals.css`:

| Token | Valor usado nos mockups | Fonte |
|---|---|---|
| Fundo | `#0A0A0C` | `--color-fundo` |
| Superfície | `#121216` | `--color-superficie` |
| Superfície alta | `#1B1B21` | `--color-superficie-alta` |
| Texto principal | `#F4F2EC` | `--color-branco-cinza` |
| Texto secundário | `#9A9AA2` / `#8A8A8F` | `--color-aco-claro` / `--color-aco` |
| Ação (um por ecrã) | `#D62828` | `--color-brasa` |
| Confirmação | `#22C55E` | `--color-verde` |
| Tipografia de marca/números | Barlow Condensed 700 | `.display-*` |
| Tipografia de corpo | Barlow | `body` |
| Raio de superfícies | 10px | `--radius-superficie` |

**Nenhum token novo foi necessário.** Os mockups couberam inteiramente no sistema já existente — o que confirma, na prática, a conclusão da Fase 0 de que o sistema de cor/tipografia da F2/F3 está bem fundamentado e não precisa de expansão para suportar os novos ecrãs. A única adição pequena, ainda por formalizar em `globals.css` quando isto for para código: uma classe para a "bolha" de mensagem do utilizador no chat (`border-radius` assimétrico), que não existe hoje porque não havia chat nenhum a desenhar.

---

## 10. O que fica da F2/F3

- As 4 regras de cor/densidade (Regra 1-4).
- A escala tipográfica (`.display-hero/-pagina/-secao/-cartao/-numero/-ordinal`).
- O hero atual, tal como está.
- `.superficie`, `.selo-futuro`, `.bloco-futuro` — reutilizados nos mockups sem alteração.
- A estrutura de `/como-funciona`, `/planos` (preços), `/historias`, `/perguntas`.
- O questionário (17 passos, estrutura).
- O logótipo, exatamente como está (secção 0).

## 11. O que muda

- A landing ganha duas secções novas a meio do percurso (não no fim, coladas) — ver secção 1.
- `/planos` ganha uma frase e um selo a ligar o preço ao BFApp — sem tocar nos valores.
- O questionário ganha framing narrativo pontual — sem tocar na estrutura.

## 12. O que é completamente novo

- O nome "BFApp" e a arquitetura de onde aparece (secção 3).
- A secção "O sistema" (storyboard de 3 quadros).
- Os três mockups de produto (Coach, Treino/Progresso, Nutrição).
- Nenhum token visual novo — ver secção 9.

---

## Comparação BFApp vs. chat genérico vs. plano comprado — versão revista

**[RECOMENDAÇÃO, corrigida conforme pediste]** Sem tratar o ChatGPT como adversário, sem afirmações absolutas sobre o que ele faz ou deixa de fazer:

> **Um chat genérico responde à pergunta.**
> **Um plano comprado entrega um plano.**
> **O BFApp conhece o teu contexto e usa-o para orientar o que fazer a seguir.**

A diferença não é "o outro é pior" — é **especialização + contexto estruturado + integração com treino e progresso + aplicação consistente desse contexto**, ao longo do tempo, num único sistema. É essa frase, e não uma comparação de funcionalidades, que deve aparecer em qualquer copy futura sobre isto.

---

## Próximos passos

Esta proposta não implementa nada. Se aprovares (com ou sem correções):
1. Resolvemos as perguntas em aberto (secções 3 e 7).
2. Só depois desenho o detalhe de copy/visual definitivo — ainda sem código.
3. **Só depois de aprovares essa direção final** atualizo os documentos antigos (`docs/2026-08-29-decisoes-visao-coach.md`, `docs/ESTADO-2026-09-13.md`, `CLAUDE.md`).
4. Implementação de código só depois disso — e, nessa fase, qualquer asset em falta segue o protocolo da secção 7: nunca escolhido por mim, sempre especificado para tu forneceres.

**Nenhum ficheiro de produto foi alterado nesta sessão.**

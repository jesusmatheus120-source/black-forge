# Decisões sobre a visão do coach — registo

**Data:** 2026-08-29
**Modo:** `AUDIT` — zero alterações a código.
**Origem:** `docs/2026-08-28-analise-visao-coach.md` e as respostas do dono a 2026-08-29.
**Base:** `main` em `7ee2897`.

Este ficheiro regista decisões tomadas, para não serem redescobertas. Não é um plano de implementação.

---

## Decisão 0 — O texto de visão não vai para o site

É **direção de produto, não copy**. Descreve em tempo presente três funcionalidades com zero linhas de código, o que contraria a regra que entrou no `BF-EOS.md` a 28/08.

Uso legítimo: documento interno de direção, e mais tarde — quando o coach estiver `VERIFIED` — copy de produto quase sem alterações, porque já está escrito no tom certo.

---

## Decisão 1 — A economia está fechada

Validada pelo dono. **Não é preciso refazer esta conta.**

| Item | Valor |
|---|---|
| Preço | 9,99 € (mensal) |
| Líquido após Stripe web | 9,52 € |
| Custo de API — utilizador médio | 1–2 €/mês |
| Custo de API — utilizador pesado | 4–5 €/mês |
| Margem | ~80% |

**Arquitetura de modelos:** Haiku para registo de refeições, Sonnet para conversa e análise, com *prompt caching*.
**Política:** chat sem limite anunciado, com travão para uso anómalo.
**Preçário final:** 9,99 / 26,99 / 89,99 € — igual ao que já está em `main`, portanto **nada a mudar**.

> A única pergunta em aberto da análise de 28/08 era esta, e está respondida. O risco que eu tinha levantado ("sem limites paga-se por utilizador ativo") está coberto pelo travão de uso anómalo.

---

## Decisão 2 — Contraste passa a prioritário

Reclassificado de P3 para prioritário. **Tarefa #1 aberta.**

Condições impostas pelo dono:
1. Levantamento completo dos rácios **antes** de mexer → `docs/2026-08-29-contraste-levantamento.md`, feito.
2. Correção **nos tokens**, não ficheiro a ficheiro.

Resultado medido: 40 cores de texto, 883 usos. **20 cores a corrigir, 379 usos.** A pior é o próprio token da marca (`--color-aco`, `#4A4A4D`, 271 usos, 2.31:1).

---

## Decisão 3 — A contradição resolve-se no texto, não no produto

**O questionário fica com 18 passos.** É o funil, é o que faz alguém pagar no fim.

`"Sem formulários"` → `"depois disso, nunca mais preenches nada"`.

> Registo a minha recomendação anterior (reduzir a 6 campos) como **rejeitada com fundamento**. O argumento do dono é de conversão e sobrepõe-se ao meu, que era de fricção. Não volto a levantar isto sem dados novos.

---

## Decisão 4 — A hierarquia inverte-se, mas só quando o coach existir

O coach passa a ser o produto e o plano passa a ser o que acontece antes — **mas reestruturar `/planos` agora era fazê-lo duas vezes.**

Fica na **tarefa #2**, junto com o tom, porque as duas mudanças dependem uma da outra.

> **Dividida a 2026-09-14** (recomendação da Fase 0 do redesenho, secção R-A,
> aplicada só agora): esta decisão continha duas coisas diferentes, com
> âmbitos diferentes.
>
> - **Mantém-se, sem alteração**: não reestruturar a arquitetura de
>   informação real de `/planos`, nem inverter a hierarquia de páginas
>   funcionais existentes, antes de o coach estar `VERIFIED`. Continua na
>   tarefa #2, continua bloqueada.
> - **Deixou de se aplicar a isto**: uma secção nova e aditiva na landing,
>   claramente rotulada como conceptual, que mostra a experiência futura
>   (coach, sistema, revelação do produto) — sem tocar em `/planos` nem
>   inverter nada real. Isso não é "fazer o trabalho duas vezes", é
>   storytelling de marketing sobre uma reestruturação que ainda nem
>   começou. Esta peça foi desenhada e aprovada em canvas a 2026-09-14 — ver
>   `docs/2026-09-14-arquitetura-final-homepage-desktop-mobile.md`. Zero
>   código ainda.

---

## Decisão 5 — Tom de voz: 33 chaves para a mesma sessão

Confirmado. A estimativa de ~30 estava certa: **19 de tom explícito + 14 adjacentes**.

Direção acordada: **a disciplina é o resultado que o produto entrega, não o tom com que fala.** A ponte já está escrita no próprio site, em `stories.profiles.noDisciplineClosing`:

> *"Disciplina não é um traço de personalidade. É uma consequência de ter um sistema."*

### Núcleo — tom de sargento explícito (19 chaves)

| Chave | Texto atual |
|---|---|
| `hero.tag` | Calistenia & Estilo Militar |
| `hero.title2` | Superação |
| `hero.valueProp` | Um método de calistenia e treino militar para transformar corpo e mente. |
| `hero.slogan2` | Forja a mente. |
| `footer.tagline` | Disciplina forja resultados. |
| `pricingPage.faq.a2` | Depois de completares o questionário, um motor de regras cruza o teu objetivo, experiência, loc |
| `pricingPage.finalCta.title` | A Missão Começa Agora. |
| `pricingPage.finalCta.l1` | Sem desculpas. |
| `stories.founding.p1` | A Black Forge está no início da sua missão. |
| `faqPage.m1a` | É um sistema de treino personalizado baseado em calistenia e princípios militares. Não é uma ap |
| `faqPage.m3q` | Porque 'estilo militar'? Tenho de fazer algo extremo? |
| `faqPage.m3a` | O estilo militar refere-se à disciplina estrutural — sessões com objetivos claros, progressão p |
| `auth.login.tagline` | Disciplina. Superação. Evolução. |
| `auth.login.quote` | Hoje treinas. Sem desculpas. |
| `auth.registo.tagline` | Constrói o corpo, forja a mente. |
| `auth.recuperarPassword.tagline` | Disciplina. Superação. Evolução. |
| `auth.redefinirPassword.tagline` | Disciplina. Superação. Evolução. |
| `auth.verificarEmail.tagline` | Disciplina. Superação. Evolução. |
| `email.weekly.preheader` | Sem desculpas. É treinar. |

### Adjacentes — "disciplina" como tom, não como benefício (14 chaves)

| Chave | Texto atual |
|---|---|
| `hero.title1` | Disciplina |
| `hero.descDiscipline` | disciplina mental |
| `method.p3` | DISCIPLINA |
| `howItWorks.meta.description` | Descobre como funciona o Método Black Forge. Um sistema de evolução física baseado em calisteni |
| `howItWorks.whatIs.p3` | Combinamos princípios de calistenia, treino funcional, progressão estruturada, disciplina e con |
| `howItWorks.forWho.c5` | Quem quer disciplina |
| `pricingPage.meta.description` | Escolhe o teu plano e dá o primeiro passo para uma evolução estruturada — direção, disciplina,  |
| `pricingPage.methodPillars.title` | Disciplina. Estrutura. Evolução. |
| `stories.profiles.noDisciplineTitle` | Quem Nunca Teve Disciplina |
| `stories.profiles.noDisciplineClosing` | Disciplina não é um traço de personalidade. É uma consequência de ter um sistema. |
| `stories.values.disciplineTitle` | Mais disciplina |
| `stories.principles.disciplineTitle` | Disciplina |
| `stories.finalCta.sub1` | Disciplina. |
| `faqPage.myth5real` | Falhaste num sistema que não foi construído para ti. A disciplina cresce com estrutura. Um plan |

> Todas nos 3 idiomas. `quiz.step03.*`, `quiz.step17.*` e `plan.*` foram **excluídas de propósito**: aí "militar" e "disciplina" descrevem a modalidade de treino escolhida pelo utilizador, não o tom da marca.

> **Correção a 2026-09-12:** depois da renumeração do questionário (o passo do
> compromisso saiu, 15–18 passaram a 14–17), os rótulos de objetivo estão em
> **`quiz.step16.*`**. `quiz.step17` é agora o **paywall**. As chaves a não
> tocar são `quiz.step03.*`, `quiz.step16.*` e `plan.*`.


---

## Decisão 6 — Os riscos legais são restrição de desenho, não nota de rodapé

**Tarefa #3 aberta.** Entram na especificação do coach:

**a) DPIA para o perfil de saúde contínuo.** Peso longitudinal + alimentação diária + dores em conversa livre deixa de ser "um campo sensível" e passa a tratamento em larga escala de categorias especiais (art. 35.º RGPD). Precisa de base legal e consentimento novos — a política corrigida a 28/08 cobre o questionário, não isto.

> **Consequência que não pode ser esquecida:** a Política de Privacidade §9 diz hoje *"Nenhum dado teu é hoje enviado a estes dois serviços"* (Stripe e Anthropic). Deixa de ser verdade no primeiro deploy com chat. Tem de ser atualizada **no mesmo deploy**, não depois — senão repete-se exatamente a falha que corrigimos a 28/08.

**b) Limites sobre orientação nutricional.** Nutrição é profissão regulada em Portugal (Ordem dos Nutricionistas). Os Termos §8 são necessários mas provavelmente não suficientes: a fronteira tem de estar no *system prompt* e nos *guardrails*, não só no texto legal.

---

## Estado das tarefas abertas

| # | Tarefa | Estado |
|---|---|---|
| 1 | Contraste via tokens | `pending` — levantamento feito, correção por fazer |
| 2 | Tom de voz + reestruturação de `/planos` | `pending` — **bloqueada** até o coach existir |
| 3 | Especificação do coach com restrições legais | `pending` |

## O que continua aberto e é anterior a tudo isto

- **O funil de email queima leads de forma irreversível** enquanto não houver `RESEND_API_KEY`. Continua a ser o item mais urgente do projeto.
- **H-1** `subscriptions.plan` com os escalões eliminados — primeiro item da sessão do Stripe.
- **H-2** 9 campos de identificação legal em `business.ts` — sem `privacyEmail` não há forma de exercer direitos RGPD.
- **H-3** Os 30 dias de retenção declarados, com o procedimento manual nunca corrido.
- Verificação visual de `/planos` e do passo 18 após a reestruturação de 28/08.

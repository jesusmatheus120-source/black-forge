# Texto legal — proposta de alteração (ANTES / DEPOIS)

**Estado: `WRITTEN` — NÃO APLICADO.** Aguarda a tua aprovação.
Nada nesta página está no repositório. Os ficheiros `messages/*.json` continuam com o texto da coluna ANTES.

Aplicado já (mecanismo, não texto de política): o comportamento dos campos por preencher — ver secção F no fim.

---

## A. Política de Privacidade, secção 4 — "Respostas do Questionário"

**Porquê:** é a afirmação falsa com maior consequência regulatória de todo o site. Diz que os dados não chegam ao servidor; chegam desde a migração `0005` (24/07).

### ANTES

> As respostas ao questionário inicial (objetivo, experiência, local de treino, limitações físicas, entre outras) são guardadas apenas no armazenamento local do teu navegador (localStorage), para poderes continuar o questionário mais tarde sem perder o progresso.
>
> Atualmente, estas respostas não são enviadas nem guardadas nos nossos servidores enquanto navegas no questionário — só o email que indicas e os dados de conta (nome, email, password) chegam ao servidor, através do registo. Isto está sinalizado internamente como algo a rever tecnicamente (para que as tuas respostas possam vir a alimentar um plano real), e esta política será atualizada assim que isso mudar.

### DEPOIS

> As respostas ao questionário inicial (objetivo, experiência, local de treino, dias e duração de treino, entre outras) são guardadas em duas camadas: no armazenamento local do teu navegador, para poderes continuar mais tarde sem perder o progresso, e nos nossos servidores, à medida que avanças de passo.
>
> A gravação no servidor é o que permite construir o teu plano de treino e recuperá-lo noutro dispositivo depois de criares conta. Se responderes sem conta, as respostas ficam associadas a um identificador de sessão guardado num cookie técnico (`bf_quiz_sid`), não à tua identidade; quando crias conta, essa sessão passa a estar ligada ao teu perfil.
>
> As respostas mais sensíveis — objetivo, limitações físicas, motivação e tipo de corpo — são tratadas à parte das restantes, num campo próprio, e só são gravadas se deres o consentimento específico para isso. Ver a secção "Dados de Saúde".

---

## B. Política de Privacidade, secção 11 — "Dados de Saúde"

**Porquê:** o documento identifica corretamente estes dados como artigo 9.º do RGPD e depois afirma que não saem do browser. Além disso, o código faz melhor do que a política admite — há consentimento explícito, que é exatamente o que o artigo 9.º/2 a) exige.

### ANTES

> O questionário pergunta se tens alguma limitação física (por exemplo, joelho, ombro, costas ou tornozelo). Esta informação pode ser considerada um dado relativo à saúde, uma categoria especial de dados ao abrigo do artigo 9.º do RGPD.
>
> Hoje, esta resposta fica guardada apenas no teu navegador e não chega aos nossos servidores (ver secção 4). Ainda assim, sinalizamos este ponto para revisão legal antes de qualquer alteração que passe a enviar esta informação para os nossos servidores.

### DEPOIS

> O questionário pergunta se tens alguma limitação física (por exemplo, joelho, ombro, costas ou tornozelo). Esta informação pode ser considerada um dado relativo à saúde, uma categoria especial de dados ao abrigo do artigo 9.º do RGPD.
>
> Estes dados são guardados nos nossos servidores, num campo separado das restantes respostas, e **só se deres o teu consentimento explícito** para esse tratamento específico — é o fundamento previsto no artigo 9.º, n.º 2, alínea a) do RGPD. O consentimento é registado com a data e a versão em que foi dado.
>
> Se não deres esse consentimento, estas respostas não são gravadas e não é gerado nenhum plano de treino: preferimos não construir um plano a construí-lo sem saber das tuas limitações.
>
> A finalidade é uma só: excluir do teu plano os exercícios que possam agravar a limitação que indicaste. Estes dados nunca são usados para publicidade nem partilhados com terceiros para esse fim.
>
> [Sinalizado para revisão legal: confirmar a redação do pedido de consentimento no questionário.]

---

## C. Política de Privacidade, tabela de dados — linha do questionário

**Porquê:** "consentimento implícito" não é um fundamento previsto no RGPD, e é categoricamente inválido para dados do artigo 9.º. A retenção declarada é impossível para linhas que estão num servidor.

| Coluna | ANTES | DEPOIS |
|---|---|---|
| Campo | Respostas do questionário (objetivo, experiência, limitações físicas, etc.) | Respostas do questionário (objetivo, experiência, local, dias, duração) |
| Onde é recolhido | Questionário inicial | Questionário inicial |
| Porquê | Personalizar recomendações — **guardadas apenas no teu navegador, não no servidor** (ver secção 4) | Construir o teu plano de treino personalizado e permitir retomar o questionário |
| Base legal | **Consentimento implícito na utilização da funcionalidade** | Execução do contrato / Consentimento |
| Retenção | **Até limpares os dados do navegador** | Enquanto a conta existir. Sessões anónimas: identificador válido por 30 dias |

**Linha nova a acrescentar à mesma tabela:**

| Campo | Onde é recolhido | Porquê | Base legal | Retenção |
|---|---|---|---|---|
| Respostas sensíveis (objetivo, limitações físicas, motivação, tipo de corpo) | Questionário inicial, com consentimento específico | Excluir do plano exercícios que possam agravar uma limitação | Consentimento explícito (art. 9.º, n.º 2, a) | Enquanto a conta existir, ou até retirares o consentimento |

---

## D. Política de Privacidade, secção 2 — "Que Dados Recolhemos e Porquê"

**Porquê:** a frase diz "nada além disto" e a tabela omite sete conjuntos de dados que a aplicação guarda.

### ANTES

> Recolhemos apenas os dados descritos na tabela abaixo — nada além disto é recolhido pela aplicação hoje.

### DEPOIS

> A tabela abaixo descreve os dados que recolhemos diretamente de ti.
>
> Para além destes, a plataforma guarda registos operacionais necessários ao seu funcionamento: o histórico de emails automáticos que te foram enviados (destinatário, tipo e resultado do envio), a lista de endereços que pediram para não voltar a ser contactados, os códigos de desconto atribuídos, os planos de treino gerados a partir das tuas respostas, e o registo de quando e em que idioma deste cada consentimento. Os acessos da nossa equipa de administração ao painel interno também ficam registados, por razões de segurança.

---

## E. Política de Cookies

**Porquê:** o documento diz-se "lista completa e real" e omite o cookie que liga as respostas de saúde ao browser.

### E.1 — Descrição da página

**ANTES:** Lista completa e real dos cookies e do armazenamento local usados pelo Black Forge — sem analytics, sem publicidade, sem tracking.

**DEPOIS:** Lista completa dos cookies e do armazenamento local usados pelo Black Forge — sem analytics, sem publicidade, sem tracking de terceiros.

### E.2 — Linha nova na tabela de cookies

| Cookie | Finalidade | Origem | Duração | Essencial | Base legal |
|---|---|---|---|---|---|
| `bf_quiz_sid` | Liga as respostas do questionário à tua sessão, para poderes retomá-lo e para o plano ser construído. Não é usado para publicidade nem partilhado. | Black Forge (própria) | 30 dias | Sim | Necessário para o funcionamento da funcionalidade que pediste |

As duas linhas existentes (`NEXT_LOCALE`, `sb-*-auth-token`) ficam iguais.

---

## F. Data de última atualização

**ANTES:** `18 de julho de 2026` — anterior às migrações `0005` (24/07) e `0011` (27/07) que tornaram o documento falso.

**DEPOIS:** `28 de agosto de 2026` (ou a data em que aprovares).

---

## G. Já aplicado — mecanismo dos campos por preencher (ponto 2.3)

Isto **está no repositório**, porque autorizaste explicitamente e porque só **remove** afirmações falsas, nunca acrescenta alegações novas.

**Antes:** os 11 campos de `business.ts` continham `"[A PREENCHER — nome legal da entidade]"` e afins, impressos tal e qual no ecrã. A Política de Privacidade mandava o utilizador escrever para `[A PREENCHER — email de privacidade / proteção de dados]`.

**Depois:**

1. Os 11 campos passam a string vazia — nenhum valor inventado.
2. Parágrafos que dependam de um campo em falta não são renderizados.
3. Secções que ficariam só com o título são escondidas, incluindo do índice.
4. Células de tabela mostram `—`.
5. As três páginas legais mostram um aviso no topo:

> Documento em preparação. A identificação legal da entidade responsável (nome, NIF, morada e endereços de contacto) ainda não está publicada, pelo que as passagens que dependem desses dados não são apresentadas. O restante conteúdo descreve o funcionamento real da plataforma.

**Efeito medido com os 11 campos vazios:**

| Documento | Secções visíveis | Escondidas |
|---|---|---|
| Termos | 15 / 19 | 3. Elegibilidade · 17. Lei Aplicável · 18. Jurisdição · 19. Contacto |
| Privacidade | 11 / 16 | 1. Quem Somos · 6. Retenção · 7. Eliminação · 14. Menores · 16. Contacto |
| Cookies | 6 / 7 | 7. Contacto |

> **Nota:** com secções escondidas, a numeração fica com saltos (a Privacidade começa em "2."). É temporário — assim que preencheres os campos, todas as secções voltam e a numeração fica seguida. Preferi isto a mostrar títulos sem texto por baixo. Se preferires que a numeração seja recalculada dinamicamente, digo-te já: é possível, mas altera as âncoras dos links e prefiro não o fazer sem que peças.

---

## O que preciso de ti

### 1. Aprovar (ou corrigir) os textos A a F acima

Assim que disseres, aplico nos três idiomas e volto a correr os gates.

### 2. Os 11 valores de `business.ts`

Não os invento. Preciso exatamente destes:

| Campo | O que é | Exemplo do formato |
|---|---|---|
| `legalName` | Nome legal da entidade | *Nome completo, como está no registo* |
| `legalStatus` | Estatuto legal | Empresário em nome individual / Sociedade unipessoal por quotas |
| `vatNumber` | NIF | 9 dígitos |
| `address` | Morada legal registada | Rua, número, código postal, localidade |
| `generalEmail` | Email geral de contacto | Aparece nos Termos |
| `privacyEmail` | Email de privacidade | Pode ser o mesmo do geral; é para onde vão os pedidos de RGPD |
| `minimumAge` | Idade mínima | 16 ou 18 — ver nota abaixo |
| `applicableLaw` | Lei aplicável | lei portuguesa |
| `competentCourt` | Tribunal competente | Tribunal da comarca de … |
| `retentionPeriod` | Retenção após eliminação da conta | 30 dias / 6 meses / … |
| `refundPolicy` | Política de reembolso | Só se aplica quando o Stripe existir |

> **Nota sobre `minimumAge`:** o questionário tem `18-29` como escalão mais baixo, ou seja, ninguém abaixo dos 18 se identifica no fluxo. Se declarares 16, fica uma incoerência entre o que os Termos permitem e o que o questionário aceita. Recomendo **18**, e assim os dois documentos concordam.

### 3. Decisões que continuam em aberto

- **`retentionPeriod`** — não existe hoje nenhum mecanismo de eliminação, automático ou manual. Seja qual for o número que deres, é uma promessa que ainda não tens forma de cumprir. Sugiro tratares isto como trabalho a seguir ao Stripe, e por agora dares um prazo que consigas honrar manualmente.
- **Eliminação de conta** — a secção 7 diz que é feita por email, manualmente. Continua verdade e continua a ser o mínimo aceitável. Mas não há sequer um procedimento escrito para o fazeres. Vale a pena um.

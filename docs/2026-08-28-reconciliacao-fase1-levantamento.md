# Reconciliação de copy — FASE 1: Levantamento classificado

**Data:** 2026-08-28
**Modo:** `AUDIT` — zero alterações a código.
**Branch:** `fix/reconciliacao-copy` (criada, sem commits)
**Origem:** `docs/ANALISE-2026-08-28.md`
**Método:** grep exaustivo + diff programático das 1162 chaves de `messages/{pt,en,es}.json`, leitura do texto legal já interpolado, e verificação em código do destino real de cada CTA.

## Legenda

| Sigla | Significado |
|---|---|
| **V** | Verdadeira — corresponde ao código |
| **F** | Falsa — descreve algo que não existe e não vai existir no lançamento |
| **FUT** | Vai existir (condição de lançamento), mas está escrita em tempo presente |
| **INC** | Inconsistente — contradiz outra página |

---

## A. `/planos` (`pricingPage` + `PlanosPage.tsx`)

| Chave / local | Afirmação | Cls |
|---|---|---|
| `plans.recruta/elite/comando.*` (≈35 chaves) | Três escalões Recruta/Elite/Comando | **F** — decisão: deixam de existir |
| `PlanosPage.tsx:24-76` | Preços 9,99/19,99/29,99 e anuais 6,99/13,99/20,99 | **INC** com paywall |
| `elite.discountBadge`, `comando.discountBadge` | `-50% Lançamento` + preço riscado 39,99/59,99 | **F** — preço de referência nunca praticado (DL 109-G/2021) |
| `hero.toggleSaveBadge` | "Poupa 30%" | **F** — com o preçário novo a poupança é 16,6% |
| `anchor.title1` | **"A maioria dos nossos atletas escolhe o plano Elite."** | **F** — *prova social fabricada*. Zero clientes. Mesma classe dos testemunhos removidos. Não estava na auditoria de 28/08 |
| `plans.elite.badge` "Mais Escolhido" | Popularidade | **F** — idem |
| `elite.f5` / `comando.f5` | "Treinos em vídeo HD" | **F** |
| `elite.f6` / `comando.f6` | "Plano nutricional personalizado" | **F** |
| `elite.x1` / `comando.f7` | "Comunidade exclusiva" | **F** |
| `comando.f4` | "Suporte prioritário 24/7" | **F** |
| `comparisonTable.row4/5/7/8` | vídeo HD, nutricional, 24/7, comunidade | **F** |
| `comparisonTable.row9` | **"Sessão mensal com treinador"** | **F** — não estava listado em 28/08 |
| `comparisonTable.row2` | "Progressão semanal automática" | **FUT** |
| `comparisonTable.colRecruta/colElite/colComando` | Colunas dos escalões | **F** |
| `plans.noContract`, `anchor.t3`, `comparisonTable.row10` | "Cancela quando quiseres" | **FUT** |
| `faq.a1` | "Cancelas na tua **área de cliente**" | **FUT** + **INC** com Termos §9/§10 |
| `faq.a5` | "Podes fazer **upgrade ou downgrade**" | **F** — sem escalões deixa de fazer sentido |

---

## B. Paywall do passo 18 (`quiz.step18` + `constants.ts:79`)

| Chave | Afirmação | Cls |
|---|---|---|
| `PLAN_PRICES` | 9,99 / **24,99** / **79,99** | **INC** — não bate com `/planos`; anual passa a 99,99 |
| `plans.monthly.psychology` | "menos de 0,33 €/dia" | **V** hoje, recalcular |
| `plans.*.badge` | "Mais Popular", "Melhor Valor", "🏆 MAIS ESCOLHIDO" | **F** — popularidade fabricada, zero clientes |
| `benefits.b8` | "Comunidade (em breve)" | **F** — não vai existir |
| `benefits.b6`, `reassurance.r4` | "Acesso imediato após ativação" | **FUT** |
| `benefits.b7` | "Novas funcionalidades incluídas" | **FUT** |
| `reassurance.r1`, `disclaimer` | "Pagamento seguro" | **FUT** + **INC** com Termos §10 |
| `reassurance.r2`, `disclaimer` | "Cancelamento simples / Cancelas quando quiseres" | **FUT** |
| `toastPaymentsSoon` | "Pagamentos em breve" | **V** — honesto |

---

## C. FAQ (`faqPage`)

| Chave | Afirmação | Cls |
|---|---|---|
| `catAITitle`, `navAI`, `ai1q`–`ai4a` (9 chaves) | IA Coach 24/7, com memória e contexto, em presente | **FUT** |
| `stuckCta` | Botão **"Falar com o IA Coach"** → aponta para `/questionario` (`FAQPage.tsx:585`) | **FUT** — CTA cujo rótulo mente sobre o destino |
| `stuckBody` | "O IA Coach está disponível 24/7" | **FUT** |
| `pay4a` | "O processamento é feito pelo **Stripe**" | **FUT** + **INC** com Termos §10 |
| `pay2a` | "Cancelas **pelo painel**" | **FUT** + **INC** |
| `pay1a` | "Há **dois** planos: mensal e anual" | **INC** — são três |
| `pay3a`, `s1a` | "preview da primeira semana antes de pagar" | **INC** — o teaser mostra **contagens**, nunca a semana (`plan.teaser.*`) |
| `p4a` | "A progressão é automática. Quando **marcas uma sessão como concluída**, o plano avança" | **F/FUT** — não existe marcação de treino |
| `p5a` | "podes comunicar ao IA Coach e ele ajusta" | **FUT** |
| `p3a`, `r2a`, `m1a`, `m5a`, `b2`, `myth4real` | "A IA gera o plano", "acompanha a tua progressão e ajusta" | **F** — o gerador é determinístico (`RuleBasedPlanGenerator`), não IA |
| `s3a`, `tl4body` | "o IA Coach ajusta o plano" | **FUT** |
| `b3` | "Podes cancelar quando quiseres" | **FUT** |
| `b1`, `r1a`, `r3a` | "Não prometemos transformações em 30 dias" | **V** — honesto |

> ⚠️ O ponto `m1a`/`m5a`/`p3a`/`b2`/`myth4real` é novo e delicado: **o plano não é gerado por IA**, é um motor de regras. Isto mantém-se falso mesmo depois de o coach de IA existir, porque são coisas diferentes. Ver ponto em aberto n.º 1.

---

## D. Landing (`hero`, `cards`, `how`, `method`) e `/como-funciona`

| Chave | Afirmação | Cls |
|---|---|---|
| `hero.descBase` | "Treinos personalizados, **criados por especialistas**" | **F** — não há especialistas; é um motor de regras |
| `hero.hl2*`, `cards.c1*`, `how.s3Desc` | "Evolução contínua / ajustado à tua evolução / o método ajusta" | **FUT** |
| `page.tsx:600` | 4 cartões "Método" com `href="#"` | **F** — links mortos (E-7, aberto desde julho) |
| `howItWorks.includes.i8` | "Comunidade (em breve)" | **F** |
| `howItWorks.includes.i5` | "Acompanhamento Inteligente" | **FUT** |
| `howItWorks.includes.i3`, `process.step4P1`, `faq.a5` | "O método acompanha o teu progresso / o plano evolui" | **FUT** |

---

## E. `/historias` — **limpo**

Os nove perfis (`profiles.*`) estão explicitamente enquadrados como arquétipos ("Talvez te revejas numa destas histórias"), não como clientes reais. Nenhum nome, nenhuma métrica, nenhuma foto, nenhuma prova social fabricada.

**Nada a corrigir.** Único item: `stories.faq.a5` "o plano evolui contigo" → **FUT**.

---

## F. Termos, Privacidade, Cookies

| Local | Afirmação | Cls |
|---|---|---|
| Termos §9 | "não processa nenhum pagamento real"; "mensal, **trimestral** ou anual" | **V** — a única página correta sobre pagamentos |
| Termos §10, §11 | "Não existe processador ativo" | **V** |
| Termos §3, §12, §17, §18 | Idade mínima, contacto, lei, tribunal | **F na renderização** — `[A PREENCHER]` |
| **Privacidade §4** | "guardadas **apenas no teu navegador**, não no servidor" | **F** — chegam ao servidor desde `0005` (24/07) |
| **Privacidade §11 (Dados de Saúde)** | "não chega aos nossos servidores" | **F** — `sensitive_answers`, Art. 9 RGPD |
| **Privacidade, tabela** | Base legal "**consentimento implícito**" | **F** — não existe no RGPD; o código faz consentimento *explícito* |
| **Privacidade, tabela** | Retenção "até limpares os dados do navegador" | **F** — não há mecanismo de eliminação |
| Privacidade §2 | "nada além disto é recolhido" | **F** — omite `email_log`, `email_suppressions`, `funnel_discount_codes`, `training_plans`, `rgpd_consent_*`, `admin_audit_log` |
| **Cookies, metaDescription** | "lista **completa e real**" | **F** — omite `bf_quiz_sid` (HttpOnly, 30 dias) |
| `legal.common.lastUpdatedDate` | "18 de julho de 2026" | **F** — anterior a `0005` e `0011` |
| Privacidade §7, §9, §10, §12 | Eliminação manual, terceiros, transferências, segurança | **V** — honestos |

---

## G. Emails do funil e `/conta`

| Local | Afirmação | Cls |
|---|---|---|
| `email.funnel48h.aviso`, `funnel72h.aviso` | "Os pagamentos ainda não estão ligados nesta fase" | **V** — o melhor exemplo de copy honesta do repo |
| `email.discountOffer.corpo/cta` | "10% em qualquer plano" + "Usar o meu desconto" | **FUT** — sem o aviso que os outros dois têm |
| `email.wheelResult.corpo` | "desconto em qualquer plano. O código já é teu" | **FUT** — idem |
| `wheel.subtitulo` | "O desconto é real e é já teu" | **FUT** |
| `wheel.usarDesconto` | "Usar o desconto" | Chave **órfã** (0 usos) — remover |
| `auth.conta.descontoNota` | "assim que a subscrição estiver disponível" | **V** — honesto |
| `auth.conta.gerirSubscricao` | Badge "Brevemente" | **V** — honesto |
| `auth.conta.progressoDescricao` | "vão aparecer aqui assim que começares a registar" | **FUT** — aceitável, mas a rever face ao dashboard prometido |
| `auth.registo.porqueConta` | "a conversa com o IA Coach" | **FUT** |
| `quiz.step15.rgpd` | "Aceito receber o meu plano personalizado e comunicações" | **V** |

---

## H. `business.ts` — 11 campos, todos `[A PREENCHER]`

`legalName` · `legalStatus` · `vatNumber` · `address` · `generalEmail` · `privacyEmail` · `minimumAge` · `applicableLaw` · `competentCourt` · `retentionPeriod` · `refundPolicy`

---

## Totais

| Classificação | Chaves afetadas (aprox.) |
|---|---|
| **F** — eliminar | ~55 (escalões, vídeo, nutrição, comunidade, 24/7, sessão com treinador, `-50%`, popularidade fabricada) |
| **FUT** — reescrever em futuro/condicional | ~30 (IA Coach, pagamentos, cancelamento, progressão automática) |
| **INC** — reconciliar | ~10 (preçário em 4 sítios, "dois planos", preview) |
| **Legal** — reescrever | 4 secções da Privacidade + metaDescription dos Cookies + data |
| Órfãs / links mortos | `wheel.usarDesconto`; 4 `href="#"` na landing |

---

## Três pontos a decidir antes da Fase 2

### 1. "O plano é gerado por IA"

Chaves: `faqPage.m1a`, `m5a`, `p3a`, `b2`, `myth4real`, `hero.descBase`.

Hoje é falso — é um motor de regras determinístico (`RuleBasedPlanGenerator`). **Não é resolvido pelo coach de IA**, porque são funcionalidades diferentes: o coach conversa, o gerador constrói o plano.

Opções:

- **(a)** Reescrever para descrever o que é — *"plano construído a partir das tuas respostas por um motor de regras validado"*. **Recomendado.**
- **(b)** Manter "IA" e aceitar a imprecisão.
- **(c)** Marcar como futuro.

### 2. Preçário: trimestral e anual têm o mesmo custo mensal

- Trimestral 24,99 € ÷ 3 = **8,33 €/mês**
- Anual 99,99 € ÷ 12 = **8,33 €/mês**

O anual não oferece vantagem nenhuma sobre o trimestral. Confirmas que é intencional? Se não for, indica o valor anual que queres.

### 3. "Preview da primeira semana antes de pagar"

Chaves: `faqPage.pay3a`, `faqPage.s1a`.

O `QuizPlanTeaser` mostra apenas contagens (dias / exercícios / minutos), nunca exercícios. Opções: corrigir a copy para refletir o teaser real, ou registar como funcionalidade a construir.

---

## Estado

`AUDIT` concluído. Nenhum ficheiro de código alterado. Fase 2 **`BLOCKED(on dono — confirmar levantamento e responder aos 3 pontos)`**.

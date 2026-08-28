# Reconciliação de copy — FASE 3: Texto legal aplicado

**Data:** 2026-08-28
**Modo:** `IMPLEMENTATION` → `REVIEW`
**Branch:** `fix/reconciliacao-copy` · commit `8973993` · **zero push para `main`**
**Estado final:** `PARTIAL` — aplicado tudo o que aprovaste; 9 campos de identificação continuam `BLOCKED(on dono)`.

---

## 1. O que foi aplicado

Textos A a F, nos três idiomas, tal como aprovaste. Sem desvios ao que estava em `docs/2026-08-28-legal-antes-depois.md`, exceto dois ajustes mecânicos que a interpolação obrigou (secção 3).

| | Antes | Depois |
|---|---|---|
| **A** — Privacidade §4 | "guardadas apenas no teu navegador, não no servidor" | Descreve as duas camadas, o `bf_quiz_sid`, e o tratamento à parte dos dados sensíveis |
| **B** — Privacidade §11 | "não chega aos nossos servidores" | Consentimento explícito, Art. 9.º/2 a), registado com data e versão; sem consentimento não há plano |
| **C** — tabela de dados | Base legal "consentimento implícito" | "Execução do contrato / Consentimento" + linha nova só para as respostas sensíveis |
| **D** — Privacidade §2 | "nada além disto é recolhido" | Enumera os registos operacionais: `email_log`, `email_suppressions`, `funnel_discount_codes`, `training_plans`, metadados de consentimento, `admin_audit_log` |
| **E** — Cookies | "lista completa e real" sem o `bf_quiz_sid` | Linha nova para `bf_quiz_sid` (HttpOnly, 30 dias) + descrição corrigida |
| **F** — Data | 18 de julho de 2026 | 28 de agosto de 2026 |

**`business.ts`:** `minimumAge` = `18`, `retentionPeriod` = 30 dias. Os outros 9 continuam vazios, com o mecanismo de secções escondidas ativo, como pediste.

---

## 2. Um problema estrutural que apareceu ao aplicar

`business.ts` tinha **um único valor para os três idiomas**. Para o NIF ou a morada isso está certo — não se traduzem. Para o `retentionPeriod` não: "30 dias" apareceria tal e qual na página inglesa e na espanhola.

Passou a aceitar os dois formatos:

```ts
vatNumber: "",                                          // igual nas 3 línguas
retentionPeriod: { pt: "30 dias", en: "30 days", es: "30 días" },  // prosa
```

Os cinco campos que são prosa (`legalStatus`, `applicableLaw`, `competentCourt`, `retentionPeriod`, `refundPolicy`) passaram a ter valor por idioma. Quando me deres os que faltam, vou precisar deles **nos três idiomas** — ou dás-me o português e eu traduzo.

Um campo por idioma só conta como preenchido quando os três têm valor, senão a página inglesa ficava com um buraco que a portuguesa não tinha.

---

## 3. Dois ajustes que tive de fazer ao valor que aprovaste

Aprovaste `retentionPeriod` = "30 dias após a eliminação da conta". Aplicado tal e qual, dava isto:

> "Guardamos os teus dados de conta enquanto a conta existir, e por **30 dias após a eliminação da conta após a eliminação**, salvo obrigação legal de retenção mais longa."

O "após a eliminação" já estava na tradução. Guardei **só a duração** no campo:

**3.1** — `retentionPeriod` = `"30 dias"` / `"30 days"` / `"30 días"`. A secção 6 fica:

> Não existe hoje nenhum mecanismo automático de eliminação de dados após um período de inatividade. Guardamos os teus dados de conta enquanto a conta existir, e por 30 dias após a eliminação, salvo obrigação legal de retenção mais longa.

**3.2** — As 6 células da coluna "Retenção" na tabela de dados eram literalmente `{{RETENCAO}}`. Com a duração isolada, passariam a ler-se só "30 dias" — o que diria que o teu email é guardado **apenas** 30 dias, e isso é falso. Passaram a:

> Enquanto a conta existir, mais 30 dias após a eliminação

Ambos são mecânicos e não alteram o sentido do que aprovaste. Se preferires outra formulação, é uma chave de tradução.

---

## 4. Secções recuperadas

Preencher dois campos devolveu três secções que estavam escondidas:

| Documento | Antes | Agora | Recuperadas |
|---|---|---|---|
| Termos | 15/19 | **16/19** | 3. Elegibilidade |
| Privacidade | 11/16 | **13/16** | 6. Retenção de Dados · 14. Menores |
| Cookies | 6/7 | 6/7 | — |

Continuam escondidas, à espera dos 9 campos: Termos 17. Lei Aplicável · 18. Jurisdição · 19. Contacto; Privacidade 1. Quem Somos · 7. Eliminação · 16. Contacto; Cookies 7. Contacto.

Idêntico nos três idiomas (verificado).

---

## 5. Procedimento de eliminação de conta

`docs/2026-08-28-procedimento-eliminacao-conta.md`. SQL pronto a correr, com inventário antes/depois para teres prova.

**A ordem não é arbitrária.** As linhas de `quiz_responses` com `user_id IS NULL` — questionários feitos anonimamente com o mesmo email — **não estão ligadas a `profiles` e não são apagadas pela cascata**. São exatamente as que contêm `sensitive_answers`, os dados do artigo 9.º. Apagar a conta primeiro faz-te perder o `user_id` que ajuda a encontrá-las. Por isso vão primeiro.

**Duas coisas que se mantêm de propósito, com justificação no documento:**
- `email_suppressions` — apagá-la faz a pessoa voltar a entrar no funil se voltar a usar o site. É reverter um pedido de oposição. Art. 21.º/3.
- `admin_audit_log` — `actor_id` passa a NULL por desenho (migração `0006`). Um log de auditoria apagável por quem regista não é um log de auditoria.

**Duas incógnitas que o documento assume e manda verificar**, ambas consequência do D-7 (`profiles` e `subscriptions` sem `CREATE TABLE` versionado):
1. Se `profiles.id` referencia `auth.users` com cascade. É o padrão do Supabase, mas não está provado no repositório.
2. Se `subscriptions` tem sequer chave estrangeira para `profiles`. Se não tiver, não é apagada em cascata.

O passo 0 do documento é uma consulta ao `information_schema` que fecha as duas antes de apagares seja o que for.

**Um ponto que pode invalidar o prazo:** o procedimento apaga tudo de imediato (0 dias < 30). O que os 30 dias cobrem são as cópias de segurança do Supabase. **Confirma em Database → Backups** se a retenção do teu plano é superior a 30 dias — se for, o prazo na política está errado e tem de mudar para o valor real. É a única coisa que pode tornar falsa a promessa que acabaste de publicar.

---

## 6. `AUDITORIA.md` — registado

**H-1 `subscriptions.plan` → `BLOCKED(on dono)`**, com a nota de que tem de ser o **primeiro item da sessão do Stripe, antes de existir qualquer subscrição gravada** — depois disso deixa de ser uma migração de schema e passa a ser migração de dados.

**H-2 Identificação legal → `BLOCKED(on dono)`** — os 9 campos, e a consequência: não há endereço para onde um titular de dados exerça os seus direitos.

**H-3 Retenção de 30 dias → `WRITTEN — NOT VERIFIED`** — declarada sem mecanismo que a garanta sozinho.

Também atualizei o E-6 (páginas legais), que estava marcado como resolvido quando o conteúdo ainda era falso, e reconfirmei o E-7 (`href="#"`) como não tocado.

---

## 7. Gates

| Gate | Resultado |
|---|---|
| `npm run build` | **PASS** |
| `npx tsc --noEmit` | **PASS** — 0 erros |
| `npm run lint` | 13 erros — **delta 0** |
| Paridade pt/en/es | **1133 / 1133 / 1133, zero divergências** |
| Integridade das tabelas legais | dataTable 8 linhas × 5 colunas · cookieTable 3 × 6 — iguais nos 3 idiomas |
| Segredos no commit | nenhum |

---

## 8. O que ficou por fazer

### Depende de ti

| # | O quê | Porquê importa |
|---|---|---|
| 1 | **Os 9 campos de `business.ts`** | É o bloqueador de compliance mais alto que resta. Sem `privacyEmail` não existe forma de alguém exercer direitos RGPD. Os 5 campos de prosa precisam dos 3 idiomas — dá-me o PT e eu traduzo. |
| 2 | **Confirmar a retenção de backups do Supabase** | Database → Backups. Se for > 30 dias, o prazo que acabaste de declarar está errado. §5. |
| 3 | **Correr o procedimento de eliminação uma vez com conta de teste** | É a única forma de descobrir que uma cascata não é o que o documento assume, antes de o descobrires com uma pessoa real à espera. |
| 4 | **Passo 0 do procedimento** (consulta ao `information_schema`) | Fecha as duas incógnitas do D-7. Dois minutos. |
| 5 | **Revisão visual de `/planos` e do passo 18** | Mudaram de estrutura na Fase 2. Mobile e desktop. |

### Continua aberto no código

| Item | Estado |
|---|---|
| `subscriptions.plan` com os escalões eliminados | `BLOCKED` — H-1. Primeiro item da sessão do Stripe. |
| Eliminação self-service em `/conta` | Não existe. A política admite-o corretamente. |
| Tabela de registo de pedidos RGPD | Não existe. Precisa de decisão + migração. |
| 4 cartões "Método" com `href="#"` | E-7, não tocado — é UX, não uma alegação falsa. |
| `PLAN_PRICES` órfão em `quiz/lib/constants.ts` | Sem importadores. Limpeza para um commit futuro. |
| 13 erros de lint pré-existentes | Delta 0, como manda o BF-EOS. |

### Da auditoria de 28/08, ainda por tratar (fora do âmbito desta sessão)

Nada disto foi tocado e continua tal como está descrito em `docs/ANALISE-2026-08-28.md`, Parte 3:

- **O funil de email queima leads de forma irreversível** enquanto não houver `RESEND_API_KEY` — continua a ser a coisa mais urgente do projeto, e é anterior a toda esta reconciliação.
- O cron semanal grava `status = 'sent'` para emails que nunca saíram, e o `/admin/emails` conta-os como enviados.
- O passo das 72h não tem a guarda `hasWheelDiscount` que o das 48h tem.
- O cron semanal ignora `email_suppressions`.

---

## 9. Estado

| Entrega | Estado |
|---|---|
| Textos legais A–F, pt/en/es | `APPLIED` (commit `8973993`) |
| `minimumAge` = 18 · `retentionPeriod` = 30 dias | `APPLIED` |
| `business.ts` com valores por idioma | `APPLIED` |
| Mecanismo de secções escondidas | `APPLIED` |
| `AUDITORIA.md` — H-1, H-2, H-3 | `APPLIED` |
| Procedimento de eliminação de conta | `WRITTEN` — nunca corrido |
| Prazo de 30 dias cumprível na prática | `NOT VERIFIED` — depende da retenção de backups |
| Identificação legal da entidade | `BLOCKED(on dono — 9 campos)` |
| Verificação visual das páginas legais | `NOT VERIFIED` — sem browser neste ambiente |

**Estado final: `PARTIAL`.**

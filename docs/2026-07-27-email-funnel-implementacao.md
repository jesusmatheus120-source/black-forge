# Funil de email — Fase 3/4: Implementação

**Data:** 2026-07-27 · **Branch:** `feat/email-funnel`
**Referências:** `docs/2026-07-27-email-funnel-auditoria.md` (Fase 1, aprovada) · `docs/2026-07-27-email-funnel-adr.md` (arquitetura, aprovada após revisão crítica)

---

## 1. O que já existia e foi reaproveitado

- `src/lib/email/layout.ts` — layout HTML de marca, `renderButton`, `renderMarketingFooter`, `escapeHtml`. Usado tal como estava.
- `src/lib/email/client.ts` (`sendEmail()`) — único ponto de contacto com o Resend. Só um ajuste (ponto 6).
- Padrão de reserva-antes-de-enviar em `email_log` (já usado no `weekly-email`) — replicado para todos os emails do funil novo.
- Padrão de "granting now" do `special_consent` (`api/quiz/save/route.ts`) — replicado para o novo `rgpd_consent`.
- `generateWheelCode()` (roleta) — padrão copiado para `generateFunnelDiscountCode()`.
- `AuditLogSection.tsx` (admin) — padrão de tabela + filtro + paginação por `Link` reaproveitado no novo `/admin/emails` (mais simples ainda, por ser só leitura).
- Traduções de `quiz.step17.goalLabel` e `quiz.step07` — reutilizadas no email imediato em vez de duplicar rótulos.

## 2. Decisão sobre o desconto sem Stripe

Código único por lead (`generateFunnelDiscountCode()`, mesmo padrão `randomBytes` da roleta), gravado em `funnel_discount_codes` com `active = false` por omissão. Nenhum email (`+48h`, `+72h`) afirma que o desconto é resgatável hoje — a copy diz explicitamente "os pagamentos ainda não estão ligados nesta fase". `expires_at` é real (`funnel_started_at + 72h`), gravado na base de dados — a expiração anunciada no email de `+72h` não é encenada.

## 3. Máquina de estados e idempotência

`captured → nurturing → discount_offered → expired | converted | unsubscribed` (ver ADR). `funnel_state` é só um rótulo derivado — a autoridade real é `funnel_started_at` (tempo decorrido) cruzado com `email_log`. Idempotência garantida em três camadas:

1. **Entrada no funil:** `UPDATE ... WHERE funnel_started_at IS NULL` (atómico) + índice único em `lower(email)` — duas sessões anónimas com o mesmo email nunca entram as duas.
2. **Cada envio:** reserva-primeiro em `email_log` (`insert` com `status='pending'`, índice único por `(quiz_response_id, email_type, cycle_key)`) — só depois `sendEmail()`, só depois `update` do resultado.
3. **Cancelamento:** grava em `email_suppressions` por email normalizado — sobrevive a um lead que refaz o quiz noutra sessão.

## 4. SQL — `supabase/migrations/0011_email_funnel.sql` (WRITTEN)

- `quiz_responses`: `email`, `rgpd_consent*` (at/version/locale/origin/withdrawn_at), `funnel_state`, `funnel_started_at` + 3 índices (1 único, 2 parciais de performance).
- `email_log`: `user_id` passa a opcional, `quiz_response_id`, `recipient_email`, `status`, `error_message` + policy `_admin_select` (não existia nenhuma).
- `profiles`: `marketing_consent_withdrawn_at`.
- Tabelas novas: `email_suppressions`, `funnel_discount_codes` (RLS + policy `_admin_select` em ambas).

Fica **WRITTEN** — só corre quando aplicada manualmente no SQL Editor do Supabase.

## 5. Os 6 emails (PT — corpo completo em `messages/pt.json`, chave `email.funnel*`)

| Email | Assunto | Ideia central |
|---|---|---|
| Imediato | "O teu plano está a ser montado" | Refere objetivo, dias/semana e local de treino — prova que o quiz foi lido, sem revelar o plano |
| +1h | "O teu plano continua à espera" | Lembrete simples |
| +24h | "Como o teu plano foi construído" | O método — prova de valor, zero prova social |
| +48h | "10% reservado para ti" | Código único, honesto sobre não ser resgatável ainda |
| +72h | "O teu código expira dentro de horas" | Expiração real (`expires_at` na BD) |
| +7d | "Última vez que te escrevemos sobre isto" | Fecho, sem prometer mais contacto |

EN/ES têm as mesmas 6 chaves, mesmo tom, em `messages/en.json` e `messages/es.json`.

## 6. Cancelamento

Token HMAC generalizado (`user:<id>` ou `lead:<id>`), retrocompatível com links já enviados (payload sem `:` é tratado como `user:<id>`). `/unsubscribe` grava a data de cancelamento em coluna própria (nunca sobrescreve a data do consentimento original) e insere o email em `email_suppressions` — é essa tabela que o cron consulta antes de qualquer envio, por isso cobre também um lead que refaça o quiz noutra sessão com o mesmo email.

## 7. Ficheiros criados

```
supabase/migrations/0011_email_funnel.sql
src/lib/email/funnelSteps.ts
src/lib/email/funnelDiscountCode.ts
src/lib/email/templates/funnelImmediate.ts
src/lib/email/templates/funnelSimple.ts
src/lib/email/templates/funnel1h.ts
src/lib/email/templates/funnel24h.ts
src/lib/email/templates/funnel7dLast.ts
src/lib/email/templates/funnelDiscountEmail.ts
src/lib/email/templates/funnel48hDiscount.ts
src/lib/email/templates/funnel72hExpiry.ts
src/features/admin/lib/emailFunnelQueries.ts
src/features/admin/components/sections/EmailFunnelSection.tsx
docs/2026-07-27-email-funnel-auditoria.md
docs/2026-07-27-email-funnel-adr.md
docs/2026-07-27-email-funnel-implementacao.md (este ficheiro)
```

## 8. Ficheiros alterados

```
src/app/api/cron/abandoned-funnel/route.ts   — reescrito por completo (era o cron partido)
src/app/api/cron/weekly-email/route.ts       — +recipient_email no insert
src/app/api/quiz/save/route.ts               — grava rgpd_consent* e email normalizado
src/features/quiz/lib/validate.ts            — +MARKETING_CONSENT_VERSION
src/features/quiz/lib/associateSession.ts    — propaga consentimento quiz→conta
src/lib/email/client.ts                      — sentinel "no_provider"
src/lib/email/unsubscribeToken.ts            — token tipo:id, retrocompatível
src/lib/email/templates/weekly.ts            — ajuste de assinatura do unsubscribe
src/lib/email/templates/wheelResult.ts       — idem
src/app/[locale]/unsubscribe/page.tsx        — trata os dois tipos de token + supressão
src/app/api/wheel/spin/route.ts              — colisão de desconto via funnel_discount_codes
src/features/wheel/components/WheelAutoOpen.tsx — idem
src/app/admin/emails/page.tsx                — painel real (era "Brevemente")
vercel.json                                  — abandoned-funnel passa a horário
messages/{pt,en,es}.json                     — +6 chaves de email
```

## 9. Ficheiro removido

`src/lib/email/templates/discountOffer.ts` — superado pelo `funnel48hDiscount.ts`/`funnel72hExpiry.ts`; ficou sem nenhum import depois da reescrita do cron. `profiles.discount_offer_sent_at` (coluna) ficou órfã — deixei-a na base de dados (fix-forward, nunca se remove uma coluna só por deixar de se escrever nela); pode ser eliminada numa migração futura se quiseres.

## 10. Checklist de testes manuais (por fazer depois da migração ser aplicada)

- [ ] Aplicar `0011_email_funnel.sql` no SQL Editor do Supabase.
- [ ] Completar o questionário até ao passo 15 com o checkbox de marketing marcado; confirmar em `quiz_responses` que `rgpd_consent`, `rgpd_consent_at`, `rgpd_consent_version`, `email` ficam preenchidos.
- [ ] Correr `GET /api/cron/abandoned-funnel` manualmente (com o header `Authorization: Bearer <CRON_SECRET>`) e confirmar que o lead acima é reivindicado (`funnel_started_at` preenchido) e recebe o email imediato (verificar em `email_log`, `status='sent'` ou `'not_sent_no_provider'` se não houver `RESEND_API_KEY`).
- [ ] Repetir a chamada ao cron imediatamente a seguir — confirmar que **não** duplica o email imediato (mesma linha em `email_log`).
- [ ] Recuar `funnel_started_at` manualmente na BD para simular 48h decorridas; correr o cron; confirmar geração de código em `funnel_discount_codes` (`active=false`) e envio do email de desconto.
- [ ] Testar o link de cancelamento de um email do funil — confirmar `quiz_responses.funnel_state='unsubscribed'` e nova linha em `email_suppressions`.
- [ ] Completar o quiz de novo (sessão nova) com o mesmo email já cancelado — confirmar que o cron nunca o reivindica para o funil (ou, se reivindicar por `rgpd_consent`, que a supressão bloqueia o envio).
- [ ] Criar conta a partir de uma sessão anónima já com `rgpd_consent=true` — confirmar que `profiles.marketing_consent` passa a `true` (só se ainda estava `false`).
- [ ] Rodar a roleta com uma conta que já tenha `funnel_discount_codes` — confirmar erro `already_has_discount`. E o inverso: gerar código do funil para um lead cuja conta já rodou a roleta — confirmar que o passo `+48h` é saltado.
- [ ] Abrir `/admin/emails` como admin — confirmar que os cartões e a tabela mostram dados reais (não mais "Brevemente").
- [ ] Testar o link de unsubscribe de um email antigo (semanal/roleta, formato de token anterior) — confirmar que continua a funcionar.

## 11. Estado de cada peça

| Peça | Estado |
|---|---|
| Migração `0011` | `APPLIED` — corrida pelo dono no SQL Editor do Supabase (2026-07-27) |
| `rgpd_consent*` em `/api/quiz/save` | `APPLIED` — colunas já existem; falta `VERIFIED` (ver checklist) |
| Cron do funil (`abandoned-funnel` reescrito) | `APPLIED` no código; agendamento horário (`vercel.json`) só fica `APPLIED` no próximo deploy Vercel — até lá continua a correr no schedule antigo |
| Templates dos 6 emails (PT/EN/ES) | `WRITTEN` — por `VERIFIED` no primeiro envio real |
| Unsubscribe generalizado + supressão | `APPLIED` no código; por `VERIFIED` |
| Colisão roleta ↔ desconto do funil | `APPLIED` no código; por `VERIFIED` |
| `/admin/emails` | `APPLIED` — já pode mostrar dados reais |
| `sendEmail()` com sentinel `no_provider` | `APPLIED`, comportamento inalterado para chamadores existentes |
| `npm run build` | `VERIFIED` — PASS |
| `npx tsc --noEmit` | `VERIFIED` — PASS |
| `npm run lint` | `VERIFIED` — 13 erros pré-existentes, 0 introduzidos por este trabalho |
| Checklist de testes manuais (secção 10) | `BLOCKED(on dono)` — migração já aplicada, falta correr o checklist em ambiente real (inclui confirmar o deploy do `vercel.json` novo) |

## 12. Gates

- **RGPD:** só envia com `rgpd_consent=true` (com timestamp e versão), nunca a quem está em `email_suppressions`, cancelamento imediato e registado.
- **Conteúdo:** zero prova social nos 6 emails; `+24h` é prova de valor ("o método"), nunca testemunhos.
- **Desconto:** único por lead, `active=false` até Stripe existir, nenhuma promessa de resgate imediato.
- **Escopo:** questionário, gerador de planos e paywall não foram tocados — só a persistência (`/api/quiz/save`) e o que já era do domínio do email.
- **Handover:** este relatório assinala todos os ficheiros alterados para o outro programador do repositório.

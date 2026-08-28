# Procedimento manual de eliminação de conta

**Data:** 2026-08-28
**Estado:** `WRITTEN` — nunca foi corrido. Deixa de ser `WRITTEN` na primeira vez que o correres com sucesso.
**Porquê existe:** a Política de Privacidade passa a declarar **30 dias de retenção após a eliminação da conta**. Não existe eliminação automática nem self-service. Este procedimento é a única coisa que faz essa promessa ser verdade.

> ⚠️ **Nenhum agente pode correr isto.** Todo o SQL abaixo é para o SQL Editor do Supabase, corrido por ti.

---

## 0. Antes de tudo — o que sabes e o que não sabes

O grafo de eliminação abaixo foi lido diretamente das migrações `0002`–`0011`. **Duas tabelas não são verificáveis a partir do repositório** (é o D-7): `profiles` e `subscriptions` não têm `CREATE TABLE` versionado.

Isso significa duas coisas:

1. **Assumo** que `profiles.id` referencia `auth.users(id)` com `on delete cascade`. É o padrão do Supabase, mas **não está provado neste repositório**. O passo 2 confirma-o na prática.
2. **Não sei** se `subscriptions` tem `user_id` com cascade. O passo 1 verifica isso antes de apagares seja o que for.

Corre primeiro esta consulta, uma vez, para fechar as duas incógnitas:

```sql
-- Que chaves estrangeiras apontam para profiles e para auth.users,
-- e o que acontece quando o pai é apagado?
select
  tc.table_name        as tabela_filha,
  kcu.column_name      as coluna,
  ccu.table_schema || '.' || ccu.table_name as tabela_pai,
  rc.delete_rule       as ao_apagar_o_pai
from information_schema.table_constraints tc
join information_schema.key_column_usage kcu
  on tc.constraint_name = kcu.constraint_name
join information_schema.constraint_column_usage ccu
  on tc.constraint_name = ccu.constraint_name
join information_schema.referential_constraints rc
  on tc.constraint_name = rc.constraint_name
where tc.constraint_type = 'FOREIGN KEY'
  and (ccu.table_name in ('profiles', 'users') )
order by tabela_pai, tabela_filha;
```

**O que esperas ver** (confirmado pelas migrações):

| Tabela filha | Coluna | Pai | Ao apagar |
|---|---|---|---|
| `quiz_responses` | `user_id` | `profiles` | CASCADE |
| `training_plans` | `user_id` | `profiles` | CASCADE |
| `wheel_spins` | `user_id` | `profiles` | CASCADE |
| `email_log` | `user_id` | `profiles` | CASCADE |
| `admin_audit_log` | `actor_id` | `profiles` | **SET NULL** (deliberado — ver §5) |
| `profiles` | `id` | `auth.users` | CASCADE *(a confirmar)* |
| `subscriptions` | ? | ? | **desconhecido** |

**Se `subscriptions` não aparecer nesta lista**, não tem chave estrangeira para `profiles` e **não será apagada em cascata** — tens de a apagar à mão no passo 3.

---

## 1. Identificar a pessoa

```sql
-- Substitui o email. Guarda o id que sai daqui — é usado em todos os passos.
select id, email, full_name, role, created_at
from public.profiles
where lower(email) = lower('PESSOA@EXEMPLO.COM');
```

> Se `role` for `admin` ou `super_admin`, lê a §5 antes de continuar.

---

## 2. Inventário ANTES (a tua prova)

Corre isto e **guarda o resultado**. É o que te permite provar, mais tarde, o que existia e que foi apagado.

```sql
-- Substitui os dois valores nas duas primeiras linhas.
with alvo as (
  select 'ID-DO-PERFIL'::uuid as uid,
         lower('PESSOA@EXEMPLO.COM')   as mail
)
select 'profiles'              as tabela, count(*) from public.profiles p, alvo a where p.id = a.uid
union all select 'quiz_responses (com conta)',   count(*) from public.quiz_responses q, alvo a where q.user_id = a.uid
union all select 'quiz_responses (ANONIMAS)',    count(*) from public.quiz_responses q, alvo a where q.user_id is null and lower(q.email) = a.mail
union all select 'training_plans',               count(*) from public.training_plans t, alvo a where t.user_id = a.uid
union all select 'wheel_spins',                  count(*) from public.wheel_spins w, alvo a where w.user_id = a.uid
union all select 'email_log (por user_id)',      count(*) from public.email_log e, alvo a where e.user_id = a.uid
union all select 'email_log (por email)',        count(*) from public.email_log e, alvo a where lower(e.recipient_email) = a.mail
union all select 'funnel_discount_codes',        count(*) from public.funnel_discount_codes f
             where f.quiz_response_id in (select q.id from public.quiz_responses q, alvo a
                                          where q.user_id = a.uid or lower(q.email) = a.mail)
union all select 'admin_audit_log (como ator)',  count(*) from public.admin_audit_log l, alvo a where l.actor_id = a.uid
union all select 'email_suppressions (MANTER)',  count(*) from public.email_suppressions s, alvo a where lower(s.email) = a.mail;
```

---

## 3. A eliminação

### Ordem, e porquê

A ordem importa por uma razão só: **as linhas anónimas de `quiz_responses` não estão ligadas a `profiles`**, portanto não são apagadas pela cascata. Se apagares a conta primeiro, perdes o `user_id` que te ajuda a encontrá-las e ficas só com o email.

É o furo mais fácil de deixar aberto, e é o pior: essas linhas contêm `sensitive_answers` — as limitações físicas, dados do artigo 9.º. Acontece sempre que a pessoa respondeu ao questionário em mais do que um browser, ou antes de criar conta e outra vez depois.

### 3.1 — Linhas anónimas do questionário (PRIMEIRO)

```sql
-- Cascata: apaga também email_log.quiz_response_id e funnel_discount_codes
-- que dependam destas linhas (ambos ON DELETE CASCADE, migração 0011).
delete from public.quiz_responses
where user_id is null
  and lower(email) = lower('PESSOA@EXEMPLO.COM')
returning id, email, funnel_state, created_at;
```

### 3.2 — `subscriptions`, se não tiver cascata

**Só se o passo 0 mostrou que `subscriptions` não tem FK para `profiles`.**

```sql
delete from public.subscriptions
where user_id = 'ID-DO-PERFIL'::uuid
returning id, plan, status;
```

### 3.3 — A conta (cascata para tudo o resto)

```sql
-- Isto apaga profiles e, em cascata: quiz_responses (as que têm user_id),
-- training_plans, wheel_spins, email_log. admin_audit_log.actor_id
-- passa a NULL em vez de desaparecer (ver §5).
delete from auth.users
where id = 'ID-DO-PERFIL'::uuid;
```

> **Se este comando falhar por permissões**, apaga primeiro `public.profiles` (mesma cascata para as tabelas de `public`) e depois remove o utilizador pelo painel: **Authentication → Users → … → Delete user**.

### 3.4 — Restos no `email_log` sem `user_id`

O `email_log` do funil grava `recipient_email` e pode ter linhas ligadas só à linha de quiz (já apagada em cascata). Esta é a rede de segurança:

```sql
delete from public.email_log
where user_id is null
  and quiz_response_id is null
  and lower(recipient_email) = lower('PESSOA@EXEMPLO.COM')
returning id, email_type, status, sent_at;
```

---

## 4. Inventário DEPOIS (verificação)

Corre **exatamente a mesma consulta do passo 2**.

**Resultado correto:** todas as linhas a `0`, **exceto**:

| Linha | Valor esperado | Porquê |
|---|---|---|
| `email_suppressions (MANTER)` | 0 ou 1 | Ver §5. Se a pessoa alguma vez cancelou, **tem de ficar**. |
| `admin_audit_log (como ator)` | 0 | O `actor_id` passou a NULL, por isso já não conta como dela — mas as linhas continuam lá. Correto. |

Se alguma outra linha não estiver a `0`, **não fecheste a eliminação**. Não respondas à pessoa antes de estar tudo a zero.

---

## 5. O que **não** se apaga, e a justificação

### `email_suppressions` — fica

É a lista de "nunca mais contactar". Se a apagares, e a pessoa alguma vez voltar a responder ao questionário com o mesmo email, **volta a entrar no funil de emails**. Apagar esta linha é reverter um pedido de oposição ao tratamento.

O RGPD prevê-o: o artigo 21.º, n.º 3 obriga a deixar de tratar os dados para marketing direto, e para garantir isso é preciso guardar o mínimo que permita reconhecer o pedido — neste caso, o email. É retenção com fundamento, não incumprimento.

**Se a pessoa pedir explicitamente que também esse registo seja apagado**, explica-lhe que isso significa que pode voltar a receber emails se voltar a usar o site. Só apaga com essa confirmação:

```sql
delete from public.email_suppressions
where lower(email) = lower('PESSOA@EXEMPLO.COM');
```

### `admin_audit_log` — fica, com o ator anonimizado

`actor_id` é `ON DELETE SET NULL` (migração `0006`), por desenho: o log de auditoria não pode ser apagável pela pessoa cujas ações regista, ou deixa de ser um log de auditoria. Depois da eliminação, as linhas mantêm-se sem apontar para ninguém.

**Se a pessoa era admin**, verifica antes de apagar se o `metadata` das linhas não guarda o email dela em texto:

```sql
select id, action, metadata, created_at
from public.admin_audit_log
where actor_id = 'ID-DO-PERFIL'::uuid
   or metadata::text ilike '%PESSOA@EXEMPLO.COM%'
order by created_at desc;
```

Se guardar, essas ocorrências têm de ser tratadas à parte — diz-me e escrevo o `update` para as anonimizar sem destruir o registo da ação.

---

## 6. Os 30 dias

A política declara que os dados são guardados **30 dias após a eliminação da conta**. Este procedimento apaga tudo de imediato, o que **cumpre com folga** — 0 dias é menos do que 30.

O que os 30 dias cobrem, na prática, são as cópias de segurança do Supabase, que não controlas linha a linha e que só expiram com a rotação normal.

**Confirma isto uma vez** no painel do Supabase: *Database → Backups*. Se a retenção de backups do teu plano for **superior a 30 dias**, o prazo declarado na política está errado e tem de ser alterado para o valor real. É o único ponto deste procedimento que pode invalidar a promessa que vais publicar.

---

## 7. Registo (faz sempre)

Não existe nenhuma tabela para isto — não a crio sem tu decidires. Por agora, guarda num sítio fixo, por cada pedido:

- Data do pedido e canal (email de quem, para onde)
- Email e `id` do perfil
- Data de execução
- O inventário **antes** e **depois** (passos 2 e 4)
- Se `email_suppressions` foi mantida ou apagada, e porquê
- Data em que confirmaste a eliminação à pessoa

O RGPD dá-te **um mês** para responder (artigo 12.º, n.º 3). Este procedimento demora minutos — o risco não é o tempo de execução, é o pedido ficar esquecido numa caixa de correio.

---

## 8. O que falta, e que não resolvo aqui

| Item | Estado |
|---|---|
| Eliminação self-service a partir de `/conta` | Não existe. A Política de Privacidade §7 admite-o. |
| Tabela de registo de pedidos RGPD | Não existe. Precisa de decisão tua + migração. |
| Eliminação automática por inatividade | Não existe, e a política diz isso corretamente. |
| Retenção de backups do Supabase confirmada | **`NOT VERIFIED`** — §6. É a única coisa que pode tornar falso o prazo de 30 dias. |
| Este procedimento alguma vez corrido | **`WRITTEN`** — nunca. |

> **Sugestão:** corre-o uma vez de ponta a ponta com uma conta de teste que crias de propósito (faz o questionário com consentimento, roda a roleta, gera o plano). É a única forma de descobrires que uma cascata não é o que este documento assume, antes de o descobrires com uma pessoa real à espera de resposta.

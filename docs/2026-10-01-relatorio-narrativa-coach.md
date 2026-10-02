# RELATÓRIO — NARRATIVA DO COACH (BFApp = coach pessoal com IA)

**Fase iniciada:** 2026-10-01 · **QA e fecho:** 2026-10-02 · **Estado: FECHADA — QA aprovado pelo dono a 2026-10-02**
**Branch:** `feat/narrativa-coach-bfapp` — **sem merge para `main`**
**Ponto de partida:** `docs/2026-10-01-auditoria-mestra-bfapp.md`
**Ponto de retoma:** `docs/ESTADO-NARRATIVA-COACH.md`

---

## 1. O que mudou

O site contava duas histórias opostas: "coach" na homepage, e "não é
inteligência artificial / calistenia e treino militar" nas outras páginas.
O dono escolheu o **Caminho A**: o site conta o BFApp como **coach pessoal
com IA** — treino em casa, no parque ou no ginásio, alimentação, registo,
dashboards, progresso e adaptação por conversa.

Ideia central: **"Deixas de decidir o que fazer. Continuas a ser tu a fazer."**
Adaptação: **um só mecanismo** — o questionário dá o primeiro contexto;
depois diz-se ao coach o que mudou.

Toda a copy está no presente. O que o site afirma e ainda não existe está
inventariado em `src/lib/launchGate.ts` e **bloqueia o deploy público**
(secção 6).

## 2. Páginas

| Página | Estado |
|---|---|
| `/` | Reconstruída: 13 capítulos (hero → manifesto → contexto → coach → treino → alimentação → registo → progresso → adaptação → todos os dias → planos → perguntas → fecho) |
| `/como-funciona` | Reescrita como "um dia com o BFApp" (07:30 → domingo) + questionário + plano de exemplo + "o que faz / o que não faz" + perguntas |
| `/planos` | Reescrita: um preço, BFApp completo, três periodicidades, comparação coach vs plano genérico |
| `/historias` | Reescrita: 6 situações comuns (não clientes, não testemunhos), cada uma com exemplo de conversa |
| `/perguntas` | Categorias novas (BFApp, coach, treino, alimentação, progresso, planos, começar) + mitos + linha do tempo + JSON-LD |
| `/login`, `/registo` | `AuthLayout` com painel de média e frase editorial |
| `/conta` | Navbar + cabeçalho editorial; sem "em desenvolvimento" — **APPLIED**, não VERIFIED (sem sessão de teste) |

## 3. Componentes

- **Novos:** `homepage/*` (14 secções), `bfapp/EcraBFApp.tsx` +
  `bfapp/EcrasBFApp.tsx` (UI conceptual UI-01…UI-06 com selo "Conceito"),
  `ui/MediaEspaco.tsx`, `lib/launchGate.ts`
- **Registo de média:** `lib/assets.ts` — 17 espaços usados + 14 capturas `ECRAS_BFAPP` (há mais 3 entradas, 40–42, que nenhuma página usa — ver §8)
- **Copy:** fontes em `scripts/copy-narrativa/*.json`, aplicadas com
  `merge.py` (paridade de chaves PT/EN/ES); namespaces antigos removidos com
  `limpar.py`
- **Nav:** CTA "Começar" leva ao questionário (desktop e mobile)

## 4. Contradições eliminadas (auditoria mestra, secção B)

Verificado a 2026-10-02 sobre `messages/pt.json`, excluindo questionário,
legal, emails e roleta (fora do âmbito):

| Id | Problema | Estado |
|---|---|---|
| B1 | "Não é inteligência artificial" | Removido — 0 ocorrências |
| B2 | "IA" ausente do site | Hero, coach, perguntas e metadados dizem-no |
| B3 | "Calistenia e treino militar" como definição | Removido das páginas públicas (sobra `method.p0` no questionário — ver §8) |
| B4 | Funcionalidades inexistentes mostradas como reais | Mostradas como UI conceptual com selo e listadas no `launchGate` |
| B5 | "Shadow boxing" no plano de exemplo | Perfil de exemplo passou a experiência `never`; já não aparece |
| B6 | Modelo de negócio contraditório | Uma só versão: questionário → resumo → pagar |
| B7 | Ginásio prometido sem catálogo | Mantido como promessa, **bloqueado em L8** |
| B8 | Dois mecanismos de adaptação | Um só mecanismo |
| B9 | Copy de roadmap visível | 0 ocorrências de "em desenvolvimento" / "em breve" / "próxima evolução" nas páginas públicas |
| B10 | Hero não diz o que é | "O BFApp é o teu coach pessoal com inteligência artificial…" |

## 5. O que continua conceptual

- **14 ecrãs do BFApp** (UI-01…UI-06 e variantes): componentes React com
  dados de exemplo e selo `UI-0x · CONCEITO`. Passam a captura real quando
  `ECRAS_BFAPP` tiver o ficheiro.
- **17 espaços de média**: espaço reservado com ficha de produção visível
  (selo `FOTOGRAFIA · n` / `VÍDEO · n`). Lista em `docs/ASSET-LIST-WEBSITE.md`.
- **Plano de exemplo** em `/como-funciona`: gerado pelo motor real a partir
  de um perfil de exemplo (não é ilustração).

## 6. O que depende do BFApp — `launchGate.ts` (bloqueia deploy público)

| Id | Funcionalidade | Estado |
|---|---|---|
| L1 | Coach com IA — conversa com contexto | por construir |
| L2 | Adaptação do plano por conversa | por construir |
| L3 | Marcar treino como feito + histórico | por construir |
| L4 | Alimentação: registo + sugestões | por construir |
| L5 | Dashboard de treino (UI-05) | por construir |
| L6 | Dashboard de alimentação (UI-06) | por construir |
| L7 | Progresso completo (UI-04) | por construir |
| L8 | Catálogo de ginásio | parcial (só peso corporal) |
| L9 | Pagamentos Stripe + desbloqueio + cancelamento | por construir |
| L10 | Capturas reais UI-01…UI-06 | por construir |
| L11 | Fotografia e vídeo definitivos | por construir |

Junta-se a `IN_DEVELOPMENT_FEATURES` em `lib/pricing.ts`. **O site não pode
ir a público enquanto qualquer um destes estiver aberto.**

## 7. QA — 2026-10-02

**Método:** Chromium headless (Playwright) contra `npm run dev`, a 390×844
e 1440×900. Em cada página: percorrer a página inteira (dispara as
animações de entrada), capturas por segmentos, medir `scrollWidth`,
elementos fora do viewport, texto cortado, títulos com opacidade 0, erros
e avisos de consola, respostas HTTP ≥ 400, e todos os links internos.
Interações: menu mobile, todas as pills, primeiro acordeão, CTA flutuante,
barra sticky da `/perguntas` a descer e a subir. EN/ES: mesma bateria +
varrimento de texto português visível e em `aria-label`/`alt`/`placeholder`.

**Cobertura:** 7 páginas × 3 idiomas × 2 tamanhos = **42 combinações**.
`/conta`: só o redirecionamento sem sessão (ver §8).

### Problemas encontrados e corrigidos

| Id | Sev. | Problema | Onde | Idioma · ecrã | Correção | Commit |
|---|---|---|---|---|---|---|
| QA-01 | **P0** | Menu mobile sem links — drawer com a altura da barra | todas as páginas | todos · mobile | Overlay e drawer em portal para `body` (`MobileNav.tsx`) | `084c432` |
| QA-02 | **P0** | Homepage abria a meio (scrollY 4780) | `/` | todos · mobile | `PillNav` faz só scroll horizontal da fila | `084c432` |
| QA-03 | **P0** | Nav, rodapé e metade do texto em PT | todas | EN, ES · ambos | `setRequestLocale` no layout `[locale]` e nas 21 páginas | `87484d4` |
| QA-04 | P2 | Barra sticky desalinhada com o nav | `/perguntas` | todos · ambos | `top` segue `--topo-sticky` (NavShell) | `bb4f0f5` |
| QA-05 | P3 | Pill ativa não voltava à 1.ª categoria | `/perguntas` | todos · ambos | `useSeccaoAtiva` repõe a 1.ª no topo | `bb4f0f5` |
| QA-06 | P2 | "1 exercícios ficaram fora" | `/como-funciona` | PT, EN, ES · ambos | Plural ICU | `bb4f0f5` |
| QA-07 | P3 | Rodapé a 128px, secções a 48px | todas | todos · desktop | `max-w-[110rem]` | `bb4f0f5` |
| QA-08 | P3 | Selo da ficha do hero tapado pelo nav | 4 heros | todos · ambos | `classeTopo` `pt-16` nos heros | `084c432` |
| QA-09 | P2 | Ficha do hero sobreposta ao título | `/planos` | todos · mobile | Ficha a 3 linhas em mobile com texto por cima | `bb4f0f5` |
| QA-10 | P3 | Ficha do 103 com nota interna | `/historias` | todos · ambos | Ficha de produção real | `bb4f0f5` |
| QA-11 | P3 | Logo sobreposto à ficha do painel | `/login`, `/registo` | todos · desktop | `classeTopo="pt-24"` | `37b14c1` |

**Totais:** 3 P0 · 0 P1 · 3 P2 · 5 P3. Corrigidos: 11/11. O dono aceitou
as 11 correções a 2026-10-02.

Cada correção foi retestada na página afetada e a bateria completa voltou a
correr em EN/ES depois da #4.

### Resultado final (VERIFIED no browser, dev)

| Verificação | Resultado |
|---|---|
| Scroll horizontal | **0** em 42/42 |
| Erros/avisos de consola | **0** em 42/42 |
| Respostas HTTP ≥ 400 | 0 |
| Links internos | todos os de cada página testados (até 30 por ronda), 0 partidos |
| Texto cortado | 0 (os "Mito:/Realidade:" detetados são `sr-only`, de propósito) |
| Português em EN/ES | 0 fora dos espaços reservados |
| Menu mobile | links, idioma, legais, Entrar/Começar visíveis |
| Pills | Treino (3) e Adaptação (5): cada clique troca foto + ecrã |
| Acordeões | abrem (`aria-expanded=true`) |
| CTA flutuante | aparece depois do hero; inverte em folha clara |
| Sticky | `/perguntas` medida: cola a 0 / 65 / 73 px conforme o nav. Colunas sticky da homepage (Registo, Progresso, Perguntas) presentes; não medidas uma a uma |
| Capítulo Coach | **eyebrow e ficha já não chocam** (desktop e mobile) |

**Gates:** `tsc` 0 · `eslint` 9 erros, **todos pré-existentes** (mesmo
número com e sem as alterações; `MobileNav` tinha 3 antes) · `npm run
build` ✓ · `contraste.mjs` OK. Locale verificado também em `next start`
(produção): `/en` e `/es` sem português.

## 8. Problemas ainda existentes — fora do âmbito, à espera de decisão

- **`/conta` com sessão: `BLOCKED(on conta de teste)`.** Sem sessão
  redireciona para `/pt/login` (307, verificado). Testar com sessão exige
  criar uma conta na base Supabase real — ação do dono.
- **Questionário:** passo 3 "Estética militar", passo 16 `method.p0`
  "Calistenia" e badge "BLACK FORGE ANALYSIS", passo 17 `.selo-futuro`
  "Em desenvolvimento" / "Ainda não é possível pagar".
- **Legal:** Termos (`legal.terms.sections.6`) dizem "calistenia e estilo
  militar"; Privacidade diz IA/Stripe "planeado" — atualizar quando L1/L9
  existirem.
- **Emails / roleta:** "pagamentos ainda não estão ligados".
- **`CLAUDE.md`:** ainda diz "BFApp nunca no hero" (exceção consciente
  pedida pelo dono) e não menciona `launchGate.ts`. Atualização do dono.
- **Fichas dos espaços reservados ficam em português nos 3 idiomas** — são
  notas de produção internas, desaparecem quando o asset entra.
- **Registo morto:** `PROCESSO_COMO_FUNCIONA` (40–42) em `assets.ts` não é
  usado por nenhuma página. Remover numa limpeza.
- **Ecrãs conceptuais com área vazia** (Coach, Alimentação) em mobile:
  a moldura tem proporção fixa e a conversa assenta em baixo. Aceitável
  como conceito; desaparece com as capturas reais.

- **Lacuna no `launchGate`:** a copy afirma que "o BFApp funciona no
  browser do telemóvel e do computador, em português, inglês e espanhol"
  (`planos.inclui.nota`, `perguntas.itens.bfapp.q5.r`). Isto é uma
  afirmação sobre o BFApp e **não está em L1–L11**. Recomenda-se acrescentar
  um L12 (BFApp web e trilingue) quando o dono autorizar mexer no
  `launchGate`. Não foi alterado.

## 9. Avisos de handover (há outro programador no repositório)

- **Refactor largo:** as 21 páginas de `src/app/[locale]/` passaram a chamar
  `setRequestLocale` (uma linha cada; 5 delas passaram a receber `params`).
  Algumas páginas passaram a ser geradas estaticamente por idioma
  (`registo`, `manutencao`, `recuperar-password`).
- `MobileNav` desenha overlay e drawer num **portal** em `document.body`.
- `NavShell` escreve a variável CSS `--topo-sticky` no `<html>`; qualquer
  barra sticky nova deve usá-la em vez de um `top` fixo.
- `ImagemEmFalta` / `MediaFullBleed` têm a prop nova `classeTopo`.

## 10. Assets da estrutura final

Lista e fichas em **`docs/ASSET-LIST-WEBSITE.md`** (reescrita a 2026-10-02 a
partir do código, por categoria):

| Cat. | O quê | Quantos |
|---|---|---|
| A | Independentes da app — **já podem ser produzidos** | 3 vídeos (6, 101, 102) · 14 fotografias (103, 24–27, 22, 17, 50–55, 60) · 6 logos |
| B | Dependem do BFApp real — `BLOCKED(on BFApp)` | 14 capturas (UI-01…UI-06 e variantes) |
| C | UI conceptual no site com selo "Conceito" | os 14 ecrãs de B + exemplos de conversa |
| D | Não produzir | 40–42, lista antiga, mockups a fingir capturas, prova social |

Nenhum produzido.

## 11. Verificação final de consistência — 2026-10-02

| Par | Resultado |
|---|---|
| Código ↔ relatório | Ordem dos 13 capítulos da homepage confere com `page.tsx`; 11 correções presentes nos commits indicados; árvore limpa |
| Código ↔ asset list | Os 17 espaços e as 14 capturas da lista são exatamente os renderizados (levantados de `assets.ts` + usos em `src/`); 40–42 assinalados como não usados |
| Narrativa ↔ `launchGate` | Afirmações sobre coach, memória, adaptação, alimentação, dashboards, progresso, ginásio e pagamentos cobertas por L1–L9; **uma lacuna** (BFApp web/trilingue — §8) |
| Narrativa ↔ asset list | Cada capítulo com média tem o seu espaço; capítulos só com ecrã (Registo, Progresso, Adaptação, Ciclo) não pedem fotografia |
| Copy pública ↔ auditoria | B1–B10 resolvidos (§4) |

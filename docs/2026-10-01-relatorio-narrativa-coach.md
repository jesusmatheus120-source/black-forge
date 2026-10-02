# RELATÓRIO — NARRATIVA DO COACH (BFApp = coach pessoal com IA)

**Fase iniciada:** 2026-10-01 · **QA e fecho:** 2026-10-02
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
| `/conta` | Navbar + cabeçalho editorial; sem "em desenvolvimento" |

## 3. Componentes

- **Novos:** `homepage/*` (14 secções), `bfapp/EcraBFApp.tsx` +
  `bfapp/EcrasBFApp.tsx` (UI conceptual UI-01…UI-06 com selo "Conceito"),
  `ui/MediaEspaco.tsx`, `lib/launchGate.ts`
- **Registo de média:** `lib/assets.ts` (17 espaços + 14 capturas `ECRAS_BFAPP`)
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

| # | Problema | Onde | Correção | Commit |
|---|---|---|---|---|
| 1 | **Menu mobile sem links** — o drawer ficava com a altura da barra; só "Entrar"/"Começar" visíveis, sobrepostos ao hero | todas as páginas, mobile | Overlay e drawer em portal para `body` (o `backdrop-filter` do nav e o `transform` do NavShell prendiam o `fixed`) | `084c432` |
| 2 | **Homepage abria a meio** (scrollY 4780) em mobile | `/`, mobile | `PillNav` faz só scroll horizontal da fila; `scrollIntoView` mexia na página | `084c432` |
| 3 | Selo da ficha do hero tapado pelo nav | heros, todas | Padding de topo na ficha do espaço reservado (só heros) | `084c432` |
| 4 | **EN e ES com nav, rodapé e metade do texto em português** | `/en/*`, `/es/*` | `setRequestLocale` no layout `[locale]` e nas 21 páginas | `87484d4` |
| 5 | Barra sticky da `/perguntas` a flutuar com faixa de conteúdo por cima (nav escondido) / tapada (nav visível) | `/perguntas` | `top` segue o nav via `--topo-sticky`, escrito pelo NavShell | `bb4f0f5` |
| 6 | Pill ativa da `/perguntas` não voltava à 1.ª categoria no topo | `/perguntas` | `useSeccaoAtiva` repõe a 1.ª acima da faixa de leitura | `bb4f0f5` |
| 7 | "1 exercícios ficaram fora deste plano" | `/como-funciona` | Plural ICU nas 3 línguas | `bb4f0f5` |
| 8 | Rodapé alinhado a 128px, secções a 48px | todas, desktop | Rodapé com a largura das secções (`max-w-[110rem]`) | `bb4f0f5` |
| 9 | Ficha do hero sobreposta ao título | `/planos`, mobile | Ficha a 3 linhas em mobile quando há texto por cima | `bb4f0f5` |
| 10 | Ficha do 103 com nota interna ("Ficha de produção na Fase 5") | `/historias` | Ficha de produção real | `bb4f0f5` |
| 11 | Logo sobreposto à ficha do painel | `/login`, `/registo`, desktop | `classeTopo="pt-24"` no painel | `37b14c1` |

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

Lista completa e fichas em **`docs/ASSET-LIST-WEBSITE.md`** (reescrita a
2026-10-02 a partir do código): **3 vídeos** (6, 101, 102) · **14
fotografias** (103, 24–27, 22, 17, 50–55, 60) · **14 capturas do BFApp** ·
**6 versões de logo**. Nenhum produzido.

# Handover — implementação da nova homepage (redesenho benchmarked no WHOOP WEBSITE)

**Data:** 2026-09-14, atualizado a 2026-09-15 com a ronda de revisão de código.
**Modo:** implementação. Plano completo em `/home/matheusj83/.claude/plans/radiant-soaring-firefly.md`.
**Branch:** `feat/redesenho-nova-direcao`. **Já commitado** (3 commits, ver secção 8) e já em `origin`. **Sem push para `main`** — o merge fica para o dono.

---

## 1. O que mudou, em uma frase

A homepage (`src/app/[locale]/page.tsx`) deixou de ser Hero → Como funciona → O método e passou a 9 blocos, reconstruídos a partir de investigação direta (vídeo real do `whoop.com`) do WHOOP WEBSITE: **Nav (CTA persistente) → Hero → Como funciona (absorve O método) → O sistema → Planos (compacto) → BFApp (revelação) → Porquê o Black Forge → Afirmação de contraste → Planos (completo)**. Nenhum texto, imagem, código ou elemento de identidade da WHOOP foi copiado — só a lógica de arquitetura, ritmo e uso de imagem.

## 2. Ficheiros alterados

### Documentação
- `CLAUDE.md` — regra do hero atualizada; entrada nova para "BFApp"; nota sobre `.cartao-claro`.
- `docs/2026-08-29-decisoes-visao-coach.md` — Decisão 4 dividida.
- `docs/ESTADO-2026-09-13.md` — §4 estendida (imagens 7-17); nota cruzada no logótipo.
- `docs/2026-09-14-whoop-website-analise-direta-video.md` — mapeamento de assets atualizado, ficha do Asset 1 reescrita.
- `docs/2026-09-14-progresso-implementacao-homepage.md` — checkpoint intermédio (pode ser apagado, este ficheiro substitui-o).

### Sistema visual
- `src/app/globals.css` — `.cartao-claro`, `--color-linha-clara`.
- `src/components/ui/ImagemEmFalta.tsx` — `tipo` alargado com `'vídeo'`.

### Componentes partilhados novos
- `src/lib/motion.ts` (novo)
- `src/components/ui/Carousel.tsx` (novo)
- `src/components/ui/Tabs.tsx` (novo)
- `src/components/layout/NavbarCtaButton.tsx` (novo)

### Secções da homepage (todas novas)
`src/features/landing/components/homepage/{HeroSection,ComoFuncionaSection,SistemaSection,PlanosTeaserSection,BFAppRevealSection,PorqueBlackForgeSection,PorqueBlackForgeAccordion,ContrasteSection,PlanosCompletoSection}.tsx`

### Ficheiros existentes modificados
- `src/app/[locale]/page.tsx` — recomposto, agora um Server Component fino.
- `src/components/layout/Navbar.tsx` — o botão "Registar" passa a `<NavbarCtaButton>`.
- `src/features/landing/components/{PlanosPage,HowItWorksPage,StoriesPage,FAQPage}.tsx` — `anim()` local substituído pelo import de `@/lib/motion` (comportamento preservado, ver secção 4).
- `messages/{pt,en,es}.json` — 6 namespaces novos (`sistema`, `planosTeaser`, `bfappReveal`, `porqueBlackForge`, `contraste`, `planosCompleto`).

**Nada apagado.** `method.title` ficou por usar como título próprio mas a chave não foi removida do JSON (ver secção 5).

## 3. Decisões implementadas, e onde divergi do plano original

O plano escrito antes de começar (`radiant-soaring-firefly.md`) previa algumas coisas que, ao ler o código real, se revelaram diferentes. Registo aqui as divergências, porque nenhuma foi decisão minha silenciosa — são ajustes de execução ao encontrar factos que o plano não tinha:

1. **O Nav partilhado tem lógica de autenticação** (Entrar/Registar ou menu de utilizador), usado em todas as páginas — não só um botão simples como o plano assumia. O comportamento de "ganha peso ao sair do hero" ficou isolado ao botão "Registar" existente (`NavbarCtaButton`), via `IntersectionObserver` sobre uma sentinela (`#hero-sentinela`) que só existe na landing — nas outras páginas o observer nunca dispara, e o botão fica exatamente como sempre esteve. **Nenhuma outra página muda de comportamento.**
2. **"Como funciona" e "O método" não se fundem 1-para-1** — são conceitos diferentes (processo vs. conteúdo do catálogo). A fusão foi estrutural (uma secção só, um ritmo, sem o segundo título grande "O Método" repetido) em vez de inventar copy nova a ligar cada passo a um pilar. `method.title` fica na chave, só deixa de ser mostrado como título.
3. **As chaves reais de pricing não eram as que o plano assumia** — `pricingPage.periods.{id}.label` (não `pricingPage.{id}`) e `pricingPage.plans.savingBadge` (não `pricingPage.savingBadge`), `pricingPage.included.*`/`pricingPage.soon.*` (não `pricingPage.emDesenvolvimento.*`). Corrigido ao ler `PlanosPage.tsx` antes de escrever `PlanosCompletoSection.tsx`.
4. **Dois erros reais de contraste** apareceram nos tons secundários do cartão claro (`rgba(10,10,12,0.5)` e `0.55` falhavam AA — 3.62:1 e 4.27:1). Corrigidos para `0.62` (5.43:1) nos 3 sítios onde apareciam, verificado por cálculo manual antes e depois.
5. **A secção "em desenvolvimento" de `/planos` usa ícones ❌** por item — confirmado ao ler o código. A nova secção `PlanosCompletoSection` **não copia esse padrão** — é só texto, como pediste explicitamente ("sem ícones ❌/✅"). `/planos` em si não foi tocado.

## 4. Verificações realizadas

| Gate | Resultado |
|---|---|
| `npx tsc --noEmit` | **PASS** — limpo, corrido 3× ao longo da implementação |
| `npm run build` | **PASS** — 84/84 páginas, corrido 2× |
| `node scripts/contraste.mjs` | **PASS** — 0 FALHA (depois da correção da secção 3.4) |
| `npm run lint` | **13 erros — igual à baseline documentada, delta 0** |
| Paridade i18n pt/en/es | **1189 / 1189 / 1189 — script próprio, zero divergência** |
| Servidor de dev + `curl` às 3 locales | **PASS** — 200 em `/pt`, `/en`, `/es`, zero erros/avisos no log do servidor |
| Conteúdo renderizado (inspeção do HTML servido) | **Confirmado**: as 12 novas etiquetas `ImagemEmFalta` (1, 7-17) aparecem com o número, tipo e descrição corretos; `role="tablist"`/`role="tab"` (3×)/`role="tabpanel"` (1×, só o ativo); `aria-roledescription="carousel"`; accordion mobile; CTA "Registar" |

**O que não foi verificado**: nenhuma sessão desta implementação teve um browser real — a verificação acima é inspeção do HTML servido, não visual. Confirma que nada está partido (sem erros, sem chaves em falta, estrutura semântica correta), mas **não confirma a composição visual, os crops de imagem, nem a animação em movimento**. Isso continua a ser trabalho do dono, tal como já era convenção neste projeto para a Fase F.

## 5. Problemas encontrados, sem gravidade

- `method.title` (i18n) fica órfão — não é mostrado em lado nenhum agora, mas não foi apagado (ver secção 3.2). Sem risco, só ocupa espaço no ficheiro.
- As 3 cópias existentes do padrão de accordion (`FAQPage`, `PlanosPage`, e agora `PorqueBlackForgeAccordion`) continuam por consolidar — decisão deliberada de adiar, registada no plano como ticket separado.

## 6. Assets pendentes — lista final, 11 espaços

Todos os briefs completos (15+ pontos cada) estão em `docs/2026-09-14-whoop-website-analise-direta-video.md`, secção 5. Resumo de localização e estado:

| # | Onde | Tipo | Estado |
|---|---|---|---|
| 7 | Hero, fundo | fotografia | Por produzir — condições novas do CLAUDE.md aplicadas na ficha |
| 8-11 | O sistema, 4 painéis | fotografia | Por produzir |
| **12** | **BFApp reveal, ecrã Coach** | **captura de interface** | **`BLOCKED(on coach existir)` — NÃO produzir agora, só depois de o coach conversacional ser real** |
| 13 | BFApp reveal, fundo | fotografia OU vídeo curto | Por produzir |
| 14-16 | Porquê o Black Forge, 3 separadores | fotografia | Por produzir (15 é o separador em tratamento claro) |
| 17 | Planos completo, contexto | fotografia | Por produzir |

**10 fotografias/vídeos a produzir já, 1 captura bloqueada até o coach existir.** Nenhuma imagem final foi criada nesta implementação — todos os 11 espaços usam `ImagemEmFalta` (ou a variante `vídeo`), com número, tipo, proporção e descrição visível, exatamente como as 6 imagens que já estavam pendentes desde a F2/F3.

## 7. Próximo passo

1. **O dono vê isto no browser** — desktop e mobile, com `prefers-reduced-motion` ligado e desligado — antes de confiar na composição visual.
2. **O dono fornece as 10 imagens/vídeo** (não a #12) quando entender — sem pressa, como já combinado.
3. **Quando o coach existir de facto**, a imagem #12 pode ser capturada.

**Nenhuma funcionalidade futura (coach, memória, nutrição persistente, tracking avançado) foi implementada de verdade — todo o conteúdo novo é exemplo fixo, sem ligação a nenhuma lógica real.**

---

## 8. Ronda de revisão de código (2026-09-15) — antes de considerar isto pronto para `main`

Corri `/code-review high` sobre os dois commits desta linha de trabalho. 10 observações; resolvi 8, decidi conscientemente não mexer numa, e uma é só uma nota.

**Corrigidas:**
1. `Carousel.tsx` tinha `aria-label` escritos à mão em português — quebrava em `/en` e `/es`. Agora recebe `slideLabel`/`goToLabel` traduzidos por quem o usa (chaves novas `sistema.carousel.*`).
2. O `IntersectionObserver` do carrossel podia ficar com o ponto errado ativo em scroll rápido (usava a primeira entrada a intersectar, não a mais visível) — agora compara `intersectionRatio`.
3. `PorqueBlackForgeAccordion` tinha um campo `claro?: boolean` que nunca era lido — removido.
4. `PorqueBlackForgeSection` tinha os separadores de desktop e mobile escritos como duas listas independentes, já divergentes em forma — unificadas numa fonte só.
5. Os 5 sítios que escreviam `rgba(10,10,12,0.62)` à mão para texto secundário no cartão claro agora usam uma variável CSS só (`--texto-secundario-claro`).
6. Os dois gradientes de scrim repetidos 4× e 2× em `SistemaSection.tsx` viraram constantes nomeadas.
7. O `id="hero-sentinela"` que liga `NavbarCtaButton` a `HeroSection` era duas strings soltas em ficheiros diferentes — agora uma constante só (`src/lib/landingConstants.ts`).
8. Um comentário em `motion.ts` dizia que as secções novas usavam o `anim()` partilhado — não usam (são Server Components). Corrigido.

**Decidida conscientemente, não corrigida**: a revisão notou que `PlanosCompletoSection`/`PlanosTeaserSection` não reutilizam o `PeriodCard` de `/planos`. Não fiz — `PeriodCard` está estilizado para as superfícies escuras de `/planos`; torná-lo capaz de vestir `.cartao-claro` implicava mexer num componente existente, a funcionar, de uma página que não faz parte desta direção — exactamente o que o `CLAUDE.md` pede para não fazer sem aviso. Os números e a etiqueta de poupança continuam a vir só de `src/lib/pricing.ts` e da chave `pricingPage.plans.savingBadge` já existente, por isso não há risco de divergirem — só a apresentação visual é diferente, de propósito.

**Verificado outra vez depois das correções**: `tsc`, `build` (84/84), `lint` (13, delta 0), `contraste.mjs` (0 falhas), paridade i18n (1191/1191/1191).

**Commit desta ronda**: `2181b14` — `fix: address code review findings on the new homepage sections`.

**Veredicto para a decisão de merge**: o código está limpo, os gates automáticos passam, e as observações da revisão que representavam risco real (i18n partido, ponto de carrossel errado, comentário enganoso, acoplamento frágil) estão corrigidas. **O que continua por fazer antes de confiares 100% nisto** é só o que já estava na secção 7 — ver no browser (nenhuma sessão teve isso) e as imagens. Não há nenhum bloqueador de código.

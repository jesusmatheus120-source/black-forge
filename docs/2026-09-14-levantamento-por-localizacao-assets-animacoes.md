# Levantamento por localização — imagens, vídeo e animação em falta

**Data:** 2026-09-14
**Modo:** índice único, organizado por localização na página, do que ainda falta preparar/fornecer — imagem, vídeo ou animação. **Não substitui** as fichas detalhadas de cada asset (essas continuam em `docs/2026-09-14-whoop-website-analise-direta-video.md`, secção 5, e a extensão desktop/mobile em `docs/2026-09-14-arquitetura-final-homepage-desktop-mobile.md`, secção 7) — este documento é o mapa que diz, local a local, o que olhar. **Nada disto está implementado — é tudo `WRITTEN`, espera aprovação de arquitetura e, nas imagens, o teu material.**

---

## Resumo

| Tipo | Quantidade | Estado |
|---|---|---|
| Imagens/fotos por preparar | 5 conjuntos (Assets 1-5), 10 fotos ao todo | `WRITTEN` — espaço reservado no canvas, fichas completas já escritas, ficheiro final por fornecer |
| Vídeo (alternativa a imagem) | 1 local | `WRITTEN` — espaço aceita foto ou vídeo curto |
| Animações/interações a especificar para código | 6 locais | `WRITTEN` nesta tabela pela 1ª vez — ainda não estavam documentadas |
| Secções que estavam bloqueadas | 2 (secção clara full-bleed; pausa tipográfica) | **Resolvidas** nesta sessão, depois de rever o vídeo de novo — ver linhas 18 e 19. Nenhuma das duas precisou de uma secção nova de raiz: uma reaproveita um separador já existente, a outra é um artboard curto novo |

---

## Tabela por localização

| # | Localização | Tipo de necessidade | O que falta | Detalhe / referência |
|---|---|---|---|---|
| 1 | Nav — desktop | **Animação** | CTA muda de contorno para preenchido (brasa) ao sair do hero | Trigger: scroll ultrapassa o fundo do hero. Transição: `background transparent→#D62828`, texto mantém `#F4F2EC`, ~200ms ease-out. Não implementado, não visível num mockup estático. |
| 2 | Nav — mobile | Nenhuma | Barra fixa já visível desde o carregamento da página | — |
| 3 | Hero | **Imagem** | Foto de fundo, pessoa em calistenia | Asset 1 — ficha completa em `docs/2026-09-14-whoop-website-analise-direta-video.md` §5 |
| 4 | Como funciona | Nenhuma, por agora | Sem imagem nem vídeo pedido nesta secção | Blocos curtos de afirmação, sem prova fotográfica — se isso mudar, é decisão nova |
| 5 | O sistema — painel 1 "Contexto" | **Imagem** | Foto com dado sobreposto (chat) | Asset 2, foto 1/4 |
| 6 | O sistema — painel 2 "Ação" | **Imagem** | Foto com dado sobreposto (checklist de treino) | Asset 2, foto 2/4 |
| 7 | O sistema — painel 3 "Registo" | **Imagem** | Foto com dado sobreposto (registo de refeição) | Asset 2, foto 3/4 |
| 8 | O sistema — painel 4 "Progresso" | **Imagem** | Foto com dado sobreposto (gráfico + número) | Asset 2, foto 4/4 |
| 9 | O sistema — mobile (carrossel) | **Animação** | Transição ao deslizar entre os 4 painéis | Gesto horizontal → slide ~300ms ease-out, os pontos de paginação atualizam em sincronia. Não implementado. |
| 10 | BFAppReveal | **Imagem OU Vídeo** | Foto/vídeo de contexto, desfocado, atrás do ecrã Coach | Asset 3 — se for vídeo: curto (4-8s), em loop, silencioso, sem controlos visíveis, equivalente ao macro "Feito para ser usado 24/7" do WHOOP |
| 11 | Porquê o Black Forge — desktop (tabs) | **Animação** | Transição de conteúdo ao trocar de tab | Cross-fade do bloco de texto+foto (~200ms) + o traço por baixo do tab ativo desliza até ao tab novo. Não implementado. |
| 12 | Porquê o Black Forge — tab "Não é uma lista" | **Imagem** | Foto de vida real, fora do ginásio | Asset 4, foto 1/3 |
| 13 | Porquê o Black Forge — tab "Adapta-se a ti" | **Imagem** (tratamento claro) | Foto de vida real, fora do ginásio — este separador usa fundo claro (`PorqueBlackForgeClaro.dc.html`), os outros dois ficam escuros | Asset 4, foto 2/3 |
| 14 | Porquê o Black Forge — tab "Não repetes o que já disseste" | **Imagem** | Foto de vida real, fora do ginásio | Asset 4, foto 3/3 |
| 15 | Porquê o Black Forge — mobile (accordion) | **Animação** | Expandir/colapsar cada item | Altura anima ~250ms ease, o chevron roda 180°. Só 1 item aberto de cada vez. Não implementado. |
| 16 | Planos — compacto | Nenhuma | Sem imagem prevista (decisão já tomada — cartão só com preço) | — |
| 17 | Planos — completo | **Imagem** | Foto de contexto acima da grelha de preços | Asset 5 |
| 18 | Secção clara, full-bleed — **RESOLVIDO** | **Imagem** | Já não é uma secção nova: revi o vídeo de novo (a teu pedido) e confirmei que a própria "Porquê o WHOOP" alterna separadores claros e escuros. O separador "Adapta-se a ti" do "Porquê o Black Forge" passa a claro (`PorqueBlackForgeClaro.dc.html` / `...ClaroMobile.dc.html`) | Asset 4, foto 2/3 — mesma foto da linha 13, mudou só o tratamento de cor |
| 19 | Pausa tipográfica, sem imagem — **RESOLVIDO** | **Animação, sem imagem** | Construída como artboard novo (`AfirmacaoContraste.dc.html` / `...Mobile.dc.html`), logo a seguir a "Porquê o Black Forge" — corte direto para preto, só tipografia, confirmado no vídeo entre o separador claro e "Os monitores dizem-te / O WHOOP diz-te" | Entrada progressiva do texto ainda por especificar em detalhe de motion; a localização e o conteúdo já estão fechados |
| 20 | Histórias / FAQ / Rodapé | Fora de âmbito | Não tocados nesta linha de trabalho | — |

---

## Como usar isto

- As linhas **Imagem** apontam para a ficha de 15+ pontos já escrita — não repito aqui, para não desincronizar as duas fontes.
- As linhas **Animação** são novas nesta sessão — ainda não tinham sido especificadas em lado nenhum. Ficam como referência para quem implementar (Framer Motion já está no projeto), mas **não são pedido de implementação agora** — só documentação do que vai ser preciso.
- As duas linhas **bloqueadas** (18 e 19) não têm ficha de imagem nem animação detalhada de propósito — especificar um asset para uma secção cuja localização ainda não aprovaste seria inventar trabalho que pode mudar.

## Próximo passo

Decides onde entram as secções 18 e 19 na arquitetura; a partir daí escrevo a ficha de imagem da 18 (mesmo formato de 15 pontos das restantes) e fico o resto como está, à espera do teu material.

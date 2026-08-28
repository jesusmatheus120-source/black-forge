# Levantamento completo de contraste — WCAG 2.1

**Data:** 2026-08-29
**Modo:** `AUDIT` — zero alterações a código.
**Base:** `main` em `7ee2897`.
**Método:** extração de todas as cores usadas como texto em `src/` (tokens da marca, classes `text-[#hex]`, e `color:` inline), e cálculo do rácio de contraste pela fórmula WCAG 2.1 contra os fundos reais.

Pedido pelo dono a 2026-08-29: *"quero o levantamento completo dos rácios antes de mexer, e a correção feita nos tokens, não ficheiro a ficheiro."*

---

## Como ler isto

- **Mínimo WCAG AA para texto normal: 4.5:1.** Para texto grande (≥18.66px, ou ≥14px a bold): 3:1.
- `#050505` é o fundo de página mais usado — é o **melhor caso**.
- `#2A2A2E` é o fundo de cartão mais claro em uso — é o **pior caso realista**.
- Uma cor que falha já no fundo mais escuro falha em todo o lado.
- `#333333` aparece no código mas **só como borda**, nunca como fundo de texto — excluído.

---

## Cores de texto escuro sobre botão dourado (uso correto, verificado à parte)

| Cor | Usos | vs #D4A017 | Veredito |
|---|---:|---:|---|
| `#050505` | 8 | 8.58 | **AA** |
| `#0E0E10` | 11 | 8.12 | **AA** |

## Cores de texto claro sobre fundo escuro

| Cor | Usos | Declarada em | vs `#050505` (fundo página) | vs `#2A2A2E` (cartão) | Veredito |
|---|---:|---|---:|---:|---|
| `#2A2A2D` | 2 | text-[] | 1.42 | 1.00 | **FALHA** |
| `#2A2A32` | 1 | inline | 1.43 | 1.00 | **FALHA** |
| `#3A3A3A` | 7 | text-[] | 1.79 | 1.26 | **FALHA** |
| `#3A3A3D` | 2 | text-[] | 1.80 | 1.26 | **FALHA** |
| `#3A3A42` | 1 | inline | 1.81 | 1.27 | **FALHA** |
| `#42424A` | 1 | inline | 2.05 | 1.44 | **FALHA** |
| `#4A4A4D` | 271 | text-aco, text-[], inline | 2.31 | 1.62 | **FALHA** |
| `#4A4A52` | 2 | inline | 2.32 | 1.63 | **FALHA** |
| `#5A5A5D` | 11 | text-[], inline | 2.97 | 2.08 | **FALHA** |
| `#6A6A6D` | 2 | text-[] | 3.78 | 2.65 | **só texto grande** |
| `#6A6A70` | 4 | text-[], inline | 3.79 | 2.66 | **só texto grande** |
| `#6A6A72` | 3 | inline | 3.80 | 2.67 | **só texto grande** |
| `#D62828` | 48 | text-brasa, inline | 4.07 | 2.85 | **só texto grande** |
| `#7A7A7D` | 4 | text-[] | 4.76 | 3.34 | **AA no fundo escuro, FALHA no cartão claro** |
| `#7A7A82` | 11 | inline | 4.79 | 3.36 | **AA no fundo escuro, FALHA no cartão claro** |
| `#E53935` | 2 | text-[] | 4.82 | 3.38 | **AA no fundo escuro, FALHA no cartão claro** |
| `#8A8A8A` | 4 | text-[] | 5.90 | 4.14 | **AA no fundo escuro, FALHA no cartão claro** |
| `#8A8A90` | 1 | inline | 5.94 | 4.17 | **AA no fundo escuro, FALHA no cartão claro** |
| `#8A8A92` | 1 | inline | 5.95 | 4.17 | **AA no fundo escuro, FALHA no cartão claro** |
| `#8E8E96` | 1 | inline | 6.27 | 4.40 | **AA no fundo escuro, FALHA no cartão claro** |
| `#9A9AA2` | 11 | inline | 7.30 | 5.12 | **AA** |
| `#A0A0A8` | 1 | inline | 7.85 | 5.51 | **AA** |
| `#D4A017` | 39 | text-[], inline | 8.58 | 6.02 | **AA** |
| `#A8A8B0` | 7 | inline | 8.63 | 6.05 | **AA** |
| `#D4A12A` | 117 | text-dourado, text-[], inline | 8.67 | 6.08 | **AA** |
| `#C9A84C` | 24 | inline | 8.92 | 6.25 | **AA** |
| `#22C55E` | 7 | text-[] | 8.94 | 6.27 | **AA** |
| `#B3B3B3` | 8 | text-[] | 9.72 | 6.82 | **AA** |
| `#B8B6B0` | 3 | inline | 10.05 | 7.05 | **AA** |
| `#B8B8B8` | 22 | text-[] | 10.27 | 7.21 | **AA** |
| `#E0B33A` | 1 | text-[] | 10.36 | 7.27 | **AA** |
| `#C8C6C0` | 2 | inline | 11.93 | 8.37 | **AA** |
| `#C8C8D0` | 2 | inline | 12.26 | 8.60 | **AA** |
| `#D4D0C8` | 23 | text-[], inline | 13.25 | 9.30 | **AA** |
| `#D6D4CD` | 3 | inline | 13.74 | 9.64 | **AA** |
| `#E2E0DA` | 1 | inline | 15.44 | 10.83 | **AA** |
| `#F4F2EC` | 176 | text-branco-cinza, inline | 18.21 | 12.77 | **AA** |
| `#F5F5F5` | 38 | text-[], inline | 18.69 | 13.11 | **AA** |

## Totais

| Categoria | Cores | Usos |
|---|---:|---:|
| **FALHA mesmo no fundo mais escuro** | 9 | **298** |
| Só passa em texto grande (3.0–4.5) | 4 | 57 |
| Passa no fundo escuro, falha em cartão claro | 7 | 24 |
| AA em todo o lado | 18 | 485 |
| **TOTAL a corrigir** | 20 | **379** |

---

## O que corrigir, e como

### A regra que causa quase tudo

`#4A4A4D` é o **token `--color-aco` da marca**, designado no `CLAUDE.md` como "texto secundário". Está em **271 sítios** e tem **2.31:1** — pouco mais de metade do mínimo. Não é um deslize pontual: é a paleta que está errada.

Sozinho, representa **72% dos 379 usos a corrigir**.

### Proposta de correção (nos tokens, não nos ficheiros)

| Token | Agora | Rácio | Proposta | Rácio novo |
|---|---|---:|---|---:|
| `--color-aco` | `#4A4A4D` | 2.31 | `#8A8A8F` | ≈5.9 |
| `--color-brasa` (como texto) | `#D62828` | 4.07 | manter a cor, **usar só em texto grande ou a bold** | 4.07 |
| — | `#3A3A3A`, `#3A3A3D`, `#3A3A42`, `#2A2A32`, `#2A2A2D`, `#42424A`, `#4A4A52`, `#5A5A5D` | 1.4–3.0 | colapsar todos em `--color-aco` | ≈5.9 |
| — | `#6A6A6D`, `#6A6A70`, `#6A6A72` | ≈3.8 | colapsar em `--color-aco` | ≈5.9 |
| — | `#7A7A7D`, `#7A7A82`, `#8A8A8A`, `#8A8A90`, `#8A8A92`, `#8E8E96` | 4.8–6.3 | colapsar num único `--color-aco-claro` `#9A9AA2` | ≈7.3 |

Isto reduz **20 cinzentos a 2 tokens**, e resolve os 379 usos de uma vez.

### O caso mais grave, à parte

`#3A3A3A` — **1.79:1** — está em `Step18Paywall.tsx` no rótulo do período de cobrança e na cadência ("Cobrado de 3 em 3 meses"). **A informação sobre quanto e de quantos em quantos meses o utilizador vai pagar está escrita numa cor quase invisível, no ecrã onde se pede o dinheiro.**

Corrigir este isoladamente é 5 minutos e devia acontecer mesmo que o resto espere.

### O vermelho

`#D62828` (`text-brasa`, 48 usos) tem 4.07:1. Passa em texto grande, falha em texto normal. Como é a cor de ação da marca, a recomendação **não** é mudá-la — é garantir que nunca é usada em corpo de texto pequeno. Precisa de revisão caso a caso dos 48 usos, não de substituição global.

### Ordem sugerida

1. `#3A3A3A` no paywall (5 min, isolado).
2. Definir `--color-aco` e `--color-aco-claro` em `globals.css`.
3. Substituir os 18 cinzentos soltos pelos dois tokens.
4. Rever os 48 usos de `text-brasa` — tamanho, não cor.
5. Correr outra vez o script e confirmar que a tabela fica sem FALHA.

> Os 37 ficheiros que usam `style={{}}` com hex literais são o obstáculo real: não basta mudar `globals.css`, é preciso trocá-los por classes. É esse o trabalho.

---

## Nota sobre enquadramento legal

O European Accessibility Act (Diretiva (UE) 2019/882) está em aplicação desde junho de 2025 e cobre serviços de comércio eletrónico prestados a consumidores. **Não sou advogado e não afirmo que este serviço está abrangido** — mas se estiver, o rácio de 4.5:1 deixa de ser boa prática e passa a requisito. Vale confirmar com quem tratar do enquadramento, ao mesmo tempo que os campos de `business.ts`.

---

**Nenhum ficheiro foi alterado neste levantamento.** Tarefa aberta: #1.

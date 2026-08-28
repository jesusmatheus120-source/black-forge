// FONTE DE VERDADE ÚNICA DO PREÇÁRIO.
//
// Qualquer superfície que mostre preços — a página /planos e o paywall do
// passo 18 — lê daqui. Nenhuma delas redeclara valores. Antes desta
// reconciliação existiam dois preçários independentes que se contradiziam
// (ver docs/ANALISE-2026-08-28.md, Parte 2.1).
//
// REGRA: as percentagens de poupança são CALCULADAS a partir dos preços,
// nunca escritas à mão. Assim não podem divergir dos números que estão ao
// lado delas no ecrã.
//
// Black Forge vende UM produto, com tudo incluído, em três periodicidades.
// Não há escalões.

export const PLAN_PERIODS = ['monthly', 'quarterly', 'yearly'] as const
export type PlanPeriodId = (typeof PLAN_PERIODS)[number]

// Preços em cêntimos — inteiros, nunca vírgula flutuante em dinheiro.
const PRICE_CENTS: Record<PlanPeriodId, number> = {
  monthly: 999,
  quarterly: 2699,
  yearly: 8999,
}

const MONTHS: Record<PlanPeriodId, number> = {
  monthly: 1,
  quarterly: 3,
  yearly: 12,
}

// Mês normalizado a 30 dias para o valor diário — mantém as três
// periodicidades comparáveis entre si.
const DAYS_PER_MONTH = 30

export interface PlanPeriod {
  id: PlanPeriodId
  /** Total cobrado no período, em cêntimos. */
  amountCents: number
  months: number
  /** Custo mensal equivalente, em cêntimos (arredondado). */
  perMonthCents: number
  /** Custo diário equivalente, em cêntimos (arredondado). */
  perDayCents: number
  /** Poupança face ao plano mensal, em pontos percentuais. `null` no mensal. */
  savingPct: number | null
}

function buildPeriod(id: PlanPeriodId): PlanPeriod {
  const amountCents = PRICE_CENTS[id]
  const months = MONTHS[id]
  const exactPerMonth = amountCents / months
  const baseline = PRICE_CENTS.monthly

  return {
    id,
    amountCents,
    months,
    perMonthCents: Math.round(exactPerMonth),
    perDayCents: Math.round(exactPerMonth / DAYS_PER_MONTH),
    // Arredonda ao inteiro: mensal 9,99 € → trimestral 10%, anual 25%.
    savingPct: id === 'monthly' ? null : Math.round((1 - exactPerMonth / baseline) * 100),
  }
}

export const PLAN_PRICING: Record<PlanPeriodId, PlanPeriod> = {
  monthly: buildPeriod('monthly'),
  quarterly: buildPeriod('quarterly'),
  yearly: buildPeriod('yearly'),
}

export const PLAN_PRICING_LIST: PlanPeriod[] = PLAN_PERIODS.map((id) => PLAN_PRICING[id])

/**
 * Formata cêntimos como preço legível.
 *
 * Só o formato muda com o idioma — o número é o mesmo em todo o lado
 * (é euro, não é convertido).
 */
export function formatPriceCents(cents: number, locale: string): string {
  const fixed = (cents / 100).toFixed(2)
  return locale === 'en' ? `€${fixed}` : `${fixed.replace('.', ',')} €`
}

// ── O que o produto inclui ────────────────────────────────────────────────
//
// Duas listas separadas, e a distinção é deliberada: `INCLUDED_FEATURES` é
// o que já funciona hoje; `IN_DEVELOPMENT_FEATURES` é o que é condição de
// lançamento mas ainda não existe. A UI marca sempre a segunda lista como
// "em desenvolvimento" — nunca as apresenta como equivalentes.
//
// Nada entra em INCLUDED_FEATURES antes do caminho de execução estar
// VERIFIED (ver BF-EOS.md, "Copy segue o vocabulário de estados").

export const INCLUDED_FEATURES = ['f1', 'f2', 'f3', 'f4'] as const
export const IN_DEVELOPMENT_FEATURES = ['d1', 'd2', 'd3'] as const

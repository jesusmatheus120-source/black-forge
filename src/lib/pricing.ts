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
// Duas listas separadas. A distinção é INTERNA e continua a valer:
// `INCLUDED_FEATURES` é o que já funciona hoje, `IN_DEVELOPMENT_FEATURES` é
// o que é condição de lançamento e ainda está por construir. Nada entra em
// INCLUDED_FEATURES antes do caminho de execução estar VERIFIED (ver
// BF-EOS.md, "Copy segue o vocabulário de estados").
//
// O QUE MUDOU A 2026-09-25: a UI pública deixou de marcar a segunda lista
// como "em desenvolvimento".
//
// A regra antiga dizia "a UI marca sempre a segunda lista como em
// desenvolvimento". Isso vinha de um tempo em que se admitia lançar o site
// antes da app. A Direção Mestra fechou essa porta: o website e o BFApp
// lançam JUNTOS, e o teste para uma funcionalidade entrar no site é
// "existe no BFApp que será disponibilizado quando o website for
// lançado?" — ver `docs/DIRECAO-MESTRA-BLACK-FORGE-WEBSITE.md` §7.
//
// As três de `IN_DEVELOPMENT_FEATURES` são condição de lançamento, logo a
// resposta é sim para as três. Passam a ser apresentadas como
// funcionalidades, sem ressalva.
//
// ⚠️ CONSEQUÊNCIA QUE NÃO PODE SER ESQUECIDA: a partir daqui, a copy do
// site assume um produto completo. O SITE NÃO PODE IR A PÚBLICO ANTES DE
// AS TRÊS EXISTIREM. Enquanto `IN_DEVELOPMENT_FEATURES` não estiver vazia,
// deploy público é uma afirmação falsa.

export const INCLUDED_FEATURES = ['f1', 'f2', 'f3', 'f4'] as const
export const IN_DEVELOPMENT_FEATURES = ['d1', 'd2', 'd3'] as const

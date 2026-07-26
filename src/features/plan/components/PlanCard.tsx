import { getTranslations } from 'next-intl/server'
import type { StoredPlan } from '../lib/types'
import { GeneratePlanButton } from './GeneratePlanButton'
import { PlanWeek } from './PlanWeek'

interface Props {
  plan: StoredPlan | null
  /** true quando o utilizador ainda não tem respostas do questionário guardadas. */
  hasQuiz: boolean
  /** true quando o questionário existe mas sem consentimento especial. */
  hasConsent: boolean
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>
}

async function Title() {
  const t = await getTranslations('plan.card')
  return (
    <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-branco-cinza">{t('titulo')}</h2>
  )
}

/**
 * O plano de treino em /conta.
 *
 * Cinco estados, todos explícitos — nunca um cartão vazio sem explicação:
 *
 *   empty          nunca gerou (ou nem fez o questionário)
 *   needs_consent  fez o questionário mas recusou o consentimento especial
 *   generating     geração em curso
 *   failed         a geração falhou, com botão para tentar de novo
 *   ready          o plano, completo
 *
 * O estado `locked` não aparece aqui: chegar a /conta implica sessão, e uma
 * sessão implica que associatePlanSession() já desbloqueou o plano. O
 * bloqueio vive no funil do questionário (ver PlanTeaserCard).
 */
export async function PlanCard({ plan, hasQuiz, hasConsent }: Props) {
  const t = await getTranslations('plan.card')

  // Sem questionário: o plano nem sequer pode ser pedido.
  if (!hasQuiz) {
    return (
      <Shell>
        <Title />
        <p className="mt-3 text-sm font-semibold text-branco-cinza">{t('vazioTitulo')}</p>
        <p className="mt-1 text-xs leading-relaxed text-aco">{t('vazioDescricao')}</p>
      </Shell>
    )
  }

  // Questionário feito, mas sem consentimento: não se gera plano nenhum.
  // Dizemos exatamente porquê e o que falta — nunca um plano degradado.
  if (!hasConsent) {
    return (
      <Shell>
        <Title />
        <p className="mt-3 text-sm font-semibold text-branco-cinza">{t('semConsentimentoTitulo')}</p>
        <p className="mt-1 text-xs leading-relaxed text-aco">{t('semConsentimentoDescricao')}</p>
      </Shell>
    )
  }

  if (!plan || plan.status === 'failed') {
    const failed = plan?.status === 'failed'
    return (
      <Shell>
        <Title />
        <p className="mt-3 text-sm font-semibold text-branco-cinza">
          {failed ? t('falhouTitulo') : t('porGerarTitulo')}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-aco">
          {failed ? t('falhouDescricao') : t('porGerarDescricao')}
        </p>
        <GeneratePlanButton label={failed ? t('tentarNovamente') : t('gerarCta')} />
      </Shell>
    )
  }

  if (plan.status === 'generating' || !plan.plan) {
    return (
      <Shell>
        <Title />
        <p className="mt-3 text-sm font-semibold text-branco-cinza">{t('aGerarTitulo')}</p>
        <p className="mt-1 text-xs leading-relaxed text-aco">{t('aGerarDescricao')}</p>
      </Shell>
    )
  }

  const { summary } = plan.plan

  return (
    <Shell>
      <div className="flex items-start justify-between gap-3">
        <Title />
        <span className="shrink-0 rounded-full border border-dourado/40 bg-dourado/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-dourado">
          {t('versaoLabel', { version: plan.planVersion })}
        </span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-aco">
        {t('resumo', {
          days: summary.daysPerWeek,
          minutes: summary.sessionMinutes,
          exercises: summary.totalExercises,
        })}
      </p>

      {summary.adaptedForLimitations && (
        <p className="mt-2 rounded border border-dourado/30 bg-dourado/5 px-3 py-2 text-[11px] leading-relaxed text-dourado">
          {t('adaptadoLimitacoes')}
        </p>
      )}

      <PlanWeek plan={plan.plan} />

      <p className="mt-4 border-t border-[#2a2a2e] pt-3 text-[10px] leading-relaxed text-aco">
        {t('avisoSaude')}
      </p>

      <GeneratePlanButton label={t('regerarCta')} regenerate />
    </Shell>
  )
}

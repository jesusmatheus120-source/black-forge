import { getTranslations } from 'next-intl/server'
import type { PlanDay, PlanExercise, TrainingPlan } from '../lib/types'

/**
 * Renderiza o plano a partir dos ids guardados.
 *
 * Nada aqui vem em texto da base de dados: `training_plans.plan` só tem ids,
 * enums e números. Os nomes dos exercícios, as dicas de execução e as
 * recomendações são traduções pt/en/es resolvidas no servidor. É por isso
 * que nunca guardamos HTML nem Markdown — não haveria como traduzir, e
 * renderizar texto de origem externa seria um risco de injeção.
 */
export async function PlanWeek({ plan }: { plan: TrainingPlan }) {
  const t = await getTranslations('plan')

  return (
    <div className="mt-4 space-y-3">
      {plan.weeklyPlan.map((day) => (
        <Day key={day.day} day={day} />
      ))}

      <Section title={t('seccoes.recomendacoes')}>
        <ul className="space-y-1.5">
          {plan.recommendations.map((id) => (
            <li key={id} className="flex gap-2 text-xs leading-relaxed text-aco">
              <span aria-hidden="true" className="text-dourado">
                •
              </span>
              <span>{t(`recommendation.${id}`)}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t('seccoes.habitos')}>
        <ul className="space-y-1.5">
          {plan.habits.map((id) => (
            <li key={id} className="flex gap-2 text-xs leading-relaxed text-aco">
              <span aria-hidden="true" className="text-dourado">
                •
              </span>
              <span>{t(`habit.${id}`)}</span>
            </li>
          ))}
        </ul>
      </Section>

      <div className="rounded border border-brasa/30 bg-brasa/5 px-3 py-2.5">
        <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-brasa-texto">
          {t('seccoes.proximoPasso')}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-branco-cinza">{t(`nextStep.${plan.nextStep}`)}</p>
      </div>
    </div>
  )
}

async function Day({ day }: { day: PlanDay }) {
  const t = await getTranslations('plan')

  return (
    <details className="group rounded border border-[#2a2a2e] bg-[#141416] open:border-dourado/30">
      <summary className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left">
        <span className="text-xs font-bold uppercase tracking-[0.06em] text-branco-cinza">
          {t('dia', { number: day.day })} · {t(`dayFocus.${day.focus}`)}
        </span>
        <span className="shrink-0 text-[10px] font-semibold text-aco">
          {t('unidades.minutos', { value: day.estimatedMinutes })}
        </span>
      </summary>

      <ul className="border-t border-[#2a2a2e] px-3 py-2">
        {day.exercises.map((ex) => (
          <Exercise key={ex.exercise} exercise={ex} />
        ))}
      </ul>
    </details>
  )
}

async function Exercise({ exercise }: { exercise: PlanExercise }) {
  const t = await getTranslations('plan')

  const volume =
    exercise.reps !== null
      ? t('unidades.seriesReps', { sets: exercise.sets, reps: exercise.reps })
      : t('unidades.seriesTempo', { sets: exercise.sets, seconds: exercise.seconds ?? 0 })

  return (
    <li className="border-b border-[#2a2a2e]/60 py-2 last:border-0">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs font-semibold text-branco-cinza">
          {t(`exercise.${exercise.exercise}.name`)}
        </span>
        <span className="shrink-0 text-[11px] font-bold text-dourado">{volume}</span>
      </div>
      <p className="mt-0.5 text-[11px] leading-relaxed text-aco">
        {t(`exercise.${exercise.exercise}.cue`)}
      </p>
      <p className="mt-0.5 text-[10px] text-aco">
        {t('unidades.descanso', { seconds: exercise.restSeconds })}
      </p>
    </li>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded border border-[#2a2a2e] bg-[#141416] px-3 py-2.5">
      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-dourado">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  )
}

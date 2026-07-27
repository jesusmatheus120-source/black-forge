'use client'

import { useEffect, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'
import { getPlanTeaserAction } from '../lib/actions'
import type { PlanTeaser } from '../lib/types'

type State = { kind: 'loading' } | { kind: 'none' } | { kind: 'teaser'; teaser: PlanTeaser }

/**
 * O plano bloqueado, mostrado no fim do questionário.
 *
 * Prova que o plano já existe e foi construído a partir das respostas — sem
 * revelar um único exercício. O desbloqueio acontece ao criar conta, quando
 * associatePlanSession() preenche o user_id.
 *
 * Tudo o que este componente recebe são contagens. A lista de exercícios
 * nunca sai do servidor enquanto o plano estiver locked, por isso não há
 * nada para inspecionar no browser.
 */
export function QuizPlanTeaser() {
  const t = useTranslations('plan.teaser')
  const tGoal = useTranslations('quiz.step03')
  const locale = useLocale()
  const router = useRouter()
  const [state, setState] = useState<State>({ kind: 'loading' })

  useEffect(() => {
    let active = true
    getPlanTeaserAction()
      .then((teaser) => {
        if (!active) return
        setState(teaser ? { kind: 'teaser', teaser } : { kind: 'none' })
      })
      .catch(() => {
        if (active) setState({ kind: 'none' })
      })
    return () => {
      active = false
    }
  }, [])

  if (state.kind === 'none') return null

  if (state.kind === 'loading') {
    return (
      <div className="mt-6 animate-pulse rounded-xl border border-[#2a2a2e] bg-[#141416] px-4 py-5">
        <div className="h-3 w-32 rounded bg-[#2a2a2e]" />
        <div className="mt-3 h-2 w-full rounded bg-[#2a2a2e]" />
        <div className="mt-2 h-2 w-4/5 rounded bg-[#2a2a2e]" />
      </div>
    )
  }

  const { teaser } = state

  if (teaser.status === 'failed') return null

  if (teaser.status === 'generating') {
    return (
      <div className="mt-6 rounded-xl border border-[#2a2a2e] bg-[#141416] px-4 py-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-dourado">{t('aGerarTitulo')}</p>
        <p className="mt-2 text-xs leading-relaxed text-aco">{t('aGerarDescricao')}</p>
      </div>
    )
  }

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-dourado/30 bg-[#141416]">
      <div className="border-b border-dourado/20 bg-dourado/5 px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-dourado">{t('titulo')}</p>
        {/* Sem objetivo legível não se inventa nenhum — mostra-se a versão
            genérica da frase em vez de um objetivo errado. */}
        <p className="mt-1 text-[11px] leading-relaxed text-aco">
          {teaser.goal ? t('subtitulo', { goal: tGoal(teaser.goal) }) : t('subtituloSemObjetivo')}
        </p>
        {teaser.secondaryGoal && (
          <p className="mt-0.5 text-[10px] leading-relaxed text-aco/80">
            {t('comSecundario', { goal: tGoal(teaser.secondaryGoal) })}
          </p>
        )}
      </div>

      <dl className="grid grid-cols-3 divide-x divide-[#2a2a2e] border-b border-[#2a2a2e]">
        <Stat value={String(teaser.weekCount)} label={t('statDias')} />
        <Stat value={String(teaser.totalExercises)} label={t('statExercicios')} />
        <Stat value={`${teaser.sessionMinutes}'`} label={t('statMinutos')} />
      </dl>

      {teaser.adaptedForLimitations && (
        <p className="border-b border-[#2a2a2e] px-4 py-2.5 text-[11px] leading-relaxed text-dourado">
          {t('adaptado')}
        </p>
      )}

      {/* Bloqueio visual — não é o que protege o conteúdo. O conteúdo está
          protegido porque nunca foi enviado para o browser. */}
      <div className="relative px-4 py-6">
        <div aria-hidden="true" className="space-y-2 blur-[5px]">
          <div className="h-3 w-3/4 rounded bg-[#2a2a2e]" />
          <div className="h-3 w-2/3 rounded bg-[#2a2a2e]" />
          <div className="h-3 w-5/6 rounded bg-[#2a2a2e]" />
          <div className="h-3 w-1/2 rounded bg-[#2a2a2e]" />
        </div>

        <div className="mt-5 text-center">
          <p className="text-sm font-bold text-branco-cinza">{t('bloqueadoTitulo')}</p>
          <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-aco">{t('bloqueadoDescricao')}</p>
          <button
            type="button"
            onClick={() => router.push(`/${locale}/registo`)}
            className="mt-4 w-full rounded-xl bg-brasa py-3 text-xs font-bold uppercase tracking-[0.08em] text-branco-cinza transition-colors hover:bg-brasa/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brasa/50"
          >
            {t('bloqueadoCta')}
          </button>
        </div>
      </div>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="px-2 py-3 text-center">
      <dd className="text-lg font-bold text-branco-cinza">{value}</dd>
      <dt className="mt-0.5 text-[10px] uppercase tracking-[0.06em] text-aco">{label}</dt>
    </div>
  )
}

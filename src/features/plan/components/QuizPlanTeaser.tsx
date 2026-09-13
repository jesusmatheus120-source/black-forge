'use client'

import { useTranslations, useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'
import type { PlanTeaser } from '../lib/types'

interface Props {
  /**
   * O teaser já lido pelo ecrã que monta este cartão. Desde 2026-09-12 este
   * componente deixou de o ir buscar por sua conta: o passo 17 lê-o uma vez
   * e passa-o para baixo, porque o plano deixou de ser um rodapé e passou a
   * ser a primeira coisa do ecrã. `'loading'` enquanto a leitura corre.
   */
  teaser: PlanTeaser | null | 'loading'
}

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
export function QuizPlanTeaser({ teaser }: Props) {
  const t = useTranslations('plan.teaser')
  const tGoal = useTranslations('quiz.step03')
  const locale = useLocale()
  const router = useRouter()

  if (teaser === null) return null

  if (teaser === 'loading') {
    return (
      <div className="superficie animate-pulse px-4 py-5">
        <div className="h-3 w-32 rounded bg-superficie-alta" />
        <div className="mt-3 h-2 w-full rounded bg-superficie-alta" />
        <div className="mt-2 h-2 w-4/5 rounded bg-superficie-alta" />
      </div>
    )
  }

  if (teaser.status === 'failed') return null

  if (teaser.status === 'generating') {
    return (
      <div className="superficie px-4 py-5 text-center">
        <p className="eyebrow eyebrow-dourado">{t('aGerarTitulo')}</p>
        <p className="mt-2 text-xs leading-relaxed text-aco">{t('aGerarDescricao')}</p>
      </div>
    )
  }

  return (
    <div className="superficie overflow-hidden">
      <div className="border-b border-linha px-4 py-3">
        <p className="eyebrow eyebrow-dourado">{t('titulo')}</p>
        {/* Sem objetivo legível não se inventa nenhum — mostra-se a versão
            genérica da frase em vez de um objetivo errado. */}
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-aco-claro">
          {teaser.goal ? t('subtitulo', { goal: tGoal(teaser.goal) }) : t('subtituloSemObjetivo')}
        </p>
        {teaser.secondaryGoal && (
          <p className="mt-0.5 text-xs leading-relaxed text-aco">
            {t('comSecundario', { goal: tGoal(teaser.secondaryGoal) })}
          </p>
        )}
      </div>

      <dl className="grid grid-cols-3 divide-x divide-linha border-b border-linha">
        <Stat value={String(teaser.weekCount)} label={t('statDias')} />
        <Stat value={String(teaser.totalExercises)} label={t('statExercicios')} />
        <Stat value={`${teaser.sessionMinutes}'`} label={t('statMinutos')} />
      </dl>

      {teaser.adaptedForLimitations && (
        <p className="border-b border-linha px-4 py-2.5 text-xs leading-relaxed text-aco-claro">
          {t('adaptado')}
        </p>
      )}

      {/* Bloqueio visual — não é o que protege o conteúdo. O conteúdo está
          protegido porque nunca foi enviado para o browser. */}
      <div className="relative px-4 py-6">
        <div aria-hidden="true" className="space-y-2 blur-[5px]">
          <div className="h-3 w-3/4 rounded bg-superficie-alta" />
          <div className="h-3 w-2/3 rounded bg-superficie-alta" />
          <div className="h-3 w-5/6 rounded bg-superficie-alta" />
          <div className="h-3 w-1/2 rounded bg-superficie-alta" />
        </div>

        <div className="mt-5 text-center">
          <p className="text-sm font-semibold text-branco-cinza">{t('bloqueadoTitulo')}</p>
          <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-aco">
            {t('bloqueadoDescricao')}
          </p>
          <button
            type="button"
            onClick={() => router.push(`/${locale}/registo`)}
            className="btn btn-secundario mt-4 w-full"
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
    <div className="px-2 py-3.5 text-center">
      <dd className="display text-2xl text-branco-cinza">{value}</dd>
      <dt className="eyebrow mt-1 justify-center text-aco">{label}</dt>
    </div>
  )
}

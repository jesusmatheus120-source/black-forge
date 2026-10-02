'use client'

import { useTranslations } from 'next-intl'
import type { DadosPlanoExemplo } from '../lib/exemplo'
import type { PlanExercise } from '../lib/types'

/**
 * O plano de exemplo das páginas de marketing.
 *
 * Não tem uma única string de conteúdo escrita à mão: os dias, o foco de
 * cada dia, os nomes dos exercícios, as séries, as repetições, os minutos e
 * o número de exercícios excluídos vêm todos de `gerarPlanoExemplo()`, que
 * corre o gerador real. A interface só formata.
 *
 * É por isso que isto não viola a regra de não inventar dados — e é por isso
 * que o selo "Exemplo" está em cima, visível, e não numa legenda em letra
 * pequena. O que é de exemplo é o PERFIL; o plano é output verdadeiro.
 *
 * REGRA 1 (cada cor um significado): zero dourado aqui. O dourado marca
 * recompensa — roleta, código, desbloqueio — e um exemplo não é um prémio.
 * Zero brasa também: não há nada para clicar dentro do bloco.
 *
 * REGRA 3 (números sobredimensionados): o único número grande é a contagem
 * de exercícios excluídos, porque é o único que é conteúdo. Os "Dia 1/2/3"
 * são ordem, não medida, e ficam pequenos.
 *
 * REGRA 4 (divulgação progressiva): o Dia 1 vem aberto e os outros dois em
 * resumo. Sem acordeão — resumo primeiro, e o detalhe do resto está no
 * produto, atrás do questionário.
 */
export function PlanoExemplo({
  dados,
  variante = 'completa',
}: {
  dados: DadosPlanoExemplo
  /** `compacta` mostra só as linhas de resumo dos dias — usada onde o bloco é secundário. */
  variante?: 'completa' | 'compacta'
}) {
  const t = useTranslations('plan')
  const { plano, excluidos } = dados
  const [primeiro, ...restantes] = plano.weeklyPlan
  const completa = variante === 'completa'

  /** "2×10" ou "2×35s", consoante o exercício seja prescrito por repetições ou por tempo. */
  function prescricao(ex: PlanExercise) {
    return ex.reps !== null
      ? t('unidades.seriesReps', { sets: ex.sets, reps: ex.reps })
      : t('unidades.seriesTempo', { sets: ex.sets, seconds: ex.seconds ?? 0 })
  }

  return (
    <figure className="superficie m-0 overflow-hidden">
      {/* ── Cabeçalho: o selo é a primeira coisa que se lê ── */}
      <div className="flex items-center justify-between gap-3 border-b border-linha px-4 py-3 sm:px-5">
        <span className="selo">{t('exemplo.selo')}</span>
        <span className="eyebrow">{t('exemplo.semana')}</span>
      </div>

      <div className="px-4 py-4 sm:px-5 sm:py-5">
        {/* ── Dia 1, aberto ── */}
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="display display-cartao text-branco-cinza">
            {t('dia', { number: primeiro.day })}
            <span className="text-aco"> · {t(`dayFocus.${primeiro.focus}`)}</span>
          </h3>
          <span className="shrink-0 text-[0.8125rem] text-aco">
            {t('unidades.minutos', { value: primeiro.estimatedMinutes })}
          </span>
        </div>

        {completa && (
          <ul className="mt-3 flex flex-col gap-1.5">
            {primeiro.exercises.map((ex) => (
              <li key={ex.exercise} className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0 text-branco-cinza">{t(`exercise.${ex.exercise}.name`)}</span>
                {/* tabular-nums para as prescrições alinharem à direita em coluna */}
                <span className="shrink-0 text-aco [font-variant-numeric:tabular-nums]">{prescricao(ex)}</span>
              </li>
            ))}
          </ul>
        )}

        {/* ── Dias restantes, em resumo ── */}
        <ul className="mt-4 flex flex-col divide-y divide-linha border-t border-linha">
          {restantes.map((dia) => (
            <li key={dia.day} className="flex items-baseline justify-between gap-3 py-2.5 text-sm">
              <span className="min-w-0 text-branco-cinza">
                {t('dia', { number: dia.day })}
                <span className="text-aco"> · {t(`dayFocus.${dia.focus}`)}</span>
              </span>
              <span className="shrink-0 text-[0.8125rem] text-aco [font-variant-numeric:tabular-nums]">
                {t('exemplo.exercicios', { count: dia.exercises.length })} ·{' '}
                {t('unidades.minutos', { value: dia.estimatedMinutes })}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── A afirmação verificável ──
          O número é o maior objeto do bloco porque é a única coisa aqui que
          o produto calculou e que mais ninguém calcula. Não é um aviso ao
          lado do plano: os exercícios saem do plano. */}
      <div className="flex items-center gap-4 border-t border-linha bg-superficie-alta px-4 py-4 sm:px-5">
        <span className="display display-numero shrink-0 text-branco-cinza">{excluidos.length}</span>
        <p className="text-[0.8125rem] leading-snug text-aco-claro">{t('exemplo.exclusao', { count: excluidos.length })}</p>
      </div>

      {/* ── O que é de exemplo, dito por extenso ── */}
      <figcaption className="border-t border-linha px-4 py-3 text-xs leading-relaxed text-aco sm:px-5">
        {t('exemplo.nota')}
      </figcaption>
    </figure>
  )
}

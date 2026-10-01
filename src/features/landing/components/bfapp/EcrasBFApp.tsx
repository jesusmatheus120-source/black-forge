'use client'

import { useLocale, useTranslations } from 'next-intl'
import { EcraBFApp } from './EcraBFApp'

/**
 * UI CONCEPTUAL DO BFAPP — UI-01 a UI-06.
 *
 * Substitui `homepage/UIConceptualBFApp.tsx`. Cada ecrã vive dentro de um
 * `EcraBFApp`, que lhe dá o espaço definitivo (9:16) e o selo "Conceito".
 *
 * PORQUE É QUE ISTO NÃO É INVENTAR DADOS: tudo aqui é EXEMPLO declarado,
 * com selo visível. Nenhum número é apresentado como resultado de um
 * utilizador real, como média de utilizadores ou como prova de eficácia.
 * São a forma do ecrã, não um testemunho.
 *
 * O que estes ecrãs mostram é o que o BFApp de lançamento tem de fazer —
 * ver `src/lib/launchGate.ts`. Se o produto real ficar diferente, é a
 * captura real que manda, e a copy à volta tem de ser revista.
 */

export type LocalTreino = 'casa' | 'parque' | 'ginasio'
export type SituacaoCoach = 'tempo' | 'parque' | 'equipamento' | 'semana' | 'limitacao'

/** Formata kg com uma casa decimal no formato do idioma. */
function useKg() {
  const locale = useLocale()
  const fmt = new Intl.NumberFormat(locale === 'en' ? 'en-GB' : locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
  return (n: number) => fmt.format(n)
}

function Bolha({ de, children }: { de: 'utilizador' | 'coach'; children: string }) {
  return (
    <p
      className={`max-w-[85%] px-3.5 py-2.5 text-[0.8125rem] leading-snug ${
        de === 'utilizador'
          ? 'self-end rounded-[14px_14px_4px_14px] bg-superficie-alta text-branco-cinza'
          : 'self-start rounded-[14px_14px_14px_4px] bg-superficie text-branco-cinza'
      }`}
    >
      {children}
    </p>
  )
}

/* ─────────────────────────────────────────────────────────────────────
   UI-01 — COACH
   ───────────────────────────────────────────────────────────────────── */

/**
 * A conversa. Sem `situacao` é a pergunta do dia ("o que treino hoje?");
 * com `situacao` é uma das cinco mudanças de contexto do capítulo
 * Adaptação — e mostra o ajuste aplicado ao plano.
 */
export function UICoach({ situacao }: { situacao?: SituacaoCoach }) {
  const t = useTranslations('bfapp')
  const base = situacao ? `adaptacao.${situacao}` : 'coach.padrao'

  return (
    <EcraBFApp
      captura={situacao ? `UI-01-${situacao}` : 'UI-01'}
      titulo={t('ecras.coach')}
    >
      <div className="flex flex-1 flex-col justify-end gap-2.5">
        <Bolha de="utilizador">{t(`${base}.user`)}</Bolha>
        <Bolha de="coach">{t(`${base}.coach`)}</Bolha>
        {situacao && (
          <p className="mt-1 inline-flex items-center gap-2 self-start rounded-[var(--radius-controlo)] border border-linha-forte px-2.5 py-1.5 text-[0.75rem] text-branco-cinza">
            <span aria-hidden="true" style={{ color: 'var(--color-verde)' }}>
              ✓
            </span>
            {t(`${base}.chip`)}
          </p>
        )}
      </div>
      <div className="mt-4 rounded-full border border-linha px-4 py-2.5 text-[0.75rem] text-aco">
        {t('coach.campo')}
      </div>
    </EcraBFApp>
  )
}

/* ─────────────────────────────────────────────────────────────────────
   UI-02 — TREINO DE HOJE
   ───────────────────────────────────────────────────────────────────── */

export function UITreino({ local }: { local: LocalTreino }) {
  const t = useTranslations('bfapp')
  const exercicios = [1, 2, 3, 4] as const

  return (
    <EcraBFApp captura={`UI-02-${local}`} titulo={t('ecras.treino')}>
      <p className="display display-cartao text-branco-cinza">{t(`treino.${local}.sessao`)}</p>
      <p className="mt-1 text-[0.75rem] text-aco">{t(`treino.${local}.meta`)}</p>

      <ul className="mt-4 flex flex-col divide-y divide-linha border-y border-linha">
        {exercicios.map((n) => (
          <li key={n} className="flex items-baseline justify-between gap-3 py-2.5 text-[0.8125rem]">
            <span className="min-w-0 text-branco-cinza">{t(`treino.${local}.e${n}n`)}</span>
            <span className="shrink-0 text-aco-claro [font-variant-numeric:tabular-nums]">
              {t(`treino.${local}.e${n}p`)}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2.5 text-[0.75rem] text-aco">{t(`treino.${local}.descanso`)}</p>

      <div className="mt-auto">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {[true, true, false].map((feito, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full ${feito ? 'bg-branco-cinza' : 'bg-superficie-alta'}`}
            />
          ))}
        </div>
        <p className="mt-2 text-[0.75rem] text-aco">{t('treino.semana')}</p>
        {/* Uma imagem de um botão, não um botão: não é interativo. */}
        <span className="mt-4 flex min-h-11 w-full items-center justify-center rounded-[var(--radius-controlo)] bg-brasa text-[0.8125rem] font-semibold text-branco-cinza">
          {t('treino.feito')}
        </span>
      </div>
    </EcraBFApp>
  )
}

/* ─────────────────────────────────────────────────────────────────────
   UI-03 — ALIMENTAÇÃO
   ───────────────────────────────────────────────────────────────────── */

export function UIAlimentacao({ modo }: { modo: 'registo' | 'sugestao' }) {
  const t = useTranslations('bfapp')
  const refeicoes = [1, 2, 3] as const

  return (
    <EcraBFApp captura={`UI-03-${modo}`} titulo={t('ecras.alimentacao')}>
      <p className="eyebrow text-[0.625rem] text-aco">{t('alimentacao.hoje')}</p>
      <ul className="mt-2 flex flex-col divide-y divide-linha">
        {refeicoes.map((n) => (
          <li key={n} className="flex items-baseline gap-3 py-2.5 text-[0.8125rem]">
            <span className="w-11 shrink-0 text-aco [font-variant-numeric:tabular-nums]">
              {t(`alimentacao.r${n}h`)}
            </span>
            <span className="min-w-0 text-branco-cinza">{t(`alimentacao.r${n}`)}</span>
          </li>
        ))}
      </ul>

      {modo === 'sugestao' ? (
        <div className="mt-auto rounded-[14px] border border-linha-forte bg-superficie p-3.5">
          <p className="eyebrow text-[0.625rem] text-aco-claro">{t('alimentacao.sugestaoLabel')}</p>
          <p className="mt-2 text-[0.8125rem] leading-snug text-branco-cinza">
            {t('alimentacao.sugestao')}
          </p>
        </div>
      ) : (
        <div className="mt-auto">
          <p className="text-[0.75rem] text-aco">{t('alimentacao.nota')}</p>
          <div className="mt-3 rounded-full border border-linha px-4 py-2.5 text-[0.75rem] text-aco">
            {t('alimentacao.campo')}
          </div>
        </div>
      )}
    </EcraBFApp>
  )
}

/* ─────────────────────────────────────────────────────────────────────
   UI-04 — PROGRESSO
   ───────────────────────────────────────────────────────────────────── */

/**
 * O percurso, não um número solto: onde começaste → onde estás → objetivo
 * → o que mudou → quanto falta → próxima ação. A linha do gráfico tem a
 * META marcada, para a distância que falta ser visível e não só legível.
 */
export function UIProgresso() {
  const t = useTranslations('bfapp')
  const kg = useKg()

  // Série de EXEMPLO (selo "Conceito"): dez semanas, não dados reais.
  const serie = [92.5, 92.2, 91.6, 91.4, 90.9, 90.6, 90.1, 89.8, 89.4, 89.0]
  const inicio = serie[0]
  const agora = serie[serie.length - 1]
  const objetivo = 84

  const L = 260
  const A = 84
  const max = 93
  const min = 83
  const x = (i: number) => (i / (serie.length - 1)) * L
  const y = (v: number) => ((max - v) / (max - min)) * A
  const linha = serie.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')

  return (
    <EcraBFApp captura="UI-04" titulo={t('ecras.progresso')}>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[0.6875rem] text-aco">{t('progresso.agora')}</p>
          <p className="flex items-baseline gap-1">
            <span className="display display-numero leading-none text-branco-cinza">{kg(agora)}</span>
            <span className="text-sm text-aco">kg</span>
          </p>
        </div>
        <div className="text-right text-[0.75rem] leading-relaxed">
          <p className="text-aco">
            {t('progresso.inicio')} <span className="text-branco-cinza">{kg(inicio)}</span>
          </p>
          <p className="text-aco">
            {t('progresso.objetivo')} <span className="text-branco-cinza">{kg(objetivo)}</span>
          </p>
        </div>
      </div>

      <svg viewBox={`0 0 ${L} ${A + 4}`} className="mt-4 w-full" role="img" aria-label={t('progresso.graficoAria')}>
        <line
          x1="0"
          x2={L}
          y1={y(objetivo)}
          y2={y(objetivo)}
          stroke="var(--color-aco)"
          strokeDasharray="3 4"
          strokeWidth="1"
        />
        <path d={linha} fill="none" stroke="var(--color-branco-cinza)" strokeWidth="2" strokeLinejoin="round" />
        <circle cx={x(serie.length - 1)} cy={y(agora)} r="3.5" fill="var(--color-branco-cinza)" />
      </svg>
      <p className="mt-1 flex justify-between text-[0.6875rem] text-aco">
        <span>{t('progresso.semana1')}</span>
        <span>{t('progresso.objetivoLinha')}</span>
      </p>

      <dl className="mt-4 flex flex-col divide-y divide-linha border-t border-linha text-[0.75rem]">
        <div className="py-2">
          <dt className="text-aco">{t('progresso.mudou')}</dt>
          <dd className="mt-0.5 text-branco-cinza">{t('progresso.mudouTexto')}</dd>
        </div>
        <div className="flex justify-between gap-3 py-2">
          <dt className="text-aco">{t('progresso.falta')}</dt>
          <dd className="text-branco-cinza">{kg(agora - objetivo)} kg</dd>
        </div>
        <div className="py-2">
          <dt className="text-aco">{t('progresso.proxima')}</dt>
          <dd className="mt-0.5 text-branco-cinza">{t('progresso.proximaTexto')}</dd>
        </div>
      </dl>
    </EcraBFApp>
  )
}

/* ─────────────────────────────────────────────────────────────────────
   UI-05 — DASHBOARD DE TREINO
   ───────────────────────────────────────────────────────────────────── */

/** Responde a "onde estou, o que fiz, o que faço agora" — não é uma
 *  coleção de números. */
export function UIDashTreino() {
  const t = useTranslations('bfapp')
  const dias = t('dias').split(',')
  // Exemplo: 0 = descanso, 1 = feito, 2 = planeado.
  const semana = [1, 0, 1, 0, 2, 0, 0]
  const minutos = [62, 90, 84, 88]

  return (
    <EcraBFApp captura="UI-05" titulo={t('ecras.dashTreino')}>
      <p className="eyebrow text-[0.625rem] text-aco">{t('dashTreino.semana')}</p>
      <ul className="mt-3 grid grid-cols-7 gap-1.5 text-center">
        {dias.map((d, i) => (
          <li key={i} className="flex flex-col items-center gap-1.5">
            <span className="text-[0.6875rem] text-aco">{d}</span>
            <span
              aria-hidden="true"
              className={`h-7 w-7 rounded-full ${
                semana[i] === 1
                  ? 'bg-branco-cinza'
                  : semana[i] === 2
                    ? 'border border-dashed border-branco-cinza'
                    : 'bg-superficie-alta'
              }`}
            />
          </li>
        ))}
      </ul>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-[0.75rem]">
        <div>
          <dt className="text-aco">{t('dashTreino.sessoes')}</dt>
          <dd className="display display-cartao mt-1 text-branco-cinza">{t('dashTreino.sessoesValor')}</dd>
        </div>
        <div>
          <dt className="text-aco">{t('dashTreino.consistencia')}</dt>
          <dd className="display display-cartao mt-1 text-branco-cinza">{t('dashTreino.consistenciaValor')}</dd>
        </div>
      </dl>

      <p className="mt-5 text-[0.6875rem] text-aco">{t('dashTreino.minutos')}</p>
      <div className="mt-2 flex h-12 items-end gap-2" aria-hidden="true">
        {minutos.map((m, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm ${i === minutos.length - 1 ? 'bg-branco-cinza' : 'bg-superficie-alta'}`}
            style={{ height: `${(m / 90) * 100}%` }}
          />
        ))}
      </div>

      <div className="mt-auto border-t border-linha pt-3 text-[0.75rem]">
        <p className="text-aco">{t('dashTreino.seguir')}</p>
        <p className="mt-0.5 text-branco-cinza">{t('dashTreino.seguirValor')}</p>
      </div>
    </EcraBFApp>
  )
}

/* ─────────────────────────────────────────────────────────────────────
   UI-06 — DASHBOARD DE ALIMENTAÇÃO
   ───────────────────────────────────────────────────────────────────── */

/** Contexto e padrões, não uma conta de calorias. */
export function UIDashAlimentacao() {
  const t = useTranslations('bfapp')
  const dias = t('dias').split(',')
  // Exemplo: refeições registadas por dia (de 3).
  const registadas = [3, 3, 2, 3, 2, 2, 2]

  return (
    <EcraBFApp captura="UI-06" titulo={t('ecras.dashAlimentacao')}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.75rem] text-aco">{t('dashAlimentacao.registadas')}</p>
        <p className="display display-cartao text-branco-cinza">{t('dashAlimentacao.registadasValor')}</p>
      </div>

      <ul className="mt-4 grid grid-cols-7 gap-1.5 text-center">
        {dias.map((d, i) => (
          <li key={i} className="flex flex-col items-center gap-1">
            {[0, 1, 2].map((r) => (
              <span
                key={r}
                aria-hidden="true"
                className={`h-3.5 w-full rounded-sm ${r < registadas[i] ? 'bg-branco-cinza' : 'bg-superficie-alta'}`}
              />
            ))}
            <span className="mt-1 text-[0.6875rem] text-aco">{d}</span>
          </li>
        ))}
      </ul>

      <dl className="mt-5 flex flex-col divide-y divide-linha border-t border-linha text-[0.75rem]">
        <div className="py-2">
          <dt className="text-aco">{t('dashAlimentacao.padrao')}</dt>
          <dd className="mt-0.5 text-branco-cinza">{t('dashAlimentacao.padraoValor')}</dd>
        </div>
        <div className="py-2">
          <dt className="text-aco">{t('dashAlimentacao.objetivo')}</dt>
          <dd className="mt-0.5 text-branco-cinza">{t('dashAlimentacao.objetivoValor')}</dd>
        </div>
      </dl>

      <div className="mt-auto rounded-[14px] border border-linha-forte bg-superficie p-3">
        <p className="eyebrow text-[0.625rem] text-aco-claro">{t('alimentacao.sugestaoLabel')}</p>
        <p className="mt-1.5 text-[0.75rem] leading-snug text-branco-cinza">{t('dashAlimentacao.nota')}</p>
      </div>
    </EcraBFApp>
  )
}

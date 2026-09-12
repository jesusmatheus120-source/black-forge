'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { generatePlanAction, regeneratePlanAction, type PlanActionResult } from '../lib/actions'

interface Props {
  label: string
  /** true para criar uma versão nova em vez de gerar a primeira. */
  regenerate?: boolean
}

/**
 * Dispara a geração do plano.
 *
 * O estado de "a carregar" é local (useTransition) porque a geração é
 * síncrona do ponto de vista do pedido — o RuleBasedPlanGenerator não faz
 * rede. Quando existir um gerador por IA, com latência real, este é o único
 * sítio que precisa de mudar: o estado 'generating' já existe na base de
 * dados e na UI.
 *
 * Nunca recebe o plano como resposta — a action devolve só o estado. O
 * conteúdo chega pelo refresh do Server Component, que passa pelo RLS.
 */
export function GeneratePlanButton({ label, regenerate = false }: Props) {
  const router = useRouter()
  const t = useTranslations('plan.erros')
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function handleClick() {
    setError(null)
    startTransition(async () => {
      const result: PlanActionResult = regenerate ? await regeneratePlanAction() : await generatePlanAction()

      if (result.ok) {
        router.refresh()
        return
      }
      setError(t(result.reason))
    })
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        aria-busy={pending}
        className="mt-4 w-full rounded-superficie border border-dourado/40 bg-dourado/10 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-dourado transition-colors hover:bg-dourado/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado/50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? t('aGerar') : label}
      </button>

      {error && (
        <p role="alert" className="mt-2 text-[11px] leading-relaxed text-brasa-texto">
          {error}
        </p>
      )}
    </div>
  )
}

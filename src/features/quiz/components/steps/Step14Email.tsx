'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { QuizInput } from '../shared/QuizInput'
import { StepCTA } from '../shared/StepCTA'
import { SocialProof } from '../shared/SocialProof'
import { trackEvent } from '@/features/quiz/lib/analytics'
import { saveQuizProgress } from '@/features/quiz/lib/persist'
import { extractAnswers } from '@/features/quiz/store/useQuizStore'

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function Step14Email() {
  const t = useTranslations('quiz.step14')
  const { email, rgpd, setField, nextStep, currentStep } = useQuizStore()
  const [emailError, setEmailError] = useState('')
  const [rgpdError, setRgpdError] = useState('')
  // Consentimento explícito e separado para os dados do quiz enquadráveis
  // no Artigo 9.º RGPD (objetivo, tipo de corpo, limitações, obstáculo).
  // Nunca reutiliza o checkbox de rgpd acima, que é sobre email/comunicações.
  const [specialConsent, setSpecialConsent] = useState(false)

  const handleSubmit = () => {
    let valid = true
    if (!isValidEmail(email)) {
      setEmailError(t('errorEmail'))
      valid = false
    } else {
      setEmailError('')
    }
    if (!rgpd) {
      setRgpdError(t('errorRgpd'))
      valid = false
    } else {
      setRgpdError('')
    }
    if (!valid) return

    trackEvent('email_submitted', { email })

    // Envio explícito com a flag de consentimento especial — recusar esta
    // checkbox nunca bloqueia o quiz, só significa que os campos sensíveis
    // (objetivo, tipo de corpo, limitações, obstáculo) não são guardados no
    // servidor ainda (continuam só em localStorage, como hoje).
    void saveQuizProgress({
      answers: extractAnswers(useQuizStore.getState()),
      currentStep,
      completed: false,
      specialConsent,
    })

    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8">
      <StepTitle title={t('title')} subtitle={t('subtitle')} size="large" />

      <div className="superficie mb-5 px-4 py-4">
        <p className="text-sm text-aco-claro leading-relaxed">{t('contextLine1')}</p>
        <p className="mt-2 text-sm text-aco-claro leading-relaxed">{t('contextLine2')}</p>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        <QuizInput
          value={email}
          onChange={(v) => {
            setField('email', v)
            if (emailError) setEmailError('')
          }}
          placeholder={t('placeholder')}
          error={emailError}
        />

        <label className="flex items-start gap-3 cursor-pointer">
          <div className="relative flex-shrink-0 mt-0.5">
            <input
              type="checkbox"
              checked={rgpd}
              onChange={(e) => {
                setField('rgpd', e.target.checked)
                if (rgpdError) setRgpdError('')
              }}
              className="sr-only"
            />
            <div
              className={[
                'w-5 h-5 rounded-md border flex items-center justify-center transition-all',
                rgpd ? 'border-branco-cinza bg-branco-cinza' : 'border-linha-forte bg-transparent',
              ].join(' ')}
            >
              {rgpd && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    className="stroke-fundo"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </div>
          <span className="text-sm text-aco leading-relaxed">{t('rgpd')}</span>
        </label>
        {rgpdError && <p className="text-sm text-brasa-texto -mt-2">{rgpdError}</p>}

        {/* Consentimento explícito e separado — nunca reutiliza o rgpd acima. */}
        <label className="flex items-start gap-3 cursor-pointer">
          <div className="relative flex-shrink-0 mt-0.5">
            <input
              type="checkbox"
              checked={specialConsent}
              onChange={(e) => setSpecialConsent(e.target.checked)}
              className="sr-only"
            />
            <div
              className={[
                'w-5 h-5 rounded-md border flex items-center justify-center transition-all',
                specialConsent
                  ? 'border-branco-cinza bg-branco-cinza'
                  : 'border-linha-forte bg-transparent',
              ].join(' ')}
            >
              {specialConsent && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    className="stroke-fundo"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </div>
          <span className="text-sm text-aco leading-relaxed">
            {t('specialConsentLabel')}
            <span className="block mt-1 text-xs text-aco">{t('specialConsentExplain')}</span>
          </span>
        </label>
      </div>

      <StepCTA label={t('cta')} onClick={handleSubmit} variant="red" />
      <SocialProof text={t('socialProof')} />
    </div>
  )
}

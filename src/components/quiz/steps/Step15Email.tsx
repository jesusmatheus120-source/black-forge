'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useQuizStore } from '@/store/useQuizStore'
import { StepTitle } from '../shared/StepTitle'
import { QuizInput } from '../shared/QuizInput'
import { StepCTA } from '../shared/StepCTA'
import { SocialProof } from '../shared/SocialProof'
import { trackEvent } from '@/lib/quiz/analytics'

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function Step15Email() {
  const t = useTranslations('quiz.step15')
  const { email, rgpd, setField, nextStep } = useQuizStore()
  const [emailError, setEmailError] = useState('')
  const [rgpdError, setRgpdError] = useState('')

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
    nextStep()
  }

  return (
    <div className="flex flex-col flex-1 px-5 pt-8">
      <StepTitle title={t('title')} subtitle={t('subtitle')} size="large" />

      <div className="mb-5 rounded-2xl border border-[#D4A017]/15 bg-[#0B0900] px-4 py-4">
        <p className="text-sm text-[#D4D0C8] leading-relaxed">{t('contextLine1')}</p>
        <p className="mt-2 text-sm text-[#8A8A8A] leading-relaxed">{t('contextLine2')}</p>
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
                rgpd ? 'border-[#D4A017] bg-[#D4A017]' : 'border-[#333333] bg-transparent',
              ].join(' ')}
            >
              {rgpd && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="#050505"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </div>
          <span className="text-sm text-[#B8B8B8] leading-relaxed">{t('rgpd')}</span>
        </label>
        {rgpdError && <p className="text-sm text-[#E53935] -mt-2">{rgpdError}</p>}
      </div>

      <StepCTA label={t('cta')} onClick={handleSubmit} variant="red" />
      <SocialProof text={t('socialProof')} />
    </div>
  )
}

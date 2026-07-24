'use client'

import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'
import { QuizProgress } from './QuizProgress'
import { SlideWrapper } from './shared/SlideWrapper'
import { Toast } from './shared/Toast'
import { trackEvent } from '@/features/quiz/lib/analytics'

import { Step01Sexo } from './steps/Step01Sexo'
import { Step02Idade } from './steps/Step02Idade'
import { Step03Objetivo } from './steps/Step03Objetivo'
import { Step04CorpoAtual } from './steps/Step04CorpoAtual'
import { Step05CorpoDesejado } from './steps/Step05CorpoDesejado'
import { Step06Experiencia } from './steps/Step06Experiencia'
import { Step07LocalTreino } from './steps/Step07LocalTreino'
import { Step08Frequencia } from './steps/Step08Frequencia'
import { Step09Duracao } from './steps/Step09Duracao'
import { Step10Areas } from './steps/Step10Areas'
import { Step11Limitacoes } from './steps/Step11Limitacoes'
import { Step12Agua } from './steps/Step12Agua'
import { Step13Obstaculo } from './steps/Step13Obstaculo'
import { Step14Compromisso } from './steps/Step14Compromisso'
import { Step15Email } from './steps/Step15Email'
import { Step16Analise } from './steps/Step16Analise'
import { Step17Resultado } from './steps/Step17Resultado'
import { Step18Paywall } from './steps/Step18Paywall'

const STEPS: Record<number, React.ComponentType> = {
  1: Step01Sexo,
  2: Step02Idade,
  3: Step03Objetivo,
  4: Step04CorpoAtual,
  5: Step05CorpoDesejado,
  6: Step06Experiencia,
  7: Step07LocalTreino,
  8: Step08Frequencia,
  9: Step09Duracao,
  10: Step10Areas,
  11: Step11Limitacoes,
  12: Step12Agua,
  13: Step13Obstaculo,
  14: Step14Compromisso,
  15: Step15Email,
  16: Step16Analise,
  17: Step17Resultado,
  18: Step18Paywall,
}

export function QuizShell() {
  const { currentStep, direction } = useQuizStore()
  const StepComponent = STEPS[currentStep]
  const showProgress = currentStep <= 15

  useEffect(() => {
    if (currentStep === 1) {
      trackEvent('quiz_started')
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="h-[100dvh] flex flex-col overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 90% 50% at 50% 0%, rgba(212,160,23,0.06) 0%, transparent 55%), #050505',
      }}
    >
      {showProgress && <QuizProgress />}
      <div className="flex-1 flex flex-col overflow-y-auto">
        <AnimatePresence mode="wait" initial={false}>
          <SlideWrapper key={currentStep} stepKey={currentStep} direction={direction}>
            {StepComponent ? <StepComponent /> : null}
          </SlideWrapper>
        </AnimatePresence>
      </div>
      <Toast />
    </div>
  )
}

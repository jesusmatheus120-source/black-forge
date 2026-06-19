import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type {
  QuizAnswers,
  FocusAreaId,
  LimitationId,
} from '@/lib/quiz/types'
import { TOTAL_STEPS } from '@/lib/quiz/constants'

interface QuizStore extends QuizAnswers {
  currentStep: number
  direction: 'forward' | 'back'
  toastMessage: string | null

  setField: <K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) => void
  toggleMulti: (
    field: 'areasFoco' | 'limitacoes',
    value: FocusAreaId | LimitationId
  ) => void
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  showToast: (message: string) => void
  reset: () => void
}

const INITIAL_ANSWERS: QuizAnswers & { currentStep: number } = {
  currentStep: 1,
  sexo: null,
  idade: null,
  objetivo: null,
  tipoCorpoAtual: null,
  tipoCorpoDesejado: null,
  experiencia: null,
  localTreino: null,
  diasSemana: null,
  tempoSessao: null,
  areasFoco: [],
  limitacoes: [],
  agua: null,
  motivacao: null,
  compromisso: null,
  email: '',
  rgpd: false,
  selectedPlan: null,
}

const noopStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
}

let toastTimer: ReturnType<typeof setTimeout> | null = null

export const useQuizStore = create<QuizStore>()(
  persist(
    (set, get) => ({
      ...INITIAL_ANSWERS,
      direction: 'forward' as const,
      toastMessage: null,

      setField: (key, value) => set({ [key]: value } as Partial<QuizStore>),

      toggleMulti: (field, value) => {
        const current = get()[field] as (FocusAreaId | LimitationId)[]
        const exists = current.includes(value as never)
        set({
          [field]: exists ? current.filter((v) => v !== value) : [...current, value],
        } as Partial<QuizStore>)
      },

      nextStep: () => {
        const { currentStep } = get()
        if (currentStep < TOTAL_STEPS) {
          set({ currentStep: currentStep + 1, direction: 'forward' })
        }
      },

      prevStep: () => {
        const { currentStep } = get()
        if (currentStep > 1) {
          set({ currentStep: currentStep - 1, direction: 'back' })
        }
      },

      goToStep: (step) => {
        const { currentStep } = get()
        set({ currentStep: step, direction: step > currentStep ? 'forward' : 'back' })
      },

      showToast: (message) => {
        if (toastTimer) clearTimeout(toastTimer)
        set({ toastMessage: message })
        toastTimer = setTimeout(() => set({ toastMessage: null }), 1500)
      },

      reset: () => set({ ...INITIAL_ANSWERS, direction: 'forward', toastMessage: null }),
    }),
    {
      name: 'bf-quiz-v1',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? localStorage : noopStorage
      ),
      partialize: (state) => ({
        currentStep: state.currentStep,
        sexo: state.sexo,
        idade: state.idade,
        objetivo: state.objetivo,
        tipoCorpoAtual: state.tipoCorpoAtual,
        tipoCorpoDesejado: state.tipoCorpoDesejado,
        experiencia: state.experiencia,
        localTreino: state.localTreino,
        diasSemana: state.diasSemana,
        tempoSessao: state.tempoSessao,
        areasFoco: state.areasFoco,
        limitacoes: state.limitacoes,
        agua: state.agua,
        motivacao: state.motivacao,
        compromisso: state.compromisso,
        email: state.email,
        rgpd: state.rgpd,
        selectedPlan: state.selectedPlan,
      }),
    }
  )
)

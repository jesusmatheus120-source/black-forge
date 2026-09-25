import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type {
  QuizAnswers,
  FocusAreaId,
  LimitationId,
  LocationId,
} from '@/features/quiz/lib/types'
import { TOTAL_STEPS, EMAIL_STEP } from '@/features/quiz/lib/constants'
import { saveQuizProgress } from '@/features/quiz/lib/persist'

interface QuizStore extends QuizAnswers {
  currentStep: number
  direction: 'forward' | 'back'
  toastMessage: string | null

  setField: <K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) => void
  toggleMulti: (
    field: 'areasFoco' | 'limitacoes' | 'localTreino',
    value: FocusAreaId | LimitationId | LocationId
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
  objetivoSecundario: null,
  tipoCorpoAtual: null,
  tipoCorpoDesejado: null,
  experiencia: null,
  localTreino: [],
  diasSemana: null,
  tempoSessao: null,
  areasFoco: [],
  limitacoes: [],
  agua: null,
  motivacao: [],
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

// Extrai só os campos de QuizAnswers do estado completo da store (que
// também tem currentStep/direction/toastMessage misturados). Exportado
// para ser reutilizado fora da store (ex: Step15Email.tsx).
export function extractAnswers(state: QuizAnswers): QuizAnswers {
  return {
    sexo: state.sexo,
    idade: state.idade,
    objetivo: state.objetivo,
    objetivoSecundario: state.objetivoSecundario,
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
    email: state.email,
    rgpd: state.rgpd,
    selectedPlan: state.selectedPlan,
  }
}

export const useQuizStore = create<QuizStore>()(
  persist(
    (set, get) => ({
      ...INITIAL_ANSWERS,
      direction: 'forward' as const,
      toastMessage: null,

      setField: (key, value) => {
        set({ [key]: value } as Partial<QuizStore>)
        // selectedPlan muda fora da transição de passo (Step18 não avança
        // para um passo 19) — guarda-o explicitamente para não se perder.
        if (key === 'selectedPlan') {
          const state = get()
          void saveQuizProgress({
            answers: extractAnswers(state),
            currentStep: state.currentStep,
            completed: state.currentStep > EMAIL_STEP,
          })
        }
      },

      toggleMulti: (field, value) => {
        const current = get()[field] as (FocusAreaId | LimitationId | LocationId)[]
        const exists = current.includes(value as never)
        set({
          [field]: exists ? current.filter((v) => v !== value) : [...current, value],
        } as Partial<QuizStore>)
      },

      nextStep: () => {
        const state = get()
        if (state.currentStep < TOTAL_STEPS) {
          const newStep = state.currentStep + 1
          set({ currentStep: newStep, direction: 'forward' })
          // Guarda o progresso a cada passo concluído — nunca bloqueia a
          // transição (fire-and-forget), ver lib/quiz/persist.ts.
          void saveQuizProgress({
            answers: extractAnswers(state),
            currentStep: newStep,
            completed: newStep > EMAIL_STEP,
          })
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
      // v2 = 2026-09-12, quando o passo do compromisso saiu e os passos 15-18
      // passaram a 14-17. O estado guardado em v1 aponta para números que já
      // não significam o mesmo; trocar o nome da chave descarta-o em vez de o
      // reinterpretar mal.
      name: 'bf-quiz-v2',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? localStorage : noopStorage
      ),
      partialize: (state) => ({
        currentStep: state.currentStep,
        sexo: state.sexo,
        idade: state.idade,
        objetivo: state.objetivo,
        objetivoSecundario: state.objetivoSecundario,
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
        email: state.email,
        rgpd: state.rgpd,
        selectedPlan: state.selectedPlan,
      }),
    }
  )
)

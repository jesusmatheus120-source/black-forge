export type QuizEvent =
  | 'quiz_started'
  | 'step_completed'
  | 'email_submitted'
  | 'analysis_started'
  | 'analysis_completed'
  | 'result_viewed'
  | 'paywall_viewed'
  | 'checkout_started'
  | 'purchase_completed'

export function trackEvent(event: QuizEvent, data?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return
  // Substituir por analytics real (ex: Vercel Analytics, PostHog) quando disponível
  console.debug('[BF Analytics]', event, data)
}

'use client'

import { useTranslations } from 'next-intl'

const MICROCOPY_KEYS = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'] as const

export function useRandomMicrocopy(): () => string {
  const t = useTranslations('quiz.microcopy')
  return () => t(MICROCOPY_KEYS[Math.floor(Math.random() * MICROCOPY_KEYS.length)])
}

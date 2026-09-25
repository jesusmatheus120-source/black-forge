'use client'

import { useEffect } from 'react'
import { useQuizStore, extractAnswers } from '@/features/quiz/store/useQuizStore'
import type { QuizAnswers } from '@/features/quiz/lib/types'
import { EMAIL_STEP, TOTAL_STEPS } from '@/features/quiz/lib/constants'

interface Props {
  /** Respostas já guardadas no servidor, ou null se não houver nenhumas. */
  saved: { answers: Partial<QuizAnswers>; currentStep: number } | null
  children: React.ReactNode
}

/**
 * Carrega no store as respostas que já estão guardadas no servidor.
 *
 * PORQUE É PRECISO: o `zustand/persist` do questionário guarda em
 * localStorage, que é por browser. Quem responde ao questionário no
 * telemóvel e depois abre a conta no portátil encontrava o questionário
 * vazio, mesmo tendo as respostas guardadas no servidor — e ao refazê-lo
 * perdia tudo o que já tinha respondido.
 *
 * REGRA DE PRECEDÊNCIA: o localStorage ganha sempre. Se já houver respostas
 * locais, este componente não toca em nada. O local é mais recente por
 * definição (o servidor só é atualizado a partir dele) e sobrepor-lhe dados
 * do servidor apagaria trabalho que o utilizador acabou de fazer.
 *
 * Só hidrata uma vez, e só quando o store está mesmo vazio.
 */
export function QuizHydrator({ saved, children }: Props) {
  useEffect(() => {
    if (!saved) return

    const state = useQuizStore.getState()
    const local = extractAnswers(state)

    // "Vazio" = nenhuma resposta de conteúdo. O email e o rgpd não contam,
    // porque podem vir preenchidos sem o questionário ter começado.
    const temRespostasLocais =
      local.sexo !== null ||
      local.idade !== null ||
      local.experiencia !== null ||
      local.localTreino.length > 0 ||
      local.areasFoco.length > 0

    if (!temRespostasLocais) {
      // Reidrata campo a campo através do setter existente — nunca substitui
      // o store inteiro, para não perder `direction`, `toastMessage` nem os
      // próprios métodos.
      for (const [key, value] of Object.entries(saved.answers)) {
        if (value !== undefined && value !== null) {
          state.setField(key as keyof QuizAnswers, value as never)
        }
      }
      // ── Travão de posição ──
      //
      // Duas razões. A primeira: a 2026-09-12 o passo do compromisso saiu e
      // os passos 15-18 passaram a 14-17, por isso um `current_step` gravado
      // antes disso aponta para um ecrã diferente do que a pessoa via. A
      // segunda, permanente: sem email não há plano para gerar, e cair na
      // análise sem ele daria um ecrã de resultado vazio.
      //
      // Nunca retomar depois do passo do email sem email. Nenhuma resposta se
      // perde — são guardadas por nome de campo, não por número de passo.
      const passoGuardado = Math.min(saved.currentStep, TOTAL_STEPS)
      const temEmail = Boolean(saved.answers.email)
      const passo = temEmail ? passoGuardado : Math.min(passoGuardado, EMAIL_STEP)

      if (passo > 1) {
        state.goToStep(passo)
      }
    }
  }, [saved])

  // Renderiza sempre. Não há gate de "pronto" de propósito: um estado extra
  // só para esconder um passo durante um frame obrigaria a um setState
  // dentro do efeito — o padrão que o projeto já tem a mais e que o lint
  // sinaliza. O store reage à hidratação e a UI acompanha.
  return <>{children}</>
}

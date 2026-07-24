'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useQuizStore } from '@/features/quiz/store/useQuizStore'

export function Toast() {
  const toastMessage = useQuizStore((s) => s.toastMessage)

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-8 z-40 flex justify-center px-5">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="rounded-full border border-[#D4A017]/40 bg-[#110E00]/95 px-5 py-2.5 shadow-[0_0_24px_rgba(212,160,23,0.18)] backdrop-blur-sm"
          >
            <span className="text-sm font-semibold text-[#D4A017]">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

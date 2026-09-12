"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
}

// Wrapper partilhado por todas as secções de /conta — garante espaçamento,
// raio e sombra consistentes, e a mesma animação de entrada subtil em
// todos os cartões.
export function AccountCard({ children, className, delay = 0 }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={`rounded-modal border border-aco/25 bg-superficie p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-8 ${className ?? ""}`}
    >
      {children}
    </motion.section>
  );
}

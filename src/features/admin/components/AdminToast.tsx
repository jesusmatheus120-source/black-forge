"use client";

import { motion } from "framer-motion";
import type { ToastItem } from "./ToastProvider";

const TOAST_STYLES: Record<ToastItem['type'], { bg: string; border: string; icon: string; iconColor: string }> = {
  success: {
    bg: 'bg-[var(--color-superficie-alta)]',
    border: 'border-verde/30',
    icon: '✓',
    iconColor: 'text-verde',
  },
  error: {
    bg: 'bg-[var(--color-superficie-alta)]',
    border: 'border-brasa/30',
    icon: '✕',
    iconColor: 'text-brasa-texto',
  },
  warning: {
    bg: 'bg-[var(--color-dourado)]',
    border: 'border-dourado/30',
    icon: '⚠',
    iconColor: 'text-dourado',
  },
  info: {
    bg: 'bg-[var(--color-superficie-alta)]',
    border: 'border-aco/30',
    icon: 'i',
    iconColor: 'text-branco-cinza',
  },
};

interface Props {
  toast: ToastItem;
  onDismiss: () => void;
}

export function AdminToast({ toast, onDismiss }: Props) {
  const styles = TOAST_STYLES[toast.type];

  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, x: 48, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 24, scale: 0.97 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`pointer-events-auto flex items-center gap-3 rounded-superficie border px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-sm ${styles.bg} ${styles.border}`}
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${styles.iconColor}`}
        aria-hidden="true"
      >
        {styles.icon}
      </span>
      <span className="text-sm font-medium text-branco-cinza">{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Fechar notificação"
        className="ml-1 shrink-0 text-aco hover:text-branco-cinza transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </motion.div>
  );
}

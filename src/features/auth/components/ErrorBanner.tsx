"use client";

import { motion } from "framer-motion";

interface Props {
  message: string;
}

export function ErrorBanner({ message }: Props) {
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, x: 0 }}
      animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
      transition={{ duration: 0.4 }}
      className="mb-5 flex items-start gap-2.5 rounded-superficie border border-brasa/40 bg-brasa/10 px-4 py-3 text-sm text-branco-cinza"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="mt-0.5 flex-shrink-0 text-brasa"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 8v5M12 16h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span>{message}</span>
    </motion.div>
  );
}

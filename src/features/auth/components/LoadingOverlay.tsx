"use client";

import { AnimatePresence, motion } from "framer-motion";

interface Props {
  active: boolean;
  label: string;
}

// Overlay para envolver um cartão enquanto uma ação está pendente
// (ex.: durante o redirect após um Server Action ter sucesso).
export function LoadingOverlay({ active, label }: Props) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 rounded-modal bg-fundo/80 backdrop-blur-sm"
        >
          <span
            className="h-8 w-8 rounded-full border-2 border-linha-forte border-t-branco-cinza animate-spin"
            aria-hidden="true"
          />
          <span className="text-sm text-branco-cinza">{label}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Separadores mínimos, 3 itens estáticos — sem roving-tabindex (não
 * precisa para este tamanho, mesmo nível de interação do nav de pills do
 * FAQ, que também não implementa). Indicador ativo NEUTRO por defeito
 * (mesma convenção `bg-superficie-alta text-branco-cinza` do FAQ) — nunca
 * brasa nem dourado sem override deliberado, para não competir com um CTA
 * na mesma secção ("um acento por ecrã").
 */
export function Tabs({
  items,
  defaultId,
}: {
  items: { id: string; label: string; content: ReactNode }[];
  defaultId?: string;
}) {
  const [activeId, setActiveId] = useState(defaultId ?? items[0]?.id);
  const reduceMotion = useReducedMotion();
  const active = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div>
      <div role="tablist" className="flex items-center gap-2 border-b border-linha">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={isActive}
              aria-controls={`painel-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`rounded-t-[var(--radius-controlo)] px-3 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                isActive ? "bg-superficie-alta text-branco-cinza" : "text-aco hover:text-branco-cinza"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active?.id}
          id={`painel-${active?.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active?.id}`}
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
        >
          {active?.content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

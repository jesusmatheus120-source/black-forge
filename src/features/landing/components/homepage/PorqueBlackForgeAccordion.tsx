"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Accordion mobile de "Porquê o Black Forge" — mesma forma do FAQ
 * (`FAQPage.tsx`, `AccordionItem`), copiada aqui em vez de importada (a
 * consolidação das 3 cópias existentes fica para um ticket separado, ver
 * plano de implementação). Um item aberto de cada vez.
 */
export function PorqueBlackForgeAccordion({
  items,
}: {
  items: { id: string; titulo: string; claro?: boolean; content: ReactNode }[];
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const shouldReduce = useReducedMotion();

  return (
    <div>
      {items.map((item) => {
        const open = item.id === openId;
        const panelId = `porque-painel-${item.id}`;
        const headerId = `porque-cabecalho-${item.id}`;
        return (
          <div key={item.id} className="border-t border-linha first:border-t-0">
            <button
              id={headerId}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenId(open ? null : item.id)}
              className={`flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-150 hover:text-branco-cinza ${
                open ? "text-branco-cinza" : "text-aco-claro"
              }`}
            >
              <span className="display display-cartao">{item.titulo}</span>
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-controlo)] border border-linha-forte text-aco-claro transition-transform duration-200"
                style={{ transform: open ? "rotate(45deg)" : "none" }}
                aria-hidden="true"
              >
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={headerId}
                  initial={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={shouldReduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="pb-5">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

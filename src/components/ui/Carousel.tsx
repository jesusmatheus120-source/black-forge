"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Carrossel mínimo, 1 painel de cada vez, para mobile — sem drag manual em
 * JS: usa `scroll-snap` nativo (dá inércia/momentum de graça, funciona com
 * trackpad e touch) e só usa JavaScript para saber qual painel está
 * encaixado (para os pontos) e para levar um clique num ponto até lá.
 *
 * Não é uma biblioteca genérica — construído só para este uso (a grelha "O
 * sistema" em mobile). Ver docs/2026-09-14-arquitetura-final-homepage-desktop-mobile.md.
 */
export function Carousel({
  items,
  ariaLabel,
}: {
  items: { id: string; content: ReactNode }[];
  ariaLabel: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = panelRefs.current.findIndex((el) => el === entry.target);
            if (index !== -1) setActiveIndex(index);
          }
        }
      },
      { root: track, threshold: 0.6 }
    );

    for (const el of panelRefs.current) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items.length]);

  return (
    <div role="group" aria-roledescription="carousel" aria-label={ariaLabel}>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {items.map((item, i) => (
          <div
            key={item.id}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className="w-full flex-shrink-0 snap-center"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${items.length}`}
          >
            {item.content}
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Ir para o painel ${i + 1} de ${items.length}`}
            onClick={() => {
              panelRefs.current[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            }}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              i === activeIndex ? "w-6 bg-branco-cinza" : "w-1.5 bg-aco/40"
            }`}
          />
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        Painel {activeIndex + 1} de {items.length}
      </p>
    </div>
  );
}

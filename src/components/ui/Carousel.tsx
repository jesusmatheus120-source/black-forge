"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function formatarModelo(modelo: string, atual: number, total: number): string {
  return modelo.replace("{atual}", String(atual)).replace("{total}", String(total));
}

/**
 * Carrossel mínimo, 1 painel de cada vez, para mobile — sem drag manual em
 * JS: usa `scroll-snap` nativo (dá inércia/momentum de graça, funciona com
 * trackpad e touch) e só usa JavaScript para saber qual painel está
 * encaixado (para os pontos) e para levar um clique num ponto até lá.
 *
 * Não é uma biblioteca genérica — construído só para este uso (a grelha "O
 * sistema" em mobile). Ver docs/2026-09-14-arquitetura-final-homepage-desktop-mobile.md.
 *
 * Os textos de acessibilidade são passados pelo chamador como MODELOS
 * (strings com `{atual}`/`{total}` literais, ex.: `t.raw('...')` do
 * next-intl), nunca como funções — este é um Client Component, e o
 * chamador (`SistemaSection`) é um Server Component. Passar uma função de
 * um Server Component para um Client Component falha em runtime ("Functions
 * cannot be passed directly to Client Components") — só o `tsc`/`build`
 * não apanham isto, é um erro só visível a renderizar a página a sério.
 */
export function Carousel({
  items,
  ariaLabel,
  slideLabelModelo = "{atual} de {total}",
  goToLabelModelo = "Ir para o painel {atual} de {total}",
}: {
  items: { id: string; content: ReactNode }[];
  ariaLabel: string;
  slideLabelModelo?: string;
  goToLabelModelo?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Entre todas as entradas do lote, fica com a de maior intersectionRatio
    // — não a primeira que cruzar o limiar. Em scroll rápido dois painéis
    // vizinhos podem cruzar 0.6 no mesmo lote; sem isto, os pontos podiam
    // ficar a apontar para o painel a entrar em vez do que ficou visível.
    const observer = new IntersectionObserver(
      (entries) => {
        const maisVisivel = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!maisVisivel) return;
        const index = panelRefs.current.findIndex((el) => el === maisVisivel.target);
        if (index !== -1) setActiveIndex(index);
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
            aria-label={formatarModelo(slideLabelModelo, i + 1, items.length)}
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
            aria-label={formatarModelo(goToLabelModelo, i + 1, items.length)}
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
        {formatarModelo(slideLabelModelo, activeIndex + 1, items.length)}
      </p>
    </div>
  );
}

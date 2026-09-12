"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TocEntry {
  id: string;
  title: string;
}

interface Props {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  tocLabel: string;
  backToTopLabel: string;
  toc: TocEntry[];
  children: ReactNode;
}

// Estrutura partilhada por Termos, Privacidade e Cookies: hero grande,
// índice fixo (só desktop) com destaque da secção visível, conteúdo com
// largura de leitura confortável, e botão de voltar ao topo.
export function LegalPageShell({
  eyebrow,
  title,
  subtitle,
  lastUpdatedLabel,
  lastUpdatedDate,
  tocLabel,
  backToTopLabel,
  toc,
  children,
}: Props) {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      setShowBackToTop(window.scrollY > 480);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const headings = toc
      .map((entry) => document.getElementById(entry.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  function scrollToId(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <div className="min-h-screen bg-fundo">
      <section className="relative overflow-hidden px-4 pb-14 pt-32 sm:px-6 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212,161,42,0.08) 0%, transparent 70%)",
          }}
        />
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-dourado">{eyebrow}</p>
          <h1
            className="mt-4 text-3xl font-black uppercase leading-tight text-branco-cinza sm:text-5xl"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
          >
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-aco sm:text-base">{subtitle}</p>
          <p className="mt-6 text-xs uppercase tracking-[0.08em] text-aco">
            {lastUpdatedLabel}: {lastUpdatedDate}
          </p>
        </motion.div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
          <nav aria-label={tocLabel} className="hidden lg:block">
            <div className="sticky top-28 rounded-superficie border border-aco/20 bg-superficie p-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-branco-cinza">{tocLabel}</p>
              <ul className="mt-3 space-y-1">
                {toc.map((entry) => {
                  const isActive = activeId === entry.id;
                  return (
                    <li key={entry.id}>
                      <a
                        href={`#${entry.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToId(entry.id);
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={`block rounded-controlo px-2.5 py-1.5 text-sm leading-snug transition-colors ${
                          isActive
                            ? "bg-dourado/10 text-dourado"
                            : "text-aco hover:bg-dourado/5 hover:text-branco-cinza"
                        }`}
                      >
                        {entry.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

          <div
            ref={contentRef}
            className="max-w-2xl space-y-8 rounded-modal border border-aco/25 bg-superficie p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-8 lg:max-w-none"
          >
            {children}
          </div>
        </div>
      </div>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
          aria-label={backToTopLabel}
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-dourado/40 bg-fundo text-dourado shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-colors hover:bg-dourado/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dourado"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
}

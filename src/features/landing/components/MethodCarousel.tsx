"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { useLocale } from "next-intl";

// Frases sobre o método — sem nomes, sem resultados fabricados, sem
// avaliações. Só o que é verificável hoje: como o método funciona.
const STATEMENTS = {
  pt: [
    { quote: "O plano adapta-se a ti, não o contrário — nível, tempo e equipamento que tens.", label: "Personalização" },
    { quote: "Disciplina não é motivação. É uma estrutura que segues mesmo nos dias difíceis.", label: "Disciplina" },
    { quote: "Calistenia e peso corporal. Treinas onde estiveres, sem depender de ginásio.", label: "Calistenia" },
    { quote: "O plano evolui contigo semana a semana — nunca fica parado no mesmo sítio.", label: "Evolução Contínua" },
    { quote: "Um plano que consegues seguir vale mais do que um plano perfeito que abandonas.", label: "Consistência" },
  ],
  en: [
    { quote: "The plan adapts to you, not the other way around — your level, time, and equipment.", label: "Personalisation" },
    { quote: "Discipline isn't motivation. It's a structure you follow even on the hard days.", label: "Discipline" },
    { quote: "Calisthenics and bodyweight training. Train wherever you are, no gym required.", label: "Calisthenics" },
    { quote: "The plan evolves with you week by week — it never stays static.", label: "Continuous Evolution" },
    { quote: "A plan you can actually follow beats a perfect plan you abandon.", label: "Consistency" },
  ],
  es: [
    { quote: "El plan se adapta a ti, no al contrario — tu nivel, tiempo y equipamiento.", label: "Personalización" },
    { quote: "La disciplina no es motivación. Es una estructura que sigues incluso en los días difíciles.", label: "Disciplina" },
    { quote: "Calistenia y peso corporal. Entrenas donde estés, sin depender de un gimnasio.", label: "Calistenia" },
    { quote: "El plan evoluciona contigo semana a semana — nunca se queda parado.", label: "Evolución Continua" },
    { quote: "Un plan que consigues seguir vale más que un plan perfecto que abandonas.", label: "Consistencia" },
  ],
};

export function MethodCarousel() {
  const locale = useLocale() as "pt" | "en" | "es";
  const list = STATEMENTS[locale] ?? STATEMENTS.pt;
  const total = list.length;

  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  const idxRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const inTransition = useRef(false);
  const touchStartX = useRef<number | null>(null);

  const fadeTo = useCallback((newIdx: number) => {
    if (inTransition.current) return;
    inTransition.current = true;
    setVisible(false);
    setTimeout(() => {
      idxRef.current = newIdx;
      setIdx(newIdx);
      setVisible(true);
      inTransition.current = false;
    }, 290);
  }, []);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      fadeTo((idxRef.current + 1) % total);
    }, 5000);
  }, [fadeTo, total]);

  useEffect(() => { startTimer(); return () => { if (timerRef.current) clearInterval(timerRef.current); }; }, [startTimer]);

  const handleDot = (i: number) => {
    if (i === idxRef.current) return;
    fadeTo(i);
    startTimer();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    const next = delta < 0
      ? (idxRef.current + 1) % total
      : (idxRef.current - 1 + total) % total;
    fadeTo(next);
    startTimer();
  };

  const current = list[idx];

  return (
    <div
      className="w-full overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{
        background: "rgba(3,3,5,0.56)",
        border: "1px solid rgba(212,161,42,0.1)",
        borderLeft: "2px solid rgba(212,161,42,0.42)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        boxShadow: "0 8px 50px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.03)",
        touchAction: "pan-y",
      }}
    >
      {/* Aspas decorativas de fundo */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -12,
          left: 12,
          fontSize: "7rem",
          lineHeight: 1,
          color: "rgba(212,161,42,0.055)",
          fontFamily: "Georgia, 'Times New Roman', serif",
          pointerEvents: "none",
          userSelect: "none",
          fontWeight: 700,
        }}
      >
        &ldquo;
      </div>

      {/* Conteúdo animado */}
      <div
        style={{
          padding: "1.25rem 1.5rem 0.875rem",
          transition: "opacity 0.28s ease, transform 0.28s ease",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(6px)",
        }}
      >
        {/* Citação */}
        <p
          style={{
            fontFamily: "var(--font-barlow), sans-serif",
            fontSize: "0.775rem",
            lineHeight: 1.65,
            color: "#e2e0da",
            marginBottom: "0.875rem",
            fontStyle: "italic",
            fontWeight: 500,
            minHeight: "3.8rem",
          }}
        >
          &ldquo;{current.quote}&rdquo;
        </p>

        {/* Rótulo do princípio */}
        <div className="flex flex-col gap-0.5">
          <span
            style={{
              fontFamily: "var(--font-barlow-condensed), sans-serif",
              fontSize: "0.68rem",
              fontWeight: 700,
              color: "#D4A12A",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {current.label}
          </span>
        </div>
      </div>

      {/* Rodapé: indicadores + contador */}
      <div
        className="flex items-center justify-between px-5 pb-3.5"
        style={{ borderTop: "1px solid rgba(255,255,255,0.03)" }}
      >
        <div className="flex items-center gap-1.5 pt-3">
          {list.map((_, i) => (
            <button
              key={i}
              onClick={() => handleDot(i)}
              aria-label={`Princípio ${i + 1}`}
              style={{
                width: i === idx ? 18 : 5,
                height: 5,
                borderRadius: i === idx ? 3 : "50%",
                background: i === idx ? "#D4A12A" : "rgba(255,255,255,0.08)",
                border: "none",
                padding: 0,
                cursor: i === idx ? "default" : "pointer",
                transition: "all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
              }}
            />
          ))}
        </div>

        <span
          className="pt-3"
          style={{
            fontSize: "0.58rem",
            color: "#6a6a72",
            letterSpacing: "0.12em",
            fontFamily: "var(--font-barlow-condensed), sans-serif",
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          {idx + 1}/{total}
        </span>
      </div>
    </div>
  );
}

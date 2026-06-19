"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { useLocale } from "next-intl";

const TESTIMONIALS = {
  pt: [
    { quote: "Perdi 12kg em 4 meses e finalmente consegui manter uma rotina.", name: "João M.", category: "Plano Personalizado" },
    { quote: "A disciplina que ganhei foi mais importante do que os resultados físicos.", name: "Ricardo S.", category: "Calistenia" },
    { quote: "Nunca tinha conseguido seguir um plano durante tanto tempo.", name: "Tiago F.", category: "Transformação Física" },
    { quote: "O acompanhamento constante ajudou-me a não desistir.", name: "André P.", category: "Treino em Casa" },
    { quote: "Passei de inconsistente para treinar todas as semanas.", name: "Pedro C.", category: "Evolução Contínua" },
  ],
  en: [
    { quote: "I lost 12kg in 4 months and finally managed to keep a routine.", name: "James M.", category: "Personalised Plan" },
    { quote: "The discipline I gained mattered more than the physical results.", name: "Richard S.", category: "Calisthenics" },
    { quote: "I had never managed to follow a plan for this long before.", name: "Thomas F.", category: "Physical Transformation" },
    { quote: "The constant support helped me not to give up.", name: "Andrew P.", category: "Home Training" },
    { quote: "I went from inconsistent to training every single week.", name: "Peter C.", category: "Continuous Evolution" },
  ],
  es: [
    { quote: "Perdí 12kg en 4 meses y por fin conseguí mantener una rutina.", name: "Juan M.", category: "Plan Personalizado" },
    { quote: "La disciplina que gané fue más importante que los resultados físicos.", name: "Ricardo S.", category: "Calistenia" },
    { quote: "Nunca había podido seguir un plan durante tanto tiempo.", name: "Diego F.", category: "Transformación Física" },
    { quote: "El seguimiento constante me ayudó a no abandonar.", name: "Andrés P.", category: "Entrenamiento en Casa" },
    { quote: "Pasé de ser inconsistente a entrenar todas las semanas.", name: "Pedro C.", category: "Evolución Continua" },
  ],
};

export function TestimonialsCarousel() {
  const locale = useLocale() as "pt" | "en" | "es";
  const list = TESTIMONIALS[locale] ?? TESTIMONIALS.pt;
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
        "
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
        {/* Estrelas */}
        <div
          className="flex gap-px mb-3"
          style={{ color: "#D4A12A", fontSize: 10, letterSpacing: "0.18em" }}
        >
          {"★★★★★".split("").map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>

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
          "{current.quote}"
        </p>

        {/* Nome e categoria */}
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
            {current.name}
          </span>
          <span
            style={{
              fontSize: "0.62rem",
              color: "#8e8e96",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {current.category}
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
              aria-label={`Testemunho ${i + 1}`}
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

"use client";

const SPARKS = [
  /* Zona inferior — forge floor (brasas que sobem) */
  { x: "38%", y: "88%", size: 2,   delay: 0,    dur: 4.5,  drift: 6,   rise: 140, opacity: 0.75, opacityMid: 0.35, color: "212,161,42" },
  { x: "44%", y: "92%", size: 1.5, delay: 0.7,  dur: 5.2,  drift: -8,  rise: 120, opacity: 0.6,  opacityMid: 0.25, color: "214,40,40"  },
  { x: "51%", y: "86%", size: 2.5, delay: 1.4,  dur: 4.0,  drift: 10,  rise: 155, opacity: 0.7,  opacityMid: 0.3,  color: "212,161,42" },
  { x: "58%", y: "91%", size: 1,   delay: 0.3,  dur: 5.8,  drift: -5,  rise: 130, opacity: 0.65, opacityMid: 0.28, color: "255,140,60" },
  { x: "63%", y: "85%", size: 2,   delay: 2.1,  dur: 3.9,  drift: 12,  rise: 160, opacity: 0.8,  opacityMid: 0.38, color: "212,161,42" },
  { x: "70%", y: "89%", size: 1.5, delay: 1.0,  dur: 4.8,  drift: -7,  rise: 145, opacity: 0.6,  opacityMid: 0.22, color: "214,40,40"  },
  { x: "76%", y: "93%", size: 1,   delay: 3.0,  dur: 6.0,  drift: 8,   rise: 115, opacity: 0.55, opacityMid: 0.2,  color: "212,161,42" },
  { x: "33%", y: "90%", size: 3,   delay: 1.8,  dur: 7.0,  drift: -4,  rise: 100, opacity: 0.4,  opacityMid: 0.15, color: "255,140,60" },

  /* Zona média — partículas em suspensão */
  { x: "42%", y: "72%", size: 1,   delay: 0.5,  dur: 5.5,  drift: 9,   rise: 170, opacity: 0.45, opacityMid: 0.18, color: "212,161,42" },
  { x: "56%", y: "68%", size: 1.5, delay: 2.6,  dur: 4.2,  drift: -6,  rise: 150, opacity: 0.5,  opacityMid: 0.2,  color: "244,242,236"},
  { x: "66%", y: "74%", size: 1,   delay: 1.3,  dur: 4.9,  drift: 11,  rise: 165, opacity: 0.55, opacityMid: 0.22, color: "212,161,42" },
  { x: "73%", y: "70%", size: 2,   delay: 3.4,  dur: 5.1,  drift: -9,  rise: 180, opacity: 0.45, opacityMid: 0.18, color: "214,40,40"  },
  { x: "47%", y: "78%", size: 1,   delay: 4.0,  dur: 3.7,  drift: 7,   rise: 155, opacity: 0.6,  opacityMid: 0.25, color: "255,140,60" },

  /* Faíscas longas (forma vertical — aspeto de centelha) */
  { x: "40%", y: "95%", size: 1.2, delay: 2.4,  dur: 5.0,  drift: 5,   rise: 110, opacity: 0.7,  opacityMid: 0.3,  color: "212,161,42", tall: true },
  { x: "60%", y: "94%", size: 1,   delay: 0.9,  dur: 4.4,  drift: -6,  rise: 125, opacity: 0.65, opacityMid: 0.28, color: "255,140,60", tall: true },
  { x: "55%", y: "82%", size: 1.2, delay: 3.7,  dur: 5.6,  drift: 8,   rise: 145, opacity: 0.5,  opacityMid: 0.2,  color: "212,161,42", tall: true },
];

export function HeroParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {SPARKS.map((s, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: s.x,
            top: s.y,
            width: s.size,
            height: (s as { tall?: boolean }).tall ? s.size * 6 : s.size,
            borderRadius: (s as { tall?: boolean }).tall ? "2px" : "50%",
            background: `rgba(${s.color},${s.opacity})`,
            animationName: "forge-spark",
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
            animationTimingFunction: "ease-out",
            animationIterationCount: "infinite",
            ["--spark-rise" as string]: `-${s.rise}px`,
            ["--spark-drift" as string]: `${s.drift}px`,
            ["--spark-opacity" as string]: s.opacity,
            ["--spark-opacity-mid" as string]: s.opacityMid,
          }}
        />
      ))}
    </div>
  );
}

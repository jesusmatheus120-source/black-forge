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
  { x: "82%", y: "88%", size: 1.5, delay: 2.5,  dur: 5.3,  drift: 6,   rise: 135, opacity: 0.5,  opacityMid: 0.2,  color: "212,161,42" },
  { x: "87%", y: "92%", size: 1,   delay: 0.4,  dur: 4.7,  drift: -9,  rise: 120, opacity: 0.45, opacityMid: 0.18, color: "255,140,60" },

  /* Zona média — partículas em suspensão */
  { x: "42%", y: "72%", size: 1,   delay: 0.5,  dur: 5.5,  drift: 9,   rise: 170, opacity: 0.45, opacityMid: 0.18, color: "212,161,42" },
  { x: "56%", y: "68%", size: 1.5, delay: 2.6,  dur: 4.2,  drift: -6,  rise: 150, opacity: 0.5,  opacityMid: 0.2,  color: "244,242,236"},
  { x: "66%", y: "74%", size: 1,   delay: 1.3,  dur: 4.9,  drift: 11,  rise: 165, opacity: 0.55, opacityMid: 0.22, color: "212,161,42" },
  { x: "73%", y: "70%", size: 2,   delay: 3.4,  dur: 5.1,  drift: -9,  rise: 180, opacity: 0.45, opacityMid: 0.18, color: "214,40,40"  },
  { x: "47%", y: "78%", size: 1,   delay: 4.0,  dur: 3.7,  drift: 7,   rise: 155, opacity: 0.6,  opacityMid: 0.25, color: "255,140,60" },
  { x: "80%", y: "65%", size: 1,   delay: 1.9,  dur: 5.8,  drift: -5,  rise: 160, opacity: 0.4,  opacityMid: 0.15, color: "212,161,42" },

  /* Faíscas longas (forma vertical — aspeto de centelha) */
  { x: "40%", y: "95%", size: 1.2, delay: 2.4,  dur: 5.0,  drift: 5,   rise: 110, opacity: 0.7,  opacityMid: 0.3,  color: "212,161,42", tall: true },
  { x: "60%", y: "94%", size: 1,   delay: 0.9,  dur: 4.4,  drift: -6,  rise: 125, opacity: 0.65, opacityMid: 0.28, color: "255,140,60", tall: true },
  { x: "55%", y: "82%", size: 1.2, delay: 3.7,  dur: 5.6,  drift: 8,   rise: 145, opacity: 0.5,  opacityMid: 0.2,  color: "212,161,42", tall: true },
  { x: "78%", y: "90%", size: 1,   delay: 1.6,  dur: 4.8,  drift: 7,   rise: 130, opacity: 0.55, opacityMid: 0.22, color: "255,140,60", tall: true },
];

const DUST = [
  { x: "20%", y: "60%", size: 3,  delay: 0,    dur: 12,  drift: 80,  rise: 20, opacity: 0.18, opacityMid: 0.06 },
  { x: "35%", y: "45%", size: 4,  delay: 2.5,  dur: 14,  drift: 100, rise: 35, opacity: 0.14, opacityMid: 0.04 },
  { x: "55%", y: "55%", size: 2.5,delay: 5.0,  dur: 11,  drift: 70,  rise: 15, opacity: 0.16, opacityMid: 0.05 },
  { x: "65%", y: "40%", size: 3.5,delay: 1.0,  dur: 16,  drift: 90,  rise: 25, opacity: 0.12, opacityMid: 0.04 },
  { x: "15%", y: "75%", size: 5,  delay: 7.0,  dur: 18,  drift: 110, rise: 30, opacity: 0.1,  opacityMid: 0.03 },
  { x: "80%", y: "50%", size: 3,  delay: 3.5,  dur: 13,  drift: 60,  rise: 20, opacity: 0.15, opacityMid: 0.05 },
];

const EMBERS = [
  { x: "52%", y: "72%", size: 80,  delay: 0,   dur: 4.0, opacity: 0.055, opacityPeak: 0.1,  color: "212,161,42" },
  { x: "68%", y: "60%", size: 120, delay: 1.5, dur: 5.5, opacity: 0.04,  opacityPeak: 0.08, color: "214,40,40"  },
  { x: "45%", y: "80%", size: 100, delay: 3.0, dur: 4.8, opacity: 0.05,  opacityPeak: 0.09, color: "212,161,42" },
  { x: "75%", y: "75%", size: 90,  delay: 0.8, dur: 6.0, opacity: 0.035, opacityPeak: 0.07, color: "255,140,60" },
];

export function HeroParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">

      {/* Embers — glows lentos e pulsantes */}
      {EMBERS.map((e, i) => (
        <span
          key={`ember-${i}`}
          style={{
            position: "absolute",
            left: e.x,
            top: e.y,
            width: e.size,
            height: e.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${e.color},${e.opacityPeak}) 0%, rgba(${e.color},0) 70%)`,
            animationName: "forge-ember-pulse",
            animationDuration: `${e.dur}s`,
            animationDelay: `${e.delay}s`,
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
            ["--ember-opacity" as string]: e.opacity,
            ["--ember-opacity-peak" as string]: e.opacityPeak,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      {/* Dust — poeira em suspensão (movimento lento horizontal) */}
      {DUST.map((d, i) => (
        <span
          key={`dust-${i}`}
          style={{
            position: "absolute",
            left: d.x,
            top: d.y,
            width: d.size,
            height: d.size,
            borderRadius: "50%",
            background: `rgba(244,242,236,${d.opacity})`,
            filter: "blur(1px)",
            animationName: "forge-dust",
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            ["--dust-drift" as string]: `${d.drift}px`,
            ["--dust-rise" as string]: `-${d.rise}px`,
            ["--dust-opacity" as string]: d.opacity,
            ["--dust-opacity-mid" as string]: d.opacityMid,
          }}
        />
      ))}

      {/* Sparks — faíscas que sobem */}
      {SPARKS.map((s, i) => (
        <span
          key={`spark-${i}`}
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

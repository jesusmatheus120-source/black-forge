"use client";

const SPARKS = [
  { x: "8%",  y: "75%", size: 2,   delay: 0,    dur: 4.2,  drift: 8,   rise: 140, opacity: 0.65, opacityMid: 0.3  },
  { x: "14%", y: "82%", size: 1.5, delay: 0.8,  dur: 5.1,  drift: -6,  rise: 120, opacity: 0.5,  opacityMid: 0.2  },
  { x: "22%", y: "70%", size: 1,   delay: 1.6,  dur: 3.8,  drift: 14,  rise: 160, opacity: 0.7,  opacityMid: 0.35 },
  { x: "31%", y: "88%", size: 2.5, delay: 0.4,  dur: 6.0,  drift: -10, rise: 130, opacity: 0.45, opacityMid: 0.18 },
  { x: "38%", y: "78%", size: 1,   delay: 2.2,  dur: 4.5,  drift: 7,   rise: 150, opacity: 0.6,  opacityMid: 0.28 },
  { x: "45%", y: "85%", size: 2,   delay: 1.1,  dur: 5.4,  drift: -5,  rise: 110, opacity: 0.55, opacityMid: 0.22 },
  { x: "53%", y: "72%", size: 1.5, delay: 3.0,  dur: 4.0,  drift: 12,  rise: 170, opacity: 0.7,  opacityMid: 0.32 },
  { x: "60%", y: "80%", size: 1,   delay: 0.6,  dur: 5.8,  drift: -8,  rise: 145, opacity: 0.5,  opacityMid: 0.2  },
  { x: "67%", y: "76%", size: 2,   delay: 1.9,  dur: 3.6,  drift: 6,   rise: 155, opacity: 0.65, opacityMid: 0.3  },
  { x: "74%", y: "84%", size: 1.5, delay: 0.3,  dur: 4.8,  drift: -12, rise: 125, opacity: 0.55, opacityMid: 0.25 },
  { x: "81%", y: "79%", size: 1,   delay: 2.7,  dur: 5.2,  drift: 9,   rise: 165, opacity: 0.6,  opacityMid: 0.28 },
  { x: "88%", y: "86%", size: 2,   delay: 1.4,  dur: 4.3,  drift: -7,  rise: 135, opacity: 0.5,  opacityMid: 0.2  },
  { x: "18%", y: "65%", size: 1,   delay: 3.5,  dur: 6.2,  drift: 11,  rise: 180, opacity: 0.4,  opacityMid: 0.15 },
  { x: "48%", y: "90%", size: 3,   delay: 2.5,  dur: 7.0,  drift: -4,  rise: 100, opacity: 0.35, opacityMid: 0.14 },
  { x: "72%", y: "68%", size: 1,   delay: 4.0,  dur: 4.6,  drift: 15,  rise: 150, opacity: 0.55, opacityMid: 0.22 },
  { x: "27%", y: "93%", size: 1.5, delay: 1.2,  dur: 5.5,  drift: -9,  rise: 115, opacity: 0.45, opacityMid: 0.18 },
  { x: "57%", y: "74%", size: 1,   delay: 3.8,  dur: 3.9,  drift: 8,   rise: 158, opacity: 0.62, opacityMid: 0.26 },
  { x: "91%", y: "71%", size: 2,   delay: 0.9,  dur: 5.0,  drift: -6,  rise: 140, opacity: 0.5,  opacityMid: 0.2  },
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
            height: s.size * (i % 3 === 0 ? 4 : 1),
            borderRadius: i % 3 === 0 ? "1px" : "50%",
            background: i % 5 === 0
              ? `rgba(212,161,42,${s.opacity})`
              : i % 5 === 1
              ? `rgba(214,40,40,${s.opacity * 0.8})`
              : i % 5 === 2
              ? `rgba(244,242,236,${s.opacity * 0.6})`
              : i % 5 === 3
              ? `rgba(212,161,42,${s.opacity * 0.9})`
              : `rgba(255,140,60,${s.opacity * 0.7})`,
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

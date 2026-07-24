'use client'

const EMBERS = [
  { x: '20%', y: '30%', size: 60, delay: 0, dur: 4.5, opacity: 0.05, opacityPeak: 0.1 },
  { x: '82%', y: '55%', size: 80, delay: 1.6, dur: 5.2, opacity: 0.04, opacityPeak: 0.08 },
  { x: '60%', y: '78%', size: 70, delay: 2.8, dur: 4.8, opacity: 0.045, opacityPeak: 0.09 },
]

const SPARKS = [
  { x: '30%', y: '92%', size: 1.5, delay: 0, dur: 4.2, drift: 6, rise: 90, opacity: 0.6, opacityMid: 0.25 },
  { x: '68%', y: '95%', size: 1, delay: 1.2, dur: 5.0, drift: -7, rise: 75, opacity: 0.5, opacityMid: 0.2 },
  { x: '50%', y: '90%', size: 1.2, delay: 2.1, dur: 4.6, drift: 5, rise: 85, opacity: 0.55, opacityMid: 0.22 },
]

export function AnalysisEmbers() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {EMBERS.map((e, i) => (
        <span
          key={`ember-${i}`}
          style={{
            position: 'absolute',
            left: e.x,
            top: e.y,
            width: e.size,
            height: e.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(212,161,42,${e.opacityPeak}) 0%, rgba(212,161,42,0) 70%)`,
            animationName: 'forge-ember-pulse',
            animationDuration: `${e.dur}s`,
            animationDelay: `${e.delay}s`,
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            ['--ember-opacity' as string]: e.opacity,
            ['--ember-opacity-peak' as string]: e.opacityPeak,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
      {SPARKS.map((s, i) => (
        <span
          key={`spark-${i}`}
          style={{
            position: 'absolute',
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: `rgba(212,161,42,${s.opacity})`,
            animationName: 'forge-spark',
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
            animationTimingFunction: 'ease-out',
            animationIterationCount: 'infinite',
            ['--spark-rise' as string]: `-${s.rise}px`,
            ['--spark-drift' as string]: `${s.drift}px`,
            ['--spark-opacity' as string]: s.opacity,
            ['--spark-opacity-mid' as string]: s.opacityMid,
          }}
        />
      ))}
    </div>
  )
}

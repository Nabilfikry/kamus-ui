import type { Controls } from '@/lib/controls'
const layer = 'absolute inset-0 [animation:glitch_var(--t)_steps(1)_infinite] motion-reduce:hidden'

export default function GlitchText({ offset = 5, duration = 2.4 }) {
  const style = { '--t': `${duration}s`, '--x': `${offset}px` } as React.CSSProperties
  return (
    <h2 style={style} className="relative text-6xl font-black tracking-tight">
      <style>{`@keyframes glitch {
        0%, 62%, 100% { clip-path: inset(100% 0 0 0) }
        64% { clip-path: inset(12% 0 62% 0); translate: var(--x) 0 } 70% { clip-path: inset(55% 0 20% 0); translate: calc(var(--x) * -1) 0 }
        76% { clip-path: inset(30% 0 50% 0); translate: calc(var(--x) * 1.6) 2px } 82% { clip-path: inset(76% 0 6% 0); translate: calc(var(--x) * -1.4) 0 }
        88% { clip-path: inset(4% 0 82% 0); translate: var(--x) -2px } 94% { clip-path: inset(40% 0 30% 0); translate: calc(var(--x) * -1) 0 }
      }`}</style>
      <span aria-hidden className={`${layer} text-chart-4`}>SINYAL</span>
      <span>SINYAL</span>
      <span aria-hidden style={{ '--x': `${-offset}px`, animationDelay: '-0.12s' } as React.CSSProperties} className={`${layer} text-chart-2`}>SINYAL</span>
    </h2>
  )
}

export const controls = {
  offset: { type: 'range', label: 'Jarak geser', min: 1, max: 20, step: 1, default: 5, unit: ' px' },
  duration: { type: 'range', label: 'Jarak antar gangguan', min: 0.8, max: 6, step: 0.2, default: 2.4, unit: ' detik' },
} satisfies Controls

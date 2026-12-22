import type { Controls } from '@/lib/controls'
export default function Meteors({ count = 14, angle = 215, duration = 5 }) {
  return (
    <div aria-hidden className="relative overflow-hidden bg-[linear-gradient(#020617,#1e1b4b_70%,#4a1d5f)]">
      <style>{'@keyframes meteor { 0% { transform: rotate(var(--a)) translateX(0); opacity: 0 } 8% { opacity: 1 } 60% { opacity: 1 } 100% { transform: rotate(var(--a)) translateX(-900px); opacity: 0 } }'}</style>
      {Array.from({ length: 60 }, (_, i) => <span key={`b${i}`} style={{ left: `${(i * 61.8) % 100}%`, top: `${(i * 27.1) % 85}%`, opacity: 0.2 + (i % 5) * 0.13 }} className="absolute size-0.5 rounded-full bg-white" />)}
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ '--a': `${angle}deg`, left: `${10 + ((i * 47.3) % 110)}%`, top: `${((i * 23.7) % 60) - 25}%`, animation: `meteor ${duration * (0.6 + ((i * 0.37) % 0.8))}s linear ${-i * 1.37}s infinite`, color: ['#fef3c7', '#a5f3fc', '#fbcfe8'][i % 3] } as React.CSSProperties} className="absolute size-1 rounded-full bg-current shadow-[0_0_8px_currentColor] motion-reduce:hidden"><span className="absolute top-1/2 left-0 h-px w-24 -translate-y-1/2 bg-linear-to-r from-current to-transparent" /></span>
      ))}
    </div>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah', min: 1, max: 40, step: 1, default: 14 },
  angle: { type: 'range', label: 'Arah', min: 190, max: 260, step: 5, default: 215, unit: ' derajat' },
  duration: { type: 'range', label: 'Durasi', min: 1, max: 14, step: 0.5, default: 5, unit: ' detik' },
} satisfies Controls

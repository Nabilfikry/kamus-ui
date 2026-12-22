import type { Controls } from '@/lib/controls'
const colors = ['#fb923c', '#f472b6', '#fde047', '#38bdf8', '#a78bfa']

export default function Bokeh({ count = 22, blur = 5, duration = 14 }) {
  return (
    <div aria-hidden className="relative overflow-hidden bg-[linear-gradient(160deg,#1c1033,#3b0f2e)]">
      <style>{'@keyframes melayang { 50% { translate: var(--x) var(--y); opacity: .3 } }'}</style>
      {Array.from({ length: count }, (_, i) => { const size = 24 + ((i * 53) % 90); return <span key={i} style={{ '--x': `${((i * 31) % 90) - 45}px`, '--y': `${((i * 47) % 90) - 60}px`, width: size, height: size, left: `${(i * 61.8) % 100}%`, top: `${20 + ((i * 38.2) % 72)}%`, filter: `blur(${(blur * size) / 60}px)`, background: `radial-gradient(circle, ${colors[i % 5]}cc 60%, ${colors[i % 5]})`, animation: `melayang ${duration * (0.6 + (size / 114) * 0.7)}s ease-in-out ${-i}s infinite` } as React.CSSProperties} className="absolute -translate-1/2 rounded-full opacity-75 mix-blend-screen motion-reduce:[animation:none]!" /> })}
    </div>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah', min: 4, max: 50, step: 2, default: 22 },
  blur: { type: 'range', label: 'Kabur', min: 0, max: 30, step: 1, default: 5, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 3, max: 40, step: 1, default: 14, unit: ' detik' },
} satisfies Controls

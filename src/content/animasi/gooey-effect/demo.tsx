import type { Controls } from '@/lib/controls'
export default function GooeyEffect({ blur = 12, duration = 5, color = '#f59e0b' }) {
  return (
    <div className="h-64 w-80 max-w-full">
      <svg className="absolute size-0" aria-hidden><filter id="kental"><feGaussianBlur in="SourceGraphic" stdDeviation={blur} /><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -11" /></filter></svg>
      <style>{'@keyframes lebur { 0%, 100% { translate: calc(var(--x) * -1) calc(var(--y) * -1) } 50% { translate: var(--x) var(--y) } }'}</style>
      <div aria-hidden className="relative size-full [filter:url(#kental)]">
        {[[90, 90, 20, 100], [70, -20, 90, 80], [-80, 60, 60, 64], [-10, -90, 40, 74], [100, 30, 75, 50]].map(([x, y, delay, size], i) => <span key={i} style={{ '--x': `${x * 0.9}px`, '--y': `${y * 0.75}px`, width: size, height: size, margin: -size / 2, background: color, animation: `lebur ${duration + i * 0.7}s ease-in-out ${-delay / 10}s infinite` } as React.CSSProperties} className="absolute top-1/2 left-1/2 rounded-full" />)}
      </div>
    </div>
  )
}

export const controls = {
  blur: { type: 'range', label: 'Kekentalan', min: 2, max: 24, step: 1, default: 12, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 1, max: 14, step: 1, default: 5, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#f59e0b' },
} satisfies Controls

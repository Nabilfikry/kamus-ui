import type { Controls } from '@/lib/controls'

export default function TypeScale({ base = 15, ratio = 1.25 }) {
  return (
    <div className="w-full max-w-xs overflow-hidden">
      {[4, 3, 2, 1, 0].map((step) => {
        const size = base * ratio ** step
        return (
          <div key={step} className="flex items-baseline gap-4 border-b py-1.5">
            <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground">{size.toFixed(1)}</span>
            <span className="leading-tight font-medium whitespace-nowrap" style={{ fontSize: size }}>
              Kopi pagi
            </span>
          </div>
        )
      })}
    </div>
  )
}

export const controls = {
  base: { type: 'range', label: 'Ukuran dasar', min: 12, max: 20, step: 1, default: 15, unit: ' px' },
  ratio: { type: 'range', label: 'Rasio', min: 1.067, max: 1.5, step: 0.001, default: 1.25 },
} satisfies Controls

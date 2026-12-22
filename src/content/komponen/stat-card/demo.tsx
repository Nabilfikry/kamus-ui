import type { Controls } from '@/lib/controls'
import { ArrowDown, ArrowUp } from 'lucide-react'

const stats = [
  { name: 'Pendapatan', value: 'Rp48,2 jt', change: 12, good: true, points: [4, 6, 5, 8, 7, 10, 12], color: 'text-chart-2' },
  { name: 'Waktu muat', value: '2,4 detik', change: 8, good: false, points: [5, 4, 6, 6, 8, 7, 9], color: 'text-chart-4' },
]

export default function StatCards({ sparkline = true }) {
  return (
    <div className="grid w-full max-w-md gap-3 min-[24rem]:grid-cols-2">
      {stats.map(({ name, value, change, good, points, color }) => (
        <article key={name} className="overflow-hidden rounded-2xl border bg-card p-4">
          <h3 className="text-sm text-muted-foreground">{name}</h3>
          <p className="mt-1 text-2xl font-semibold tracking-tight">{value}</p>
          <p className="mt-1 flex items-center gap-1 text-xs">
            <span className={good ? 'text-chart-2' : 'text-chart-4'}>{good ? <ArrowUp className="size-3.5" /> : <ArrowDown className="size-3.5 rotate-180" />}</span>
            Naik {change}% dari bulan lalu
          </p>
          {sparkline && (
            <svg viewBox="0 0 60 16" preserveAspectRatio="none" aria-hidden className={`mt-4 h-10 w-full ${color}`}>
              <polyline points={points.map((p, i) => `${i * 10},${15 - p}`).join(' ')} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>
          )}
        </article>
      ))}
    </div>
  )
}

export const controls = {
  sparkline: { type: 'toggle', label: 'Garis tren', default: true },
} satisfies Controls

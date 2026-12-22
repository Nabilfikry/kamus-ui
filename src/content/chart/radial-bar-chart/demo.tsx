import type { Controls } from '@/lib/controls'
import { motion } from 'motion/react'

const rings = [['Langkah', 82, 4], ['Air minum', 64, 2], ['Tidur', 91, 5]] as const

export default function RadialBars({ thickness = 14, gap = 6, duration = 1.2 }) {
  return (
    <figure className="flex flex-wrap items-center justify-center gap-7 text-sm">
      <svg viewBox="0 0 200 200" role="img" aria-label={rings.map(([n, v]) => `${n} ${v}%`).join(', ')} className="size-52 -rotate-90">
        {rings.map(([name, value, color], i) => {
          const r = 92 - i * (thickness + gap)
          return (
            <g key={name} fill="none" strokeWidth={thickness} strokeLinecap="round" stroke={`var(--chart-${color})`}>
              <circle cx="100" cy="100" r={r} opacity="0.2" />
              <motion.circle key={duration} cx="100" cy="100" r={r} initial={{ pathLength: 0 }} animate={{ pathLength: value / 100 }} transition={{ duration, delay: i * 0.12, ease: 'easeOut' }} />
            </g>
          )
        })}
      </svg>
      <dl className="space-y-3">{rings.map(([name, value, color]) => <div key={name} style={{ borderColor: `var(--chart-${color})` }} className="border-l-4 pl-3"><dt className="text-muted-foreground">{name}</dt><dd className="text-xl font-semibold">{value}%</dd></div>)}</dl>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Ketebalan', min: 4, max: 24, step: 1, default: 14, unit: ' px' },
  gap: { type: 'range', label: 'Jarak cincin', min: 0, max: 14, step: 1, default: 6, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0, max: 3, step: 0.1, default: 1.2, unit: ' detik' },
} satisfies Controls

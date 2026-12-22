import type { Controls } from '@/lib/controls'
import { motion } from 'motion/react'

const parts = [['Jalan kaki', 38, 2], ['Motor', 34, 3], ['Bus', 19, 5], ['Mobil', 9, 4]] as const
const cells = parts.flatMap(([, n, color]) => Array<number>(n).fill(color))

export default function Waffle({ gap = 3, radius = 3, stagger = 6 }) {
  return (
    <figure className="flex flex-wrap items-center justify-center gap-7 text-sm">
      <div key={stagger} role="img" aria-label={parts.map(([n, v]) => `${n} ${v}%`).join(', ')} style={{ gap }} className="grid size-52 grid-cols-10">
        {cells.map((color, i) => <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: (i * stagger) / 1000, duration: 0.25 }} style={{ background: `var(--chart-${color})`, borderRadius: radius }} />)}
      </div>
      <ul className="space-y-2.5">{parts.map(([name, n, color]) => <li key={name} className="flex items-center gap-2.5"><span style={{ background: `var(--chart-${color})` }} className="size-3 rounded-sm" />{name}<b className="ml-auto pl-5 font-medium tabular-nums">{n}%</b></li>)}</ul>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak', min: 0, max: 8, step: 1, default: 3, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 10, step: 1, default: 3, unit: ' px' },
  stagger: { type: 'range', label: 'Jeda muncul', min: 0, max: 30, step: 1, default: 6, unit: ' ms' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const curves: Record<string, [number, number, number, number]> = { linear: [0, 0, 1, 1], 'ease-in': [0.55, 0, 1, 0.45], 'ease-out': [0, 0.55, 0.45, 1], 'ease-in-out': [0.65, 0, 0.35, 1], 'back-out': [0.34, 1.56, 0.64, 1] }
const colors = ['var(--muted-foreground)', 'var(--chart-3)', 'var(--chart-2)', 'var(--chart-4)', 'var(--chart-5)']

export default function Easing({ duration = 1 }) {
  const [right, setRight] = useState(false)
  return (
    <button onClick={() => setRight(!right)} className="grid w-full max-w-md gap-3.5 text-left text-sm">
      {Object.entries(curves).map(([name, ease], i) => {
        const [a, b, c, d] = ease
        return (
          <span key={name} className="grid grid-cols-[5.5rem_2.5rem_1fr] items-center gap-3">
            <span className="font-mono text-xs">{name}</span>
            <svg viewBox="-2 -14 44 60" aria-hidden className="h-10 overflow-visible"><path d={`M0 40C${a * 40} ${40 - b * 40} ${c * 40} ${40 - d * 40} 40 0`} fill="none" stroke={colors[i]} strokeWidth="2.5" /></svg>
            <span className="relative h-8 rounded-full bg-muted"><motion.span animate={{ left: right ? 'calc(100% - 2rem)' : '0%' }} transition={{ duration, ease }} style={{ background: colors[i] }} className="absolute size-8 rounded-full" /></span>
          </span>
        )
      })}
      <span className="text-center text-link">Jalankan</span>
    </button>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 3, step: 0.1, default: 1, unit: ' detik' },
} satisfies Controls

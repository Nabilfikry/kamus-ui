import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Heart } from 'lucide-react'
import { motion } from 'motion/react'

export default function LikeButton({ particles = 10, spread = 46, color = '#f43f5e' }) {
  const [on, setOn] = useState(false)
  return (
    <button onClick={() => setOn(!on)} aria-pressed={on} aria-label="Suka" className="flex items-center gap-4 text-2xl font-semibold tabular-nums">
      <span className="relative grid size-16 place-items-center">
        {on && <span aria-hidden className="absolute inset-0 grid place-items-center">
          <motion.span initial={{ scale: 0.2, opacity: 1 }} animate={{ scale: 1.5, opacity: 0 }} transition={{ duration: 0.45 }} style={{ borderColor: color }} className="absolute size-16 rounded-full border-4" />
          {Array.from({ length: particles }, (_, i) => { const a = (i / particles) * Math.PI * 2; return <motion.span key={i} initial={{ x: 0, y: 0, scale: 1 }} animate={{ x: Math.cos(a) * spread, y: Math.sin(a) * spread, scale: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} style={{ background: ['var(--chart-3)', 'var(--chart-5)', color][i % 3] }} className="absolute size-2.5 rounded-full" /> })}
        </span>}
        <motion.span key={String(on)} initial={{ scale: on ? 0.3 : 0.9 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 12 }}><Heart className="size-12" style={on ? { fill: color, color } : undefined} /></motion.span>
      </span>
      {on ? 249 : 248}
    </button>
  )
}

export const controls = {
  particles: { type: 'range', label: 'Jumlah titik', min: 0, max: 24, step: 1, default: 10 },
  spread: { type: 'range', label: 'Jarak sebar', min: 20, max: 90, step: 2, default: 46, unit: ' px' },
  color: { type: 'color', label: 'Warna', default: '#f43f5e' },
} satisfies Controls

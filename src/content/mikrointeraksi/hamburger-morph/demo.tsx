import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function HamburgerMorph({ thickness = 4, duration = 0.3, spin = 0 }) {
  const [open, setOpen] = useState(false)
  const bar = { stroke: 'currentColor', strokeWidth: thickness, strokeLinecap: 'round' } as const
  const move = { duration, ease: 'easeInOut' } as const
  return (
    <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Tutup menu' : 'Buka menu'} className={`grid size-28 place-items-center rounded-full transition-colors ${open ? 'bg-chart-4 text-black' : 'bg-muted'}`}>
      <motion.svg viewBox="0 0 48 48" className="size-14" animate={{ rotate: open ? spin : 0 }} transition={move} aria-hidden>
        <motion.path {...bar} initial={false} animate={{ d: open ? 'M12 12L36 36' : 'M8 14L40 14' }} transition={move} />
        <motion.path {...bar} d="M8 24H40" initial={false} animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.2 : 1 }} transition={move} />
        <motion.path {...bar} initial={false} animate={{ d: open ? 'M12 36L36 12' : 'M8 34L40 34' }} transition={move} />
      </motion.svg>
    </button>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal garis', min: 2, max: 8, step: 0.5, default: 4, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1, step: 0.05, default: 0.3, unit: ' detik' },
  spin: { type: 'range', label: 'Putaran', min: 0, max: 360, step: 90, default: 0, unit: ' derajat' },
} satisfies Controls

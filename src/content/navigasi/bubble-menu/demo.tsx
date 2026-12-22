import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'motion/react'

const items = [['Main', '#f59e0b', -5], ['Belajar', '#5eead4', 3], ['Gambar', '#f9a8d4', 4], ['Lagu', '#c4b5fd', -3]] as const

export default function BubbleMenu({ damping = 11, stagger = 0.07 }) {
  const [open, setOpen] = useState(true)
  return (
    <div onKeyDown={(e) => e.key === 'Escape' && setOpen(false)} className="flex flex-col items-center gap-5">
      <nav aria-label="Menu" inert={!open} className="grid grid-cols-2 gap-2.5">
        {items.map(([name, color, tilt], i) => <motion.button key={name} initial={false} animate={{ scale: open ? 1 : 0, rotate: open ? tilt : 0 }} transition={{ type: 'spring', stiffness: 260, damping: open ? damping : 30, delay: open ? i * stagger : 0 }} whileHover={{ rotate: 0, scale: 1.06 }} style={{ background: color }} className="h-20 w-36 rounded-full text-xl font-semibold text-black">{name}</motion.button>)}
      </nav>
      <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-13 place-items-center rounded-full bg-foreground text-background">{open ? <X /> : <Menu />}</button>
    </div>
  )
}

export const controls = {
  damping: { type: 'range', label: 'Redaman', min: 4, max: 40, step: 1, default: 11 },
  stagger: { type: 'range', label: 'Jeda', min: 0, max: 0.3, step: 0.01, default: 0.07, unit: ' detik' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Flame, Frown, Heart, Laugh, ThumbsUp } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

const reactions = [['Suka', ThumbsUp, 'var(--chart-1)'], ['Cinta', Heart, 'var(--chart-4)'], ['Lucu', Laugh, 'var(--chart-3)'], ['Keren', Flame, '#f97316'], ['Sedih', Frown, 'var(--chart-5)']] as const

export default function ReactionPicker({ zoom = 1.45, stagger = 0.04 }) {
  const [open, setOpen] = useState(true)
  const [picked, setPicked] = useState<number | null>(null)
  const [label, Icon, color] = picked === null ? (['Beri reaksi', ThumbsUp, undefined] as const) : reactions[picked]
  return (
    <div className="relative grid h-44 place-items-end justify-center">
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.9 }} className="absolute bottom-16 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full border bg-card p-2">
          {reactions.map(([name, R, c], i) => <motion.button key={name} aria-label={name} onClick={() => { setPicked(i); setOpen(false) }} initial={{ scale: 0, y: 16 }} animate={{ scale: 1, y: 0 }} whileHover={{ scale: zoom, y: -8, transition: { type: 'spring', stiffness: 500, damping: 16 } }} transition={{ type: 'spring', stiffness: 500, damping: 18, delay: i * stagger }} style={{ background: c }} className="grid size-11 origin-bottom place-items-center rounded-full text-white"><R className="size-6" /></motion.button>)}
        </motion.div>
      )}</AnimatePresence>
      <button onClick={() => setOpen(!open)} aria-expanded={open} style={{ color }} className="flex items-center gap-2.5 rounded-full bg-muted px-5 py-2.5 font-semibold"><Icon className="size-5" />{label}</button>
    </div>
  )
}

export const controls = {
  zoom: { type: 'range', label: 'Perbesaran', min: 1, max: 2.2, step: 0.05, default: 1.45, unit: ' x' },
  stagger: { type: 'range', label: 'Jeda muncul', min: 0, max: 0.2, step: 0.01, default: 0.04, unit: ' detik' },
} satisfies Controls

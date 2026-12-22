import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const words = [['guru', 'bg-chart-3 text-black'], ['petani', 'bg-chart-6 text-black'], ['penulis', 'bg-[#be185d] text-white'], ['perawat', 'bg-[#0f766e] text-white']]

export default function RotatingWords({ interval = 1800, stiffness = 260 }) {
  const [index, setIndex] = useState(0)
  useEffect(() => { const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval); return () => clearInterval(id) }, [interval])
  const spring = { type: 'spring', stiffness, damping: 26 } as const
  const [word, color] = words[index]
  return (
    <h2 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-4xl font-semibold tracking-tight">
      <span className="sr-only">Dibuat untuk {words.map(([w]) => w).join(', ')}</span>
      <span aria-hidden>Dibuat untuk</span>
      <motion.span layout aria-hidden transition={spring} className={`inline-flex overflow-hidden rounded-xl px-3 py-1 ${color}`}>
        <AnimatePresence mode="popLayout" initial={false}><motion.span layout key={word} initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '-110%' }} transition={spring} className="inline-block">{word}</motion.span></AnimatePresence>
      </motion.span>
    </h2>
  )
}

export const controls = {
  interval: { type: 'range', label: 'Jarak ganti', min: 800, max: 5000, step: 100, default: 1800, unit: ' ms' },
  stiffness: { type: 'range', label: 'Kekakuan', min: 80, max: 500, step: 10, default: 260 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

export default function Quantity({ max = 10, distance = 18 }) {
  const [[value, direction], set] = useState([2, 1])
  const button = 'grid size-11 place-items-center disabled:opacity-30'
  return (
    <div role="group" aria-label="Jumlah" className="flex items-center rounded-full border border-input">
      <button aria-label="Kurangi" disabled={value <= 1} onClick={() => set([value - 1, -1])} className={`${button} rounded-l-full hover:bg-chart-4/15`}><Minus className="size-4" /></button>
      <output aria-live="polite" className="relative h-7 w-10 overflow-hidden text-center text-lg leading-7 font-medium tabular-nums">
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.span
            key={value}
            custom={direction}
            variants={{ in: (d: number) => ({ y: d * distance, opacity: 0 }), on: { y: 0, opacity: 1 }, out: (d: number) => ({ y: -d * distance, opacity: 0 }) }}
            initial="in"
            animate="on"
            exit="out"
            transition={{ duration: 0.18 }}
            className="block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </output>
      <button aria-label="Tambah" disabled={value >= max} onClick={() => set([value + 1, 1])} className={`${button} rounded-r-full hover:bg-chart-2/15`}><Plus className="size-4" /></button>
    </div>
  )
}

export const controls = {
  max: { type: 'range', label: 'Maksimum', min: 2, max: 30, step: 1, default: 10 },
  distance: { type: 'range', label: 'Jarak gerak', min: 0, max: 40, step: 2, default: 18, unit: ' px' },
} satisfies Controls

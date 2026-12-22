import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const items = ['Espresso', 'Cappuccino', 'Kopi susu', 'Tubruk']

export default function Stagger({ gap = 0.07, distance = 20, duration = 0.4 }) {
  const [run, setRun] = useState(0)
  return (
    <div className="w-full max-w-60">
      <ul key={run} className="grid gap-2">
        {items.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, y: distance }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * gap, duration, ease: 'easeOut' }}
            className="rounded-xl border bg-card px-4 py-2 text-sm"
          >
            {item}
          </motion.li>
        ))}
      </ul>
      <button onClick={() => setRun(run + 1)} className="mt-3 h-9 w-full rounded-full bg-[#0f766e] text-sm font-medium text-white">
        Putar lagi
      </button>
    </div>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jeda antaritem', min: 0, max: 0.4, step: 0.01, default: 0.07, unit: ' s' },
  distance: { type: 'range', label: 'Jarak gerak', min: 0, max: 80, step: 4, default: 20, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.2, step: 0.05, default: 0.4, unit: ' s' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function Switch({ width = 52, stiffness = 500 }) {
  const [on, setOn] = useState(true)
  return (
    <label className="flex items-center gap-4 text-sm font-medium">
      Mode hemat data
      <button
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        style={{ width, justifyContent: on ? 'flex-end' : 'flex-start' }}
        className={`flex h-7 rounded-full p-1 transition-colors ${on ? 'bg-chart-2' : 'bg-input'}`}
      >
        <motion.span layout transition={{ type: 'spring', stiffness, damping: 32 }} className="size-5 rounded-full bg-white shadow" />
      </button>
    </label>
  )
}

export const controls = {
  width: { type: 'range', label: 'Lebar', min: 44, max: 80, step: 2, default: 52, unit: ' px' },
  stiffness: { type: 'range', label: 'Kekakuan', min: 100, max: 1000, step: 50, default: 500 },
} satisfies Controls

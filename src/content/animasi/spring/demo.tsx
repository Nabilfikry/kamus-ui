import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function Spring({ stiffness = 300, damping = 14, mass = 1 }) {
  const [right, setRight] = useState(false)
  return (
    <button onClick={() => setRight(!right)} className="w-full max-w-72 rounded-3xl border bg-card p-6 text-sm text-muted-foreground">
      <span className={`flex ${right ? 'justify-end' : 'justify-start'}`}>
        <motion.span
          layout
          transition={{ type: 'spring', stiffness, damping, mass }}
          className="block size-16 rounded-2xl bg-[#be185d]"
        />
      </span>
      <span className="mt-6 block">Klik untuk memindahkan</span>
    </button>
  )
}

export const controls = {
  stiffness: { type: 'range', label: 'Kekakuan', min: 20, max: 1000, step: 10, default: 300 },
  damping: { type: 'range', label: 'Redaman', min: 2, max: 60, step: 1, default: 14 },
  mass: { type: 'range', label: 'Berat', min: 0.2, max: 5, step: 0.1, default: 1 },
} satisfies Controls

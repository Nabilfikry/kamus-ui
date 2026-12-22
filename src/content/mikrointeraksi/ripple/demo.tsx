import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function Ripple({ duration = 0.7, size = 320, opacity = 0.35 }) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
  return (
    <button
      onPointerDown={(e) => {
        const box = e.currentTarget.getBoundingClientRect()
        setRipples((list) => [...list, { id: e.timeStamp, x: e.clientX - box.left, y: e.clientY - box.top }])
      }}
      className="relative h-24 w-full max-w-64 overflow-hidden rounded-2xl bg-[#be185d] font-medium text-white"
    >
      Tekan di mana saja
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ scale: 0, opacity }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration, ease: 'easeOut' }}
          onAnimationComplete={() => setRipples((list) => list.filter((x) => x.id !== r.id))}
          style={{ left: r.x - size / 2, top: r.y - size / 2, width: size, height: size }}
          className="pointer-events-none absolute rounded-full bg-white"
        />
      ))}
    </button>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 2, step: 0.1, default: 0.7, unit: ' s' },
  size: { type: 'range', label: 'Diameter', min: 80, max: 600, step: 20, default: 320, unit: ' px' },
  opacity: { type: 'range', label: 'Opasitas awal', min: 0.1, max: 0.9, step: 0.05, default: 0.35 },
} satisfies Controls

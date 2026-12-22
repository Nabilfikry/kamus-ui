import type { Controls } from '@/lib/controls'
import { motion, useSpring } from 'motion/react'

export default function MagneticButton({ strength = 0.35, stiffness = 200, damping = 15 }) {
  const x = useSpring(0, { stiffness, damping })
  const y = useSpring(0, { stiffness, damping })
  return (
    <div
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return
        const box = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - box.left - box.width / 2) * strength)
        y.set((e.clientY - box.top - box.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      className="grid h-52 w-full max-w-72 place-items-center rounded-3xl border border-dashed"
    >
      <motion.button style={{ x, y }} className="h-12 rounded-full bg-[#c2410c] px-6 font-medium text-white">
        Mulai proyek
      </motion.button>
    </div>
  )
}

export const controls = {
  strength: { type: 'range', label: 'Kekuatan tarikan', min: 0, max: 0.8, step: 0.05, default: 0.35 },
  stiffness: { type: 'range', label: 'Kekakuan', min: 50, max: 600, step: 10, default: 200 },
  damping: { type: 'range', label: 'Redaman', min: 4, max: 40, step: 1, default: 15 },
} satisfies Controls

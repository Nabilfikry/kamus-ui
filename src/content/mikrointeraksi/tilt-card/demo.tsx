import type { Controls } from '@/lib/controls'
import { motion, useReducedMotion, useSpring } from 'motion/react'

export default function TiltCard({ angle = 14, perspective = 800 }) {
  const still = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 250, damping: 22 })
  const rotateY = useSpring(0, { stiffness: 250, damping: 22 })
  return (
    <div
      onPointerMove={(e) => {
        if (still) return
        const box = e.currentTarget.getBoundingClientRect()
        rotateX.set(-((e.clientY - box.top) / box.height - 0.5) * 2 * angle)
        rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 2 * angle)
      }}
      onPointerLeave={() => {
        rotateX.set(0)
        rotateY.set(0)
      }}
      style={{ perspective }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="flex h-40 w-64 flex-col justify-between rounded-2xl bg-[#6d28d9] p-5 text-white shadow-xl"
      >
        <span className="font-semibold">Kopi Club</span>
        <span className="font-mono tracking-widest">0412 8830 2217</span>
      </motion.div>
    </div>
  )
}

export const controls = {
  angle: { type: 'range', label: 'Sudut maksimum', min: 0, max: 40, step: 1, default: 14, unit: '°' },
  perspective: { type: 'range', label: 'Perspektif', min: 200, max: 2000, step: 50, default: 800, unit: ' px' },
} satisfies Controls

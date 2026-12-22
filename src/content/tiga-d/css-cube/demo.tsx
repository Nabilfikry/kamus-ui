import type { Controls } from '@/lib/controls'
import { motion, useMotionValue, useSpring } from 'motion/react'

const sides = [['Depan', 'rotateY(0deg)', '--chart-3'], ['Kanan', 'rotateY(90deg)', '--chart-2'], ['Belakang', 'rotateY(180deg)', '--chart-5'], ['Kiri', 'rotateY(-90deg)', '--chart-4'], ['Atas', 'rotateX(90deg)', '--chart-6'], ['Bawah', 'rotateX(-90deg)', '--chart-1']]

export default function CssCube({ size = 150, perspective = 700, opacity = 0.92 }) {
  const x = useMotionValue(-24), y = useMotionValue(36)
  const rotateX = useSpring(x, { stiffness: 120, damping: 18 }), rotateY = useSpring(y, { stiffness: 120, damping: 18 })
  return (
    <motion.div role="img" aria-label="Kubus berwarna. Geser untuk memutar" onPan={(_, info) => { y.set(y.get() + info.delta.x * 0.7); x.set(x.get() - info.delta.y * 0.7) }} style={{ perspective }} className="grid size-72 cursor-grab touch-none place-items-center active:cursor-grabbing">
      <motion.div style={{ rotateX, rotateY, width: size, height: size }} className="relative transform-3d">
        {sides.map(([name, turn, color]) => <span key={name} style={{ transform: `${turn} translateZ(${size / 2}px)`, background: `var(${color})`, opacity }} className="absolute inset-0 grid place-items-center rounded-lg text-lg font-semibold text-black select-none">{name}</span>)}
      </motion.div>
    </motion.div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran', min: 70, max: 190, step: 10, default: 150, unit: ' px' },
  perspective: { type: 'range', label: 'Perspektif', min: 250, max: 2000, step: 50, default: 700, unit: ' px' },
  opacity: { type: 'range', label: 'Kepekatan', min: 0.2, max: 1, step: 0.05, default: 0.92 },
} satisfies Controls

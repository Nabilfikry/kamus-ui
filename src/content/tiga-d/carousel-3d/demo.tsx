import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'motion/react'

const colors = ['#f59e0b,#b91c1c', '#38bdf8,#1e3a8a', '#a3e635,#14532d', '#f9a8d4,#6d28d9', '#5eead4,#134e4a', '#fde68a,#b45309', '#fb7185,#450a0a', '#c4b5fd,#3730a3']

export default function RingCarousel({ speed = 14, tilt = 8, gap = 1.12 }) {
  const rotateY = useMotionValue(0), hold = useRef(false), still = useReducedMotion()
  const radius = ((110 * gap) / 2) / Math.tan(Math.PI / colors.length)
  useAnimationFrame((_, delta) => { if (!hold.current && !still) rotateY.set(rotateY.get() - (delta / 1000) * speed) })
  return (
    <motion.div role="img" aria-label="Delapan kartu tersusun melingkar" onPanStart={() => { hold.current = true }} onPan={(_, i) => rotateY.set(rotateY.get() + i.delta.x * 0.4)} onPanEnd={(_, i) => void animate(rotateY, rotateY.get() + i.velocity.x * 0.12, { duration: 1, ease: 'easeOut' }).then(() => { hold.current = false })} className="grid h-72 w-full cursor-grab touch-pan-y place-items-center overflow-hidden perspective-near active:cursor-grabbing">
      <motion.div style={{ rotateY, rotateX: -tilt, z: -radius }} className="relative h-40 w-[110px] transform-3d">
        {colors.map((c, i) => <span key={c} style={{ transform: `rotateY(${(i / colors.length) * 360}deg) translateZ(${radius}px)`, background: `linear-gradient(150deg, ${c})` }} className="absolute inset-0 rounded-xl" />)}
      </motion.div>
    </motion.div>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: -60, max: 60, step: 2, default: 14, unit: ' derajat/detik' },
  tilt: { type: 'range', label: 'Kemiringan', min: -30, max: 30, step: 1, default: 8, unit: ' derajat' },
  gap: { type: 'range', label: 'Jarak kartu', min: 1, max: 2, step: 0.02, default: 1.12, unit: ' x' },
} satisfies Controls

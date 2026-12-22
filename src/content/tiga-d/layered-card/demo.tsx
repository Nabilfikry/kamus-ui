import type { Controls } from '@/lib/controls'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

export default function LayeredCard({ depth = 60, tilt = 22 }) {
  const px = useMotionValue(0.25), py = useMotionValue(-0.2)
  const rotateY = useSpring(useTransform(px, (v) => v * tilt * 2), { stiffness: 180, damping: 18 }), rotateX = useSpring(useTransform(py, (v) => -v * tilt * 2), { stiffness: 180, damping: 18 })
  return (
    <div onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); px.set((e.clientX - b.left) / b.width - 0.5); py.set((e.clientY - b.top) / b.height - 0.5) }} onPointerLeave={() => { px.set(0); py.set(0) }} className="grid h-80 w-72 touch-none place-items-center perspective-midrange">
      <motion.article style={{ rotateX, rotateY }} className="relative h-72 w-56 rounded-3xl bg-[linear-gradient(160deg,#0f766e,#022c22)] text-white transform-3d">
        <span aria-hidden style={{ transform: `translateZ(${depth * 0.35}px)` }} className="absolute top-8 left-6 size-32 rounded-full bg-[#f59e0b]" />
        <svg aria-hidden viewBox="0 0 200 120" style={{ transform: `translateZ(${depth * 0.7}px)` }} className="absolute top-20 -left-4 w-64 drop-shadow-2xl"><path d="M0 120L60 20L100 80L130 45L200 120Z" fill="#fb7185" /><path d="M60 20L78 47L60 42L46 50Z" fill="white" /></svg>
        <div style={{ transform: `translateZ(${depth}px)` }} className="absolute inset-x-6 bottom-6"><h3 className="text-3xl font-bold tracking-tight">Rinjani</h3><p className="text-sm">3.726 meter</p></div>
      </motion.article>
    </div>
  )
}

export const controls = {
  depth: { type: 'range', label: 'Kedalaman', min: 0, max: 160, step: 5, default: 60, unit: ' px' },
  tilt: { type: 'range', label: 'Kemiringan', min: 0, max: 45, step: 1, default: 22, unit: ' derajat' },
} satisfies Controls

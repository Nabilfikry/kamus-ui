import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Heart, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'motion/react'

const colors = ['#d97706', '#0d9488', '#db2777', '#7c3aed']

function Card({ color, name, onSwipe, tilt, threshold }: { color: string; name: string; onSwipe: (d: number) => void; tilt: number; threshold: number }) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-150, 150], [-tilt, tilt])
  const like = useTransform(x, [20, 90], [0, 1])
  return (
    <motion.div
      drag="x"
      dragSnapToOrigin
      style={{ x, rotate, background: color }}
      initial={{ scale: 0.92, y: 14 }}
      animate={{ scale: 1, y: 0 }}
      variants={{ out: (d: number) => ({ x: d * 320, opacity: 0, transition: { duration: 0.25 } }) }}
      exit="out"
      onDragEnd={(_, info) => { if (Math.abs(info.offset.x + info.velocity.x * 0.15) > threshold) onSwipe(Math.sign(info.offset.x)) }}
      className="absolute inset-0 flex cursor-grab touch-pan-y items-end rounded-3xl p-5 text-xl font-semibold text-white shadow-xl select-none"
    >
      {name}
      <motion.span style={{ opacity: like }} className="absolute top-5 left-5 rounded-lg border-2 border-white px-3 py-1 text-base">Suka</motion.span>
    </motion.div>
  )
}

export default function SwipeCards({ tilt = 14, threshold = 90 }) {
  const [[at, direction], set] = useState([0, 1])
  const swipe = (d: number) => set([at + 1, d])
  return (
    <div className="w-52">
      <div className="relative h-60">
        <div className="absolute inset-0 translate-y-3 scale-94 rounded-3xl" style={{ background: colors[(at + 1) % 4] }} />
        <AnimatePresence custom={direction} initial={false}><Card key={at} name={`Resep ${at + 1}`} color={colors[at % 4]} onSwipe={swipe} tilt={tilt} threshold={threshold} /></AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-4">
        <button aria-label="Lewati" onClick={() => swipe(-1)} className="grid size-12 place-items-center rounded-full border bg-card"><X /></button>
        <button aria-label="Suka" onClick={() => swipe(1)} className="grid size-12 place-items-center rounded-full border bg-card text-chart-4"><Heart className="fill-current" /></button>
      </div>
    </div>
  )
}

export const controls = {
  tilt: { type: 'range', label: 'Kemiringan', min: 0, max: 40, step: 2, default: 14, unit: ' °' },
  threshold: { type: 'range', label: 'Ambang', min: 40, max: 160, step: 10, default: 90, unit: ' px' },
} satisfies Controls

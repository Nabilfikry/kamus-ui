import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const tiles = [['Lihat', '#0f766e'], ['Geser', '#c2410c'], ['Putar', '#6d28d9']]

export default function CustomCursor({ stiffness = 350, damping = 28 }) {
  const [label, setLabel] = useState('')
  const [inside, setInside] = useState(false)
  const px = useMotionValue(200), py = useMotionValue(120)
  const x = useSpring(px, { stiffness, damping }), y = useSpring(py, { stiffness, damping })
  return (
    <div onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); px.set(e.clientX - b.left); py.set(e.clientY - b.top) }} onPointerEnter={() => setInside(true)} onPointerLeave={() => setInside(false)} className="relative grid h-72 w-full max-w-md grid-cols-3 gap-3 overflow-hidden rounded-2xl border p-3 pt-16 *:cursor-none">
      <p className="absolute top-5 left-4 font-medium">Arahkan kursor ke warna</p>
      {tiles.map(([name, color]) => <button key={name} aria-label={name} onPointerEnter={() => setLabel(name)} onPointerLeave={() => setLabel('')} style={{ background: color }} className="rounded-xl" />)}
      <motion.span aria-hidden style={{ x, y }} animate={{ width: label ? 76 : 18, height: label ? 76 : 18, opacity: inside ? 1 : 0.9 }} className="pointer-events-none absolute top-0 left-0 grid place-items-center rounded-full bg-chart-3 text-sm font-semibold text-black" transformTemplate={(_, t) => `${t} translate(-50%, -50%)`}>{label}</motion.span>
    </div>
  )
}

export const controls = {
  stiffness: { type: 'range', label: 'Kelincahan', min: 50, max: 900, step: 25, default: 350 },
  damping: { type: 'range', label: 'Redaman', min: 10, max: 60, step: 1, default: 28 },
} satisfies Controls

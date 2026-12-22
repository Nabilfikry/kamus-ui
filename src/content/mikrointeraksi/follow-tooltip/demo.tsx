import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'motion/react'

const zones = [['Aula', '#b45309', 'col-span-2'], ['Taman', '#4d7c0f', 'row-span-2'], ['Dapur', '#be185d', ''], ['Studio', '#5b21b6', '']]

export default function CursorTooltip({ stiffness = 500, tilt = 16 }) {
  const [name, setName] = useState('Taman')
  const px = useMotionValue(230), py = useMotionValue(90)
  const x = useSpring(px, { stiffness, damping: 34 }), y = useSpring(py, { stiffness, damping: 34 })
  const rotate = useSpring(useTransform(useVelocity(x), [-900, 900], [-tilt, tilt], { clamp: true }), { stiffness: 200, damping: 20 })
  return (
    <div onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); px.set(e.clientX - b.left); py.set(e.clientY - b.top) }} className="relative grid h-72 w-full max-w-sm touch-none grid-cols-3 grid-rows-2 gap-2">
      {zones.map(([zone, color, span]) => <button key={zone} aria-label={zone} onPointerEnter={() => setName(zone)} onFocus={() => setName(zone)} style={{ background: color }} className={`rounded-xl ${span}`} />)}
      <motion.span aria-hidden style={{ x, y, rotate }} className="pointer-events-none absolute top-4 left-3 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-black shadow-lg">{name}</motion.span>
    </div>
  )
}

export const controls = {
  stiffness: { type: 'range', label: 'Kelincahan', min: 60, max: 1000, step: 20, default: 500 },
  tilt: { type: 'range', label: 'Kemiringan', min: 0, max: 45, step: 1, default: 16, unit: ' derajat' },
} satisfies Controls

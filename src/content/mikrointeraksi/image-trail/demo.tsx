import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const colors = ['#f59e0b', '#ec4899', '#14b8a6', '#8b5cf6', '#84cc16', '#38bdf8']
const start = [0, 1, 2, 3, 4].map((id) => ({ id, x: 60 + id * 62, y: 190 - Math.sin(id * 0.9) * 80 }))

export default function ImageTrail({ gap = 55, size = 84 }) {
  const [items, setItems] = useState(start)
  const last = useRef({ x: -999, y: -999, id: 5 })
  const move = (e: React.PointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top
    if (Math.hypot(x - last.current.x, y - last.current.y) < gap) return
    last.current = { x, y, id: last.current.id + 1 }
    setItems((list) => [...list, { id: last.current.id, x, y }].slice(-6))
  }
  return (
    <div onPointerMove={move} className="relative grid h-80 w-full max-w-md touch-none place-items-center overflow-hidden rounded-2xl border">
      <p className="text-lg font-medium text-muted-foreground">Gerakkan kursor di sini</p>
      <AnimatePresence>{items.map(({ id, x, y }) => <motion.span key={id} aria-hidden initial={{ scale: 0.3, opacity: 0, rotate: (id % 3) * 9 - 9 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.35 }} style={{ left: x - size / 2, top: y - size * 0.62, width: size, height: size * 1.25, background: `radial-gradient(circle at 70% 25%, #fff8, transparent 25%), linear-gradient(160deg, ${colors[id % 6]}, ${colors[(id + 2) % 6]})` }} className="pointer-events-none absolute rounded-xl" />)}</AnimatePresence>
    </div>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak antar gambar', min: 20, max: 140, step: 5, default: 55, unit: ' px' },
  size: { type: 'range', label: 'Ukuran', min: 40, max: 140, step: 4, default: 84, unit: ' px' },
} satisfies Controls

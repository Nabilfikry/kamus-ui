import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function ClickSpark({ count = 8, radius = 36, duration = 0.45 }) {
  const [sparks, setSparks] = useState([{ id: 0, x: 170, y: 110 }])
  const add = (e: React.MouseEvent) => { const b = e.currentTarget.getBoundingClientRect(); setSparks((s) => [...s.slice(-8), { id: Date.now(), x: e.clientX - b.left, y: e.clientY - b.top }]) }
  return (
    <button onClick={add} className="relative h-72 w-full max-w-sm overflow-hidden rounded-2xl border bg-[radial-gradient(var(--border)_1.5px,transparent_2px)] bg-[length:22px_22px] text-lg font-medium">
      Klik di mana saja
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full">
        {sparks.map(({ id, x, y }) => <g key={id} transform={`translate(${x} ${y})`}>{Array.from({ length: count }, (_, i) => { const a = (i / count) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return <motion.line key={i} stroke={`var(--chart-${(i % 3) + 3})`} strokeWidth="3" strokeLinecap="round" initial={{ x1: c * 6, y1: s * 6, x2: c * 16, y2: s * 16, opacity: 1 }} animate={{ x1: c * radius, y1: s * radius, x2: c * radius, y2: s * radius, opacity: 0 }} transition={{ duration, ease: 'easeOut', opacity: { delay: duration * 0.6, duration: duration * 0.4 } }} /> })}</g>)}
      </svg>
    </button>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah garis', min: 4, max: 20, step: 1, default: 8 },
  radius: { type: 'range', label: 'Jarak', min: 14, max: 90, step: 2, default: 36, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.15, max: 1.5, step: 0.05, default: 0.45, unit: ' detik' },
} satisfies Controls

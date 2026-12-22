import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const photos = [['Pasar', 'linear-gradient(135deg,#f59e0b,#b91c1c)'], ['Dermaga', 'linear-gradient(135deg,#22d3ee,#1e3a8a)'], ['Sawah', 'linear-gradient(135deg,#a3e635,#166534)'], ['Festival', 'linear-gradient(135deg,#f472b6,#6d28d9)']]
const sides = [{ x: '0%', y: '-100%' }, { x: '100%', y: '0%' }, { x: '0%', y: '100%' }, { x: '-100%', y: '0%' }]

function Photo({ name, background, duration }: { name: string; background: string; duration: number }) {
  const [{ on, side }, set] = useState({ on: false, side: 2 })
  const from = (e: React.PointerEvent) => { const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5; return (Math.round(Math.atan2(y, x) / (Math.PI / 2)) + 5) % 4 }
  return (
    <a href="#foto" onClick={(e) => e.preventDefault()} onPointerEnter={(e) => set({ on: true, side: from(e) })} onPointerLeave={(e) => set({ on: false, side: from(e) })} onFocus={() => set({ on: true, side: 2 })} onBlur={() => set({ on: false, side: 2 })} style={{ background }} className="relative block aspect-square overflow-hidden rounded-2xl">
      <motion.span key={on ? `masuk${side}` : 'keluar'} initial={on ? sides[side] : { x: '0%', y: '0%' }} animate={on ? { x: '0%', y: '0%' } : sides[side]} transition={{ duration, ease: 'easeOut' }} className="absolute inset-0 grid place-items-center bg-black/70 text-xl font-semibold text-white">{name}</motion.span>
    </a>
  )
}

export default function DirectionAware({ duration = 0.3 }) {
  return <div className="grid w-full max-w-xs grid-cols-2 gap-3">{photos.map(([name, background]) => <Photo key={name} name={name} background={background} duration={duration} />)}</div>
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1, step: 0.05, default: 0.3, unit: ' detik' },
} satisfies Controls

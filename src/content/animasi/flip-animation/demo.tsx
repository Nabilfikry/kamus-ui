import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const start = [['A', 'bg-chart-3'], ['B', 'bg-chart-2'], ['C', 'bg-chart-4'], ['D', 'bg-chart-5'], ['E', 'bg-chart-6'], ['F', 'bg-chart-1']]

export default function Flip({ stiffness = 300, damping = 28 }) {
  const [items, setItems] = useState(start)
  const [wide, setWide] = useState(false)
  const button = 'rounded-full border px-4 py-1.5 text-sm font-medium hover:bg-muted'
  return (
    <div className="grid w-full max-w-xs gap-5">
      <ul className={`grid min-h-52 content-start gap-2 ${wide ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {items.map(([name, color], i) => <motion.li key={name} layout transition={{ type: 'spring', stiffness, damping }} className={`grid place-items-center rounded-xl text-2xl font-semibold text-black ${color} ${wide && i === 0 ? 'col-span-2 h-20' : 'h-16'}`}><motion.span layout="position">{name}</motion.span></motion.li>)}
      </ul>
      <div className="flex justify-center gap-2"><button onClick={() => setItems((list) => [list[4], list[2], list[5], list[0], list[3], list[1]])} className={button}>Acak</button><button onClick={() => setWide(!wide)} className={button}>Ubah kolom</button></div>
    </div>
  )
}

export const controls = {
  stiffness: { type: 'range', label: 'Kekakuan', min: 50, max: 600, step: 10, default: 300 },
  damping: { type: 'range', label: 'Redaman', min: 8, max: 60, step: 1, default: 28 },
} satisfies Controls

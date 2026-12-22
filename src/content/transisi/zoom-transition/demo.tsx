import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const levels = [['Pulau', '#0e7490'], ['Kota', '#c2410c'], ['Jalan', '#6d28d9'], ['Rumah', '#be185d']]

export default function ZoomTransition({ zoom = 2.2, duration = 0.45 }) {
  const [[level, dir], set] = useState([0, 1])
  const [name, color] = levels[level]
  const variants = { enter: (d: number) => ({ opacity: 0, scale: d > 0 ? 1 / zoom : zoom }), show: { opacity: 1, scale: 1 }, leave: (d: number) => ({ opacity: 0, scale: d > 0 ? zoom : 1 / zoom }) }
  const button = 'rounded-full border px-4 py-2 disabled:opacity-40'
  return (
    <div className="grid w-full max-w-xs gap-4">
      <div className="relative h-56 overflow-hidden rounded-3xl bg-muted"><AnimatePresence initial={false} custom={dir}><motion.div key={name} custom={dir} variants={variants} initial="enter" animate="show" exit="leave" transition={{ duration, ease: [0.4, 0, 0.2, 1] }} style={{ background: color }} className="absolute inset-0 grid place-items-center text-5xl font-semibold tracking-tight text-white">{name}</motion.div></AnimatePresence></div>
      <div className="flex justify-center gap-2 text-sm font-medium"><button disabled={!level} onClick={() => set([level - 1, -1])} className={button}>Lebih luas</button><button disabled={level === 3} onClick={() => set([level + 1, 1])} className={button}>Lebih dekat</button></div>
    </div>
  )
}

export const controls = {
  zoom: { type: 'range', label: 'Perbesaran', min: 1.05, max: 4, step: 0.05, default: 2.2, unit: ' x' },
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.5, step: 0.05, default: 0.45, unit: ' detik' },
} satisfies Controls

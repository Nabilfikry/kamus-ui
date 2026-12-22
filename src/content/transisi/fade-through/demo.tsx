import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const pages = [['Jadwal', '#c2410c'], ['Peta', '#0f766e'], ['Tiket', '#6d28d9']]

export default function FadeThrough({ out = 0.1, enter = 0.22, scale = 0.94 }) {
  const [index, setIndex] = useState(0)
  const [name, color] = pages[index]
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-3xl border bg-card">
      <div className="h-52 p-3"><AnimatePresence mode="wait" initial={false}><motion.div key={name} initial={{ opacity: 0, scale }} animate={{ opacity: 1, scale: 1, transition: { duration: enter } }} exit={{ opacity: 0, transition: { duration: out } }} style={{ background: color }} className="grid h-full place-items-center rounded-2xl text-4xl font-semibold text-white">{name}</motion.div></AnimatePresence></div>
      <div className="grid grid-cols-3 border-t text-sm font-medium">{pages.map(([label], i) => <button key={label} aria-pressed={i === index} onClick={() => setIndex(i)} className={`py-3.5 ${i === index ? '' : 'text-muted-foreground'}`}>{label}</button>)}</div>
    </div>
  )
}

export const controls = {
  out: { type: 'range', label: 'Durasi keluar', min: 0, max: 0.6, step: 0.02, default: 0.1, unit: ' detik' },
  enter: { type: 'range', label: 'Durasi masuk', min: 0.05, max: 1, step: 0.05, default: 0.22, unit: ' detik' },
  scale: { type: 'range', label: 'Ukuran awal', min: 0.6, max: 1, step: 0.02, default: 0.94, unit: ' x' },
} satisfies Controls

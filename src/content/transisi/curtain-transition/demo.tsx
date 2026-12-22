import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const pages = [['Beranda', '#0f766e'], ['Karya', '#be185d'], ['Tentang', '#a16207']]

export default function CurtainTransition({ columns = 5, duration = 0.45, stagger = 0.06 }) {
  const [step, setStep] = useState(0)
  const half = duration + stagger * (columns - 1)
  const [name, color] = pages[step % 3], [, old] = pages[(step + 2) % 3]
  return (
    <div className="relative h-72 w-full max-w-sm overflow-hidden rounded-2xl">
      <motion.div key={step} initial={step ? { background: old, color: 'rgb(255 255 255 / 0)' } : false} animate={{ background: color, color: 'rgb(255 255 255 / 1)' }} transition={{ delay: half, duration: 0 }} className="absolute inset-0 grid place-items-center text-5xl font-semibold tracking-tight">{name}</motion.div>
      {step > 0 && <div key={`t${step}`} aria-hidden className="pointer-events-none absolute inset-0 flex">{Array.from({ length: columns }, (_, i) => <motion.span key={i} initial={{ y: '101%' }} animate={{ y: ['101%', '0%', '0%', '-101%'] }} transition={{ duration: half + duration, times: [0, duration / (half + duration), half / (half + duration), 1], delay: i * stagger, ease: 'easeInOut' }} className="-mx-px flex-1 bg-[#fafaf9]" />)}</div>}
      <button onClick={() => setStep(step + 1)} className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Halaman berikutnya</button>
    </div>
  )
}

export const controls = {
  columns: { type: 'range', label: 'Jumlah kolom', min: 1, max: 10, step: 1, default: 5 },
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 1.5, step: 0.05, default: 0.45, unit: ' detik' },
  stagger: { type: 'range', label: 'Jeda kolom', min: 0, max: 0.2, step: 0.01, default: 0.06, unit: ' detik' },
} satisfies Controls

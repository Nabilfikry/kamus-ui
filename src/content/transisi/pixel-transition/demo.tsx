import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const faces = [['Pantai', 'linear-gradient(#38bdf8 55%, #fde68a 56%)', '#082f49'], ['Lahar', 'radial-gradient(circle at 50% 110%, #fde047, #dc2626 45%, #450a0a)', '#fff7ed']]

export default function PixelTransition({ grid = 8, duration = 0.7 }) {
  const [step, setStep] = useState(0)
  const [name, background, color] = faces[step % 2]
  const [, before] = faces[(step + 1) % 2]
  return (
    <button onClick={() => setStep(step + 1)} className="relative h-64 w-full max-w-sm overflow-hidden rounded-2xl text-5xl font-bold">
      <motion.span key={step} initial={step ? { background: before, color: 'transparent' } : false} animate={{ background, color }} transition={{ delay: duration / 2, duration: 0 }} className="absolute inset-0 grid place-items-center">{name}</motion.span>
      {step > 0 && <span key={`k${step}`} aria-hidden className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${grid}, 1fr)` }}>{Array.from({ length: grid * grid }, (_, i) => <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: duration * 0.62, times: [0, 0.01, 0.99, 1], delay: (((i * 7919) % (grid * grid)) / (grid * grid)) * duration * 0.38 }} className="-m-px bg-chart-5" />)}</span>}
      <span className="absolute inset-x-0 bottom-4 text-sm font-medium" style={{ color }}>Klik untuk mengganti</span>
    </button>
  )
}

export const controls = {
  grid: { type: 'range', label: 'Kotak per sisi', min: 3, max: 16, step: 1, default: 8 },
  duration: { type: 'range', label: 'Durasi', min: 0.3, max: 2.5, step: 0.1, default: 0.7, unit: ' detik' },
} satisfies Controls

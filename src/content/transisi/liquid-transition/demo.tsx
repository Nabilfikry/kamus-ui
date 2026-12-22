import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const looks = [['Kering', '#fdba74', '#431407'], ['Basah', '#0e7490', '#ecfeff']]

export default function LiquidTransition({ duration = 0.9, wave = 30 }) {
  const [step, setStep] = useState(0)
  const [name, , color] = looks[step % 2], base = looks[(step + 1) % 2][1], fill = looks[step % 2][1]
  const path = (y: number, bend: number) => `M0 ${y}C25 ${y - bend} 40 ${y + bend} 60 ${y}S85 ${y - bend * 0.6} 100 ${y}V101H0Z`
  return (
    <button onClick={() => setStep(step + 1)} style={{ background: step ? base : fill, color }} className="relative h-72 w-full max-w-sm overflow-hidden rounded-3xl">
      <svg key={step} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full"><motion.path fill={fill} initial={step ? { d: path(105, 0) } : false} animate={{ d: [path(105, 0), path(50, wave), path(-1, 0)] }} transition={{ duration: step ? duration : 0, ease: 'easeInOut' }} /></svg>
      <motion.span key={`n${step}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: step ? duration * 0.5 : 0 }} className="relative block text-5xl font-semibold tracking-tight">{name}</motion.span>
      <span className="absolute inset-x-0 bottom-5 text-sm font-medium">Klik untuk mengganti</span>
    </button>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.3, max: 2.5, step: 0.1, default: 0.9, unit: ' detik' },
  wave: { type: 'range', label: 'Tinggi ombak', min: 0, max: 60, step: 2, default: 30 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const n = 72
const shape = (radius: (a: number) => number) => `M${Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2, r = radius(a); return `${(100 + Math.cos(a) * r).toFixed(1)} ${(100 + Math.sin(a) * r).toFixed(1)}` }).join('L')}Z`
const shapes = [
  ['Bintang', shape((a) => 58 + 28 * Math.cos(5 * (a + Math.PI / 2))), 'var(--chart-3)'],
  ['Bunga', shape((a) => 66 + 18 * Math.cos(8 * a)), 'var(--chart-4)'],
  ['Kotak', shape((a) => Math.min(86, 66 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))))), 'var(--chart-2)'],
  ['Tetes', shape((a) => 60 + 26 * Math.max(0, -Math.sin(a)) ** 6), 'var(--chart-1)'],
] as const

export default function SvgMorph({ duration = 0.7, bounce = 0.35 }) {
  const [index, setIndex] = useState(0)
  const [name, d, fill] = shapes[index]
  return (
    <button onClick={() => setIndex((index + 1) % shapes.length)} className="grid justify-items-center gap-3">
      <svg viewBox="0 0 200 200" aria-hidden className="size-52"><motion.path initial={false} animate={{ d, fill }} transition={{ d: { type: 'spring', duration, bounce }, fill: { duration } }} stroke="none" /></svg>
      <span aria-live="polite" className="font-medium">{name}</span><span className="text-sm text-link">Ganti bentuk</span>
    </button>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 2, step: 0.1, default: 0.7, unit: ' detik' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.8, step: 0.05, default: 0.35 },
} satisfies Controls

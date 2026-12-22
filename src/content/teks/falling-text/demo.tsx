import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const words = ['Halaman', 'ini', 'lepas', 'dari', 'rak', 'dan', 'jatuh', 'berantakan']
const colors = ['bg-chart-3', 'bg-chart-6', 'bg-chart-4', 'bg-chart-2', 'bg-chart-5']

export default function FallingText({ bounce = 0.4, spin = 40 }) {
  const [fallen, setFallen] = useState(false)
  return (
    <button onClick={() => setFallen(!fallen)} aria-label={`${words.join(' ')}. ${fallen ? 'Susun lagi' : 'Jatuhkan'}`} className="relative flex h-72 w-full max-w-sm flex-wrap content-start justify-center gap-2 text-2xl font-semibold text-black">
      {words.map((word, i) => (
        <motion.span key={word} aria-hidden animate={fallen ? { y: 208 - (i % 3) * 46, x: ((i * 37) % 60) - 30, rotate: (((i * 53) % 100) / 50 - 1) * spin } : { y: 0, x: 0, rotate: 0 }} transition={fallen ? { y: { type: 'spring', bounce, duration: 1.1, delay: i * 0.07 }, default: { duration: 0.6, delay: i * 0.07 } } : { type: 'spring', stiffness: 200, damping: 24, delay: i * 0.03 }} className={`h-fit rounded-lg px-3 py-1 ${colors[i % 5]}`}>{word}</motion.span>
      ))}
      <span aria-hidden className="absolute bottom-0 text-sm font-medium text-muted-foreground">{fallen ? 'Klik untuk menyusun' : 'Klik untuk menjatuhkan'}</span>
    </button>
  )
}

export const controls = {
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.8, step: 0.05, default: 0.4 },
  spin: { type: 'range', label: 'Putaran', min: 0, max: 120, step: 5, default: 40, unit: ' derajat' },
} satisfies Controls

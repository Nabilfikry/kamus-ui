import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const prices = [189000, 249500, 174000, 1320000]

export default function NumberTicker({ stiffness = 140, damping = 20 }) {
  const [index, setIndex] = useState(0)
  const text = prices[index].toLocaleString('id-ID')
  return (
    <button onClick={() => setIndex((index + 1) % prices.length)} className="grid justify-items-center gap-3">
      <span className="sr-only" aria-live="polite">Rp{text}</span>
      <span aria-hidden className="flex h-16 overflow-hidden text-6xl leading-none font-semibold tracking-tight tabular-nums">
        <span className="mr-1 text-2xl leading-none text-muted-foreground">Rp</span>
        {[...text].map((char, i) => {
          const key = text.length - i
          return char === '.' ? <span key={key}>.</span> : <motion.span key={key} initial={{ y: 0 }} animate={{ y: `-${Number(char) * 10}%` }} transition={{ type: 'spring', stiffness, damping }} className="flex h-max flex-col">{Array.from({ length: 10 }, (_, n) => <span key={n} className="h-16">{n}</span>)}</motion.span>
        })}
      </span>
      <span className="text-sm text-link">Ganti harga</span>
    </button>
  )
}

export const controls = {
  stiffness: { type: 'range', label: 'Kekakuan', min: 40, max: 400, step: 10, default: 140 },
  damping: { type: 'range', label: 'Redaman', min: 8, max: 50, step: 1, default: 20 },
} satisfies Controls

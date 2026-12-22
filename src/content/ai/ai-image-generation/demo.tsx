import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function ImageGeneration({ seconds = 2.5, cells = 12 }) {
  const [run, setRun] = useState(0)
  const [done, setDone] = useState(false)
  return (
    <div className="text-center text-sm">
      <div className="relative size-60 overflow-hidden rounded-2xl">
        <svg viewBox="0 0 100 100" role="img" aria-label="Gunung saat matahari terbit" className="size-full"><path d="M0 0h100v100H0z" fill="#fdba74" /><circle cx="66" cy="42" r="15" fill="#be185d" /><path d="M0 78 30 40l22 28 14-16 34 34v14H0z" fill="#5b21b6" /><path d="M0 88q30-14 60-2t40-4v18H0z" fill="#134e4a" /></svg>
        <div key={run} style={{ gridTemplateColumns: `repeat(${cells}, 1fr)` }} className="absolute inset-0 grid">
          {Array.from({ length: cells * cells }, (_, i) => {
            const order = ((i * 7919 + run * 31) % (cells * cells)) / (cells * cells)
            return <motion.span key={i} initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 0.4 + order * seconds, duration: 0.35 }} onAnimationComplete={i === 0 ? () => setTimeout(() => setDone(true), seconds * 1000) : undefined} style={{ background: `color-mix(in oklab, var(--chart-${(i % 5) + 1}) 35%, var(--muted))` }} />
          })}
        </div>
      </div>
      <p aria-live="polite" className="mt-4 text-muted-foreground">{done ? 'Selesai' : 'Membuat gambar'}</p>
      <button onClick={() => { setDone(false); setRun(run + 1) }} className="mt-1 text-link">Buat lagi</button>
    </div>
  )
}

export const controls = {
  seconds: { type: 'range', label: 'Lama proses', min: 0.5, max: 8, step: 0.5, default: 2.5, unit: ' detik' },
  cells: { type: 'range', label: 'Kerapatan', min: 4, max: 24, step: 2, default: 12 },
} satisfies Controls

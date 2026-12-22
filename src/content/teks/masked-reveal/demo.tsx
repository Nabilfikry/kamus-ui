import type { Controls } from '@/lib/controls'
import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'

const lines = ['Kami merancang', 'ruang yang', 'mudah diingat']

/** Memutar ulang animasi saat tombolnya diklik. */
function Replay({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0)
  return (
    <div className="grid w-full justify-items-center gap-7 text-center">
      <div key={run} className="max-w-full">{children}</div>
      <button onClick={() => setRun(run + 1)} className="rounded-full border px-4 py-1.5 text-sm font-medium hover:bg-muted">Putar lagi</button>
    </div>
  )
}

export default function MaskedReveal({ duration = 0.9, delay = 0.12, rotate = 6 }) {
  return (
    <Replay>
      <h2 aria-label={lines.join(' ')} className="text-left text-5xl leading-[1.12] font-semibold tracking-tight">
        {lines.map((line, i) => (
          <span key={line} aria-hidden className="block overflow-hidden pb-1">
            <motion.span className={`block origin-bottom-left ${i === 1 ? 'text-chart-3' : ''}`} initial={{ y: '110%', rotate }} animate={{ y: 0, rotate: 0 }} transition={{ duration, delay: i * delay, ease: [0.16, 1, 0.3, 1] }}>{line}</motion.span>
          </span>
        ))}
      </h2>
    </Replay>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.3, max: 2, step: 0.1, default: 0.9, unit: ' detik' },
  delay: { type: 'range', label: 'Jeda baris', min: 0, max: 0.5, step: 0.02, default: 0.12, unit: ' detik' },
  rotate: { type: 'range', label: 'Kemiringan awal', min: 0, max: 20, step: 1, default: 6, unit: ' derajat' },
} satisfies Controls

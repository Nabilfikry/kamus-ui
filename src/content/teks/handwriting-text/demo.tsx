import type { Controls } from '@/lib/controls'
import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'

const strokes = ['M20 30V110', 'M62 30V110', 'M20 70C34 62 48 62 62 70', 'M120 74C104 66 88 76 88 92C88 108 106 112 118 98L120 74V100C122 110 130 110 138 102', 'M156 30C144 60 144 90 150 104C156 112 166 108 172 100', 'M214 74C198 66 182 76 182 92C182 108 200 112 212 98L214 74V100C216 110 226 110 234 100', 'M252 74C236 84 238 108 254 108C272 108 272 78 254 74C262 80 274 80 284 74']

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

export default function Handwriting({ duration = 0.45, thickness = 6 }) {
  return (
    <Replay>
      <svg viewBox="0 0 300 130" role="img" aria-label="Halo" className="w-80 max-w-full" fill="none" stroke="var(--chart-5)" strokeWidth={thickness} strokeLinecap="round" strokeLinejoin="round">
        {strokes.map((d, i) => <motion.path key={i} d={d} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ pathLength: { duration, delay: i * duration * 0.8, ease: 'easeInOut' }, opacity: { duration: 0.01, delay: i * duration * 0.8 } }} />)}
      </svg>
    </Replay>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi goresan', min: 0.1, max: 1.5, step: 0.05, default: 0.45, unit: ' detik' },
  thickness: { type: 'range', label: 'Tebal pena', min: 2, max: 16, step: 1, default: 6, unit: ' px' },
} satisfies Controls

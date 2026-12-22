import type { Controls } from '@/lib/controls'
import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'

const lines = ['Ide kecil', 'jadi besar']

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

export default function SplitText({ by = 'huruf', delay = 0.04, distance = 40 }) {
  const parts = lines.map((line) => (by === 'huruf' ? [...line] : by === 'kata' ? line.split(/(?<= )/) : [line]))
  let index = 0
  return (
    <Replay>
      <h2 aria-label={lines.join(' ')} className="text-5xl leading-[1.05] font-semibold tracking-tight">
        {parts.map((line, i) => (
          <span key={i} aria-hidden className="block">
            {line.map((part, j) => <motion.span key={j} className="inline-block whitespace-pre" initial={{ opacity: 0, y: distance }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index++ * delay, type: 'spring', stiffness: 260, damping: 22 }}>{part}</motion.span>)}
          </span>
        ))}
      </h2>
    </Replay>
  )
}

export const controls = {
  by: { type: 'select', label: 'Pecah per', options: ['huruf', 'kata', 'baris'], default: 'huruf' },
  delay: { type: 'range', label: 'Jeda', min: 0.01, max: 0.3, step: 0.01, default: 0.04, unit: ' detik' },
  distance: { type: 'range', label: 'Jarak naik', min: 0, max: 100, step: 5, default: 40, unit: ' px' },
} satisfies Controls

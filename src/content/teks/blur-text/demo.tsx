import type { Controls } from '@/lib/controls'
import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'

const words = 'Pagi datang dengan pelan'.split(' ')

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

export default function BlurText({ blur = 14, duration = 0.7, delay = 0.14 }) {
  return (
    <Replay>
      <h2 className="flex max-w-sm flex-wrap justify-center gap-x-3 text-4xl font-semibold tracking-tight">
        {words.map((word, i) => <motion.span key={word} initial={{ filter: `blur(${blur}px)`, opacity: 0, y: 10 }} animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }} transition={{ duration, delay: i * delay, ease: 'easeOut' }}>{word}</motion.span>)}
      </h2>
    </Replay>
  )
}

export const controls = {
  blur: { type: 'range', label: 'Tingkat kabur', min: 2, max: 40, step: 2, default: 14, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 2, step: 0.1, default: 0.7, unit: ' detik' },
  delay: { type: 'range', label: 'Jeda', min: 0, max: 0.5, step: 0.02, default: 0.14, unit: ' detik' },
} satisfies Controls

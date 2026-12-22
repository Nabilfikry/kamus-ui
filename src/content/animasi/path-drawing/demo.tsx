import type { Controls } from '@/lib/controls'
import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'

const paths = [['M20 170H280', '--chart-6'], ['M60 170V95L125 50L190 95V170', '--chart-3'], ['M45 105L125 48L205 105', '--chart-4'], ['M108 170V125H142V170', '--chart-2'], ['M232 170V120M232 128C205 128 205 80 232 66C259 80 259 128 232 128', '--chart-6'], ['M240 40a16 16 0 1 0 .1 0', '--chart-3']]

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

export default function PathDrawing({ duration = 0.8, delay = 0.35, thickness = 5 }) {
  return (
    <Replay>
      <svg viewBox="0 0 300 190" role="img" aria-label="Rumah dan pohon" className="w-80 max-w-full" fill="none" strokeWidth={thickness} strokeLinecap="round" strokeLinejoin="round">
        {paths.map(([d, color], i) => <motion.path key={i} d={d} stroke={`var(${color})`} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ pathLength: { duration, delay: i * delay, ease: 'easeInOut' }, opacity: { duration: 0.01, delay: i * delay } }} />)}
      </svg>
    </Replay>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi garis', min: 0.2, max: 3, step: 0.1, default: 0.8, unit: ' detik' },
  delay: { type: 'range', label: 'Jeda garis', min: 0, max: 1, step: 0.05, default: 0.35, unit: ' detik' },
  thickness: { type: 'range', label: 'Tebal', min: 1, max: 14, step: 1, default: 5, unit: ' px' },
} satisfies Controls

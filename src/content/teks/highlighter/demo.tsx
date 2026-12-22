import type { Controls } from '@/lib/controls'
import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'

const shapes: Record<string, { d: string; width: number }> = {
  stabilo: { d: 'M2 52C40 46 150 56 198 48', width: 62 },
  garis: { d: 'M3 92C40 84 70 98 104 90S168 86 197 93', width: 8 },
  lingkaran: { d: 'M150 8C80 -6 4 18 6 52C8 92 96 104 150 92C206 80 210 26 140 8', width: 5 },
}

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

export default function Highlighter({ shape = 'stabilo', duration = 0.7, color = '#facc15' }) {
  const { d, width } = shapes[shape]
  return (
    <Replay>
      <p className="max-w-sm text-3xl leading-relaxed font-semibold tracking-tight">
        Yang penting bukan cepat, tapi{' '}
        <mark className="relative isolate bg-transparent px-1 whitespace-nowrap text-inherit">
          <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 -z-10 size-full overflow-visible"><motion.path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap={shape === 'stabilo' ? 'butt' : 'round'} opacity={shape === 'stabilo' ? 0.45 : 1} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration, delay: 0.3, ease: 'easeInOut' }} /></svg>
          tidak berhenti
        </mark>
      </p>
    </Replay>
  )
}

export const controls = {
  shape: { type: 'select', label: 'Bentuk', options: ['stabilo', 'garis', 'lingkaran'], default: 'stabilo' },
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 3, step: 0.1, default: 0.7, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#facc15' },
} satisfies Controls

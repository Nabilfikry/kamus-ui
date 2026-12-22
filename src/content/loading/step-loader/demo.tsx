import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { Check, LoaderCircle } from 'lucide-react'
import { motion } from 'motion/react'

const steps = ['Membaca denah', 'Mengukur ruang', 'Memilih bahan', 'Menghitung biaya', 'Menyusun penawaran']

export default function StepLoader({ pace = 1300, dim = 0.35 }) {
  const [at, setAt] = useState(1)
  useEffect(() => { const id = setTimeout(() => setAt((at + 1) % (steps.length + 1)), pace); return () => clearTimeout(id) }, [at, pace])
  return (
    <div className="h-56 w-full max-w-xs overflow-hidden mask-y-from-65%">
      <motion.ol animate={{ y: 88 - Math.min(at, 4) * 48 }} transition={{ type: 'spring', stiffness: 200, damping: 28 }} className="text-xl font-medium">
        {steps.map((step, i) => <motion.li key={step} aria-current={i === at ? 'step' : undefined} animate={{ opacity: i === at || at === 5 ? 1 : i < at ? 0.7 : dim }} className="flex h-12 items-center gap-4">{i < at ? <span className="grid size-7 place-items-center rounded-full bg-chart-6 text-black"><Check className="size-4" /></span> : i === at ? <LoaderCircle className="size-7 animate-spin text-chart-3" /> : <span className="size-7 rounded-full border-2" />}{step}</motion.li>)}
      </motion.ol>
    </div>
  )
}

export const controls = {
  pace: { type: 'range', label: 'Lama tiap tahap', min: 400, max: 4000, step: 100, default: 1300, unit: ' ms' },
  dim: { type: 'range', label: 'Terang tahap berikutnya', min: 0.1, max: 1, step: 0.05, default: 0.35 },
} satisfies Controls

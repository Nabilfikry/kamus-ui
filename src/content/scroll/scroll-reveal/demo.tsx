import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion } from 'motion/react'

export default function ScrollReveal({ distance = 40, amount = 0.5, once = false }) {
  const root = useRef<HTMLDivElement>(null)
  return (
    <div ref={root} tabIndex={0} aria-label="Contoh reveal, gulir ke bawah" className="h-64 w-full max-w-xs overflow-y-auto rounded-2xl border bg-card p-4">
      <p className="pb-24 text-sm text-muted-foreground">Gulir ke bawah di dalam kotak ini.</p>
      <div className="grid gap-4 pb-6">
        {['Tanam', 'Petik', 'Sangrai', 'Seduh'].map((step) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ root, amount, once }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="rounded-xl bg-[#4d7c0f] p-6 font-medium text-white"
          >
            {step}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export const controls = {
  distance: { type: 'range', label: 'Jarak gerak', min: 0, max: 100, step: 5, default: 40, unit: ' px' },
  amount: { type: 'range', label: 'Bagian yang terlihat', min: 0.1, max: 0.9, step: 0.1, default: 0.5 },
  once: { type: 'toggle', label: 'Hanya sekali', default: false },
} satisfies Controls

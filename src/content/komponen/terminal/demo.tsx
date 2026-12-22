import type { Controls } from '@/lib/controls'
import { motion } from 'motion/react'

const lines = [
  { text: '$ npm create situs', color: '' },
  { text: '✔ Paket terpasang', color: 'text-chart-2' },
  { text: '! 1 peringatan', color: 'text-chart-3' },
  { text: '→ http://localhost:5173', color: 'text-chart-1' },
]

export default function Terminal({ delay = 0.5 }) {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border bg-card font-mono text-[0.8125rem]">
      <div aria-hidden className="flex gap-1.5 border-b px-4 py-3">
        <span className="size-2.5 rounded-full bg-chart-4" /><span className="size-2.5 rounded-full bg-chart-3" /><span className="size-2.5 rounded-full bg-chart-6" />
      </div>
      <div className="space-y-1.5 p-4">
        {lines.map((line, i) => (
          <motion.p key={line.text} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * delay, duration: 0.25 }} className={line.color}>
            {line.text}
          </motion.p>
        ))}
      </div>
    </div>
  )
}

export const controls = {
  delay: { type: 'range', label: 'Jeda baris', min: 0, max: 1.5, step: 0.1, default: 0.5, unit: ' detik' },
} satisfies Controls

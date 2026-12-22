import type { Controls } from '@/lib/controls'
import { Bell, Download, RefreshCw, Settings } from 'lucide-react'
import { motion } from 'motion/react'

const icons = [
  ['Notifikasi', Bell, { rotate: [0, -22, 18, -12, 8, 0] }, '50% 10%', 'var(--chart-3)'],
  ['Pengaturan', Settings, { rotate: [0, 180] }, '50% 50%', 'var(--chart-5)'],
  ['Unduh', Download, { y: [0, 7, -2, 0] }, '50% 50%', 'var(--chart-2)'],
  ['Segarkan', RefreshCw, { rotate: [0, 360] }, '50% 50%', 'var(--chart-4)'],
] as const

export default function AnimatedIcon({ duration = 0.6, scale = 1 }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {icons.map(([label, Icon, move, origin, color]) => (
        <motion.button key={label} initial="rest" whileHover="hover" whileFocus="hover" whileTap="hover" className="grid size-32 place-items-center content-center gap-3 rounded-3xl border bg-card text-sm font-medium">
          <motion.span style={{ color, transformOrigin: origin }} variants={{ rest: { rotate: 0, y: 0, scale: 1 }, hover: { ...move, scale: [1, scale, 1], transition: { duration } } } as never}><Icon className="size-9" /></motion.span>{label}
        </motion.button>
      ))}
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 2, step: 0.1, default: 0.6, unit: ' detik' },
  scale: { type: 'range', label: 'Perbesaran', min: 1, max: 1.6, step: 0.05, default: 1, unit: ' x' },
} satisfies Controls

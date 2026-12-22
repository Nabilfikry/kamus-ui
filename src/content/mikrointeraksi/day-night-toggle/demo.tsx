import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function DayNightToggle({ duration = 0.5, bounce = 0.25 }) {
  const [night, setNight] = useState(false)
  const move = { type: 'spring', duration, bounce } as const
  return (
    <motion.button role="switch" aria-checked={night} aria-label="Mode gelap" onClick={() => setNight(!night)} animate={{ backgroundColor: night ? '#1e1b4b' : '#38bdf8' }} className="relative h-24 w-48 overflow-hidden rounded-full">
      <motion.svg aria-hidden viewBox="0 0 192 96" initial={false} className="absolute inset-0">
        <motion.g fill="white" animate={{ y: night ? 60 : 0 }} transition={move}><circle cx="120" cy="84" r="22" /><circle cx="150" cy="76" r="24" /><circle cx="180" cy="84" r="26" /></motion.g>
        <motion.g fill="#fef9c3" animate={{ y: night ? 0 : -60, opacity: night ? 1 : 0 }} transition={move}>{[[30, 28, 2.5], [52, 56, 3], [78, 24, 2], [24, 66, 2], [92, 62, 2.5]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</motion.g>
      </motion.svg>
      <motion.span aria-hidden initial={false} animate={{ x: night ? 104 : 8, backgroundColor: night ? '#e2e8f0' : '#fde047' }} transition={move} className="absolute top-2 left-0 size-20 overflow-hidden rounded-full"><motion.span initial={false} animate={{ x: night ? 24 : 84, y: night ? -10 : -30 }} transition={move} className="absolute inset-0 rounded-full bg-[#1e1b4b]" /></motion.span>
    </motion.button>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 1.5, step: 0.05, default: 0.5, unit: ' detik' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.7, step: 0.05, default: 0.25 },
} satisfies Controls

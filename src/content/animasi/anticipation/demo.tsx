import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function Anticipation({ windup = 28, overshoot = 22, duration = 0.9 }) {
  const [right, setRight] = useState(false)
  const from = right ? 0 : 220, to = right ? 220 : 0, dir = right ? 1 : -1
  return (
    <button onClick={() => setRight(!right)} className="grid w-80 max-w-full gap-8 text-sm">
      {[{ label: 'Tanpa', x: [from, to], times: [0, 1], skew: [0, 0], color: 'bg-muted-foreground' }, { label: 'Dengan', x: [from, from - dir * windup, to + dir * overshoot, to], times: [0, 0.3, 0.75, 1], skew: [0, dir * 10, dir * -14, 0], color: 'bg-chart-3' }].map(({ label, x, times, skew, color }) => (
        <span key={label} className="block text-left"><span className="text-muted-foreground">{label} ancang-ancang</span><span className="mt-2 block border-b pb-0"><motion.span animate={{ x, skewX: skew }} transition={{ duration, times, ease: 'easeInOut' }} className={`block size-16 origin-bottom rounded-xl ${color}`} /></span></span>
      ))}
      <span className="text-link">Lempar</span>
    </button>
  )
}

export const controls = {
  windup: { type: 'range', label: 'Ancang-ancang', min: 0, max: 60, step: 2, default: 28, unit: ' px' },
  overshoot: { type: 'range', label: 'Kelebihan jarak', min: 0, max: 60, step: 2, default: 22, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.3, max: 2, step: 0.1, default: 0.9, unit: ' detik' },
} satisfies Controls

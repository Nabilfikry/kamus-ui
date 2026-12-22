import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function SegmentedControl({ bounce = 0.2, radius = 20 }) {
  const [active, setActive] = useState('Minggu')
  return (
    <div role="radiogroup" aria-label="Rentang waktu" style={{ borderRadius: radius }} className="flex bg-muted p-1 text-sm font-medium">
      {['Hari', 'Minggu', 'Bulan'].map((name) => (
        <label key={name} className="relative cursor-pointer px-5 py-2 has-focus-visible:outline-2 has-focus-visible:outline-ring">
          <input type="radio" name="rentang" checked={active === name} onChange={() => setActive(name)} className="sr-only" />
          {active === name && <motion.span layoutId="penanda" transition={{ type: 'spring', duration: 0.45, bounce }} style={{ borderRadius: radius - 4 }} className="absolute inset-0 border border-chart-5/50 bg-chart-5/25" />}
          <span className="relative">{name}</span>
        </label>
      ))}
    </div>
  )
}

export const controls = {
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.6, step: 0.05, default: 0.2 },
  radius: { type: 'range', label: 'Radius', min: 4, max: 24, step: 2, default: 20, unit: ' px' },
} satisfies Controls

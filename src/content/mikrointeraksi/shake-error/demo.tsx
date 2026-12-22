import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function ShakeError({ distance = 10, duration = 0.4 }) {
  const [tries, setTries] = useState(0)
  return (
    <motion.form key={tries} animate={tries ? { x: [0, -distance, distance, -distance * 0.7, distance * 0.7, -distance * 0.3, 0] } : undefined} transition={{ duration }} onSubmit={(e) => { e.preventDefault(); setTries(tries + 1) }} className="grid w-full max-w-xs gap-3">
      <label htmlFor="pin" className="font-medium">PIN brankas</label>
      <input id="pin" type="password" inputMode="numeric" autoComplete="off" defaultValue="1234" aria-invalid={tries > 0} aria-describedby="pin-info" className={`h-14 rounded-xl border-2 bg-transparent px-4 text-xl tracking-[0.4em] ${tries ? 'border-chart-4' : 'border-input'}`} />
      <p id="pin-info" aria-live="polite" className="min-h-5 text-sm text-chart-4">{tries > 0 && 'PIN tidak cocok. Coba lagi.'}</p>
      <button className="h-12 rounded-xl bg-foreground font-semibold text-background">Buka</button>
    </motion.form>
  )
}

export const controls = {
  distance: { type: 'range', label: 'Jarak', min: 2, max: 30, step: 1, default: 10, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.15, max: 1, step: 0.05, default: 0.4, unit: ' detik' },
} satisfies Controls

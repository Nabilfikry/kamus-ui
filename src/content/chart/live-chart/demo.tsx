import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { curveMonotoneX, line } from 'd3-shape'
import { motion } from 'motion/react'

const count = 32
const draw = line<number>().x((_, i) => (i - 1) * (400 / (count - 4))).y((v) => 150 - v * 1.35).curve(curveMonotoneX)

export default function LiveChart({ interval = 600, thickness = 2.5 }) {
  const [{ step, values }, set] = useState({ step: 0, values: Array.from({ length: count }, (_, i) => 48 + 18 * Math.sin(i / 2.4)) })
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => set(({ step: s, values: v }) => ({ step: s + 1, values: [...v.slice(1), Math.max(8, Math.min(100, 50 + 24 * Math.sin(s / 2.4) + (Math.random() - 0.5) * 34))] })), interval)
    return () => clearInterval(id)
  }, [paused, interval])
  const now = values[count - 4]
  return (
    <figure className="w-full max-w-md text-sm">
      <div className="mb-3 flex items-center gap-3"><span className={`size-2.5 rounded-full ${paused ? 'bg-muted-foreground' : 'bg-chart-2'}`} /><b className="font-medium">Permintaan per detik</b><span className="text-lg font-semibold tabular-nums">{Math.round(now)}</span><button onClick={() => setPaused(!paused)} className="ml-auto text-link">{paused ? 'Lanjutkan' : 'Jeda'}</button></div>
      <svg viewBox="0 0 400 155" role="img" aria-label={`Nilai terakhir ${Math.round(now)}`} className="rounded-xl bg-card">
        {[40, 80, 120].map((y) => <path key={y} d={`M0 ${y}H400`} stroke="var(--border)" />)}
        <motion.path key={step} d={draw(values)!} fill="none" stroke="var(--chart-2)" strokeWidth={thickness} initial={{ x: 0 }} animate={{ x: paused ? 0 : -400 / (count - 4) }} transition={{ duration: interval / 1000, ease: 'linear' }} />
      </svg>
    </figure>
  )
}

export const controls = {
  interval: { type: 'range', label: 'Jarak data', min: 200, max: 2000, step: 100, default: 600, unit: ' ms' },
  thickness: { type: 'range', label: 'Tebal garis', min: 1, max: 6, step: 0.5, default: 2.5, unit: ' px' },
} satisfies Controls

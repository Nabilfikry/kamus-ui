import type { Controls } from '@/lib/controls'
import { motion } from 'motion/react'

const zones = [[0, 60, 'var(--chart-2)', 'Aman'], [60, 85, 'var(--chart-3)', 'Waspada'], [85, 100, 'var(--chart-4)', 'Bahaya']] as const
const point = (value: number, r: number) => { const a = Math.PI * (1 - value / 100); return `${110 + r * Math.cos(a)} ${112 - r * Math.sin(a)}` }

export default function Gauge({ value = 72, thickness = 18 }) {
  const zone = zones.find(([from, to]) => value >= from && value <= to)!
  return (
    <figure role="meter" aria-label="Suhu mesin" aria-valuenow={value} aria-valuetext={`${value} derajat, ${zone[3]}`} className="w-full max-w-72 text-center text-sm">
      <svg viewBox="0 0 220 124" aria-hidden>
        {zones.map(([from, to, color]) => <path key={from} d={`M${point(from + (from ? 0.8 : 0), 94)}A94 94 0 0 1 ${point(to - (to < 100 ? 0.8 : 0), 94)}`} fill="none" stroke={color} strokeWidth={thickness} />)}
        <motion.g initial={{ rotate: -90 }} animate={{ rotate: value * 1.8 - 90 }} transition={{ type: 'spring', stiffness: 60, damping: 10 }} style={{ transformBox: 'view-box', transformOrigin: '110px 112px' }}><path d="M106 112L110 32L114 112Z" className="fill-foreground" /></motion.g>
        <circle cx="110" cy="112" r="8" className="fill-foreground" />
      </svg>
      <p className="mt-3 text-3xl font-semibold">{value}°</p><p className="text-muted-foreground">{zone[3]}</p>
    </figure>
  )
}

export const controls = {
  value: { type: 'range', label: 'Nilai', min: 0, max: 100, step: 1, default: 72 },
  thickness: { type: 'range', label: 'Ketebalan', min: 6, max: 30, step: 1, default: 18, unit: ' px' },
} satisfies Controls

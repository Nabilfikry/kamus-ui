import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

export default function CircularProgress({ thickness = 12, size = 180, color = '#f59e0b' }) {
  const [value, setValue] = useState(12)
  useEffect(() => { const id = setTimeout(() => setValue(value >= 100 ? 0 : Math.min(100, value + 4 + (value % 7))), value >= 100 ? 1500 : 420); return () => clearTimeout(id) }, [value])
  return (
    <div role="progressbar" aria-label="Mengunggah video" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} style={{ width: size, height: size }} className="relative grid place-items-center">
      <svg viewBox="0 0 120 120" aria-hidden className="absolute inset-0 -rotate-90" fill="none" strokeWidth={thickness}><circle cx="60" cy="60" r={60 - thickness / 2} stroke="var(--muted)" /><circle cx="60" cy="60" r={60 - thickness / 2} pathLength={100} stroke={color} strokeLinecap="round" strokeDasharray={`${value} 101`} className="transition-[stroke-dasharray] duration-400" opacity={value ? 1 : 0} /></svg>
      <span className="text-4xl font-semibold tracking-tight tabular-nums">{value}%</span>
    </div>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal', min: 2, max: 26, step: 1, default: 12, unit: ' px' },
  size: { type: 'range', label: 'Ukuran', min: 90, max: 280, step: 10, default: 180, unit: ' px' },
  color: { type: 'color', label: 'Warna', default: '#f59e0b' },
} satisfies Controls

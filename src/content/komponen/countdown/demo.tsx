import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

export default function Countdown({ minutes = 90 }) {
  const [target, setTarget] = useState(() => Date.now() + minutes * 60_000)
  const [now, setNow] = useState(Date.now)
  useEffect(() => setTarget(Date.now() + minutes * 60_000), [minutes])
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [])
  const seconds = Math.max(0, Math.round((target - now) / 1000))
  const parts = [
    ['Jam', Math.floor(seconds / 3600), 'bg-chart-1'],
    ['Menit', Math.floor(seconds / 60) % 60, 'bg-chart-5'],
    ['Detik', seconds % 60, 'bg-chart-4'],
  ] as const
  return (
    <div role="timer" className="flex gap-3 text-center">
      {parts.map(([label, value, color]) => (
        <div key={label} className="w-20 overflow-hidden rounded-xl border bg-card">
          <p className="pt-3 text-3xl font-semibold tabular-nums">{String(value).padStart(2, '0')}</p>
          <p className="pb-3 text-xs text-muted-foreground">{label}</p>
          <span className={`block h-1 ${color}`} />
        </div>
      ))}
    </div>
  )
}

export const controls = {
  minutes: { type: 'range', label: 'Menit', min: 1, max: 600, step: 1, default: 90 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'

const height = 40

function Wheel({ label, values, start, curve }: { label: string; values: string[]; start: number; curve: number }) {
  const [at, setAt] = useState(start)
  const ready = useRef(false)
  return (
    <div
      ref={(el) => { if (el && !ready.current) { ready.current = true; el.scrollTop = start * height } }}
      tabIndex={0}
      role="listbox"
      aria-label={label}
      onScroll={(e) => setAt(e.currentTarget.scrollTop / height)}
      style={{ perspective: 500 }}
      className="h-50 w-16 snap-y snap-mandatory overflow-y-auto py-20 text-center text-2xl font-medium tabular-nums [scrollbar-width:none]"
    >
      {values.map((value, i) => {
        const away = Math.max(-3, Math.min(3, i - at))
        return <div key={value} role="option" aria-selected={Math.round(at) === i} style={{ height, lineHeight: `${height}px`, opacity: 1 - Math.abs(away) * 0.3, transform: `rotateX(${-away * curve}deg)` }} className="snap-center">{value}</div>
      })}
    </div>
  )
}

const pad = (n: number) => String(n).padStart(2, '0')
const hours = Array.from({ length: 24 }, (_, i) => pad(i))
const minutes = Array.from({ length: 12 }, (_, i) => pad(i * 5))

export default function TimeWheel({ curve = 24 }) {
  return (
    <div className="relative flex items-center rounded-3xl border bg-card px-6">
      <span aria-hidden className="absolute inset-x-3 top-1/2 h-11 -translate-y-1/2 rounded-xl bg-chart-3/25" />
      <Wheel label="Jam" values={hours} start={6} curve={curve} />
      <span className="relative text-2xl">.</span>
      <Wheel label="Menit" values={minutes} start={6} curve={curve} />
    </div>
  )
}

export const controls = {
  curve: { type: 'range', label: 'Lengkungan', min: 0, max: 40, step: 2, default: 24, unit: ' °' },
} satisfies Controls

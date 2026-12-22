import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'

export default function Knob({ size = 150, sweep = 270 }) {
  const ref = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState(60)
  const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(n)))
  const start = -sweep / 2
  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Volume"
      aria-valuenow={value}
      style={{ width: size, height: size }}
      onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
      onPointerMove={(e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
        const box = ref.current!.getBoundingClientRect()
        const angle = (Math.atan2(e.clientX - box.left - size / 2, -(e.clientY - box.top - size / 2)) * 180) / Math.PI
        setValue(clamp(((angle - start) / sweep) * 100))
      }}
      onKeyDown={(e) => setValue(clamp(value + (e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 2 : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -2 : 0)))}
      className="relative cursor-grab touch-none rounded-full"
    >
      <svg viewBox="0 0 100 100" className="size-full" style={{ rotate: `${start - 90}deg` }}>
        <circle cx="50" cy="50" r="45" pathLength={360} strokeDasharray={`${sweep} 360`} className="fill-none stroke-muted" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="50" r="45" pathLength={360} strokeDasharray={`${(value / 100) * sweep} 360`} className="fill-none stroke-chart-3" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div className="absolute inset-[17%] rounded-full border bg-card shadow-lg" style={{ rotate: `${start + (value / 100) * sweep}deg` }}><span className="absolute top-2 left-1/2 h-4 w-1 -translate-x-1/2 rounded-full bg-chart-3" /></div>
      <span className="absolute inset-0 grid place-items-center text-2xl font-semibold tabular-nums">{value}</span>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran', min: 100, max: 220, step: 10, default: 150, unit: ' px' },
  sweep: { type: 'range', label: 'Rentang putar', min: 180, max: 330, step: 10, default: 270, unit: ' °' },
} satisfies Controls

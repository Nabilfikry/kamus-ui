import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const Scene = ({ sky, sun, hill, front }: Record<'sky' | 'sun' | 'hill' | 'front', string>) => (
  <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="size-full">
    <path fill={sky} d="M0 0h320v200H0z" />
    <circle cx="230" cy="62" r="26" fill={sun} />
    <path fill={hill} d="M0 140 90 70l70 60 60-40 100 70v60H0z" />
    <path fill={front} d="M0 165q80-40 160-5t160-10v50H0z" />
  </svg>
)

export default function ImageCompare({ start = 50 }) {
  const [at, setAt] = useState(start)
  return (
    <div className="relative aspect-8/5 w-full max-w-md overflow-hidden rounded-2xl has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
      <Scene sky="#1e1b4b" sun="#fde68a" hill="#312e81" front="#0f172a" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
        <Scene sky="#fcd9b6" sun="#f97316" hill="#0d9488" front="#14532d" />
      </div>
      <div aria-hidden className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-9 -translate-1/2 place-items-center rounded-full bg-white text-xs font-semibold text-black">‹ ›</span>
      </div>
      <input type="range" aria-label="Geser untuk membandingkan siang dan malam" value={at} onChange={(e) => setAt(Number(e.target.value))} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
    </div>
  )
}

export const controls = {
  start: { type: 'range', label: 'Posisi awal', min: 0, max: 100, step: 5, default: 50, unit: ' %' },
} satisfies Controls

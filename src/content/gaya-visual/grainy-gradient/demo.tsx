import type { Controls } from '@/lib/controls'
import { useId } from 'react'

export default function GrainyGradient({ grain = 0.5, from = '#ff7a59', to = '#5b4bff' }) {
  const id = useId()
  return (
    <div style={{ background: `linear-gradient(135deg, ${from}, ${to})` }} className="relative h-48 w-64 overflow-hidden rounded-2xl">
      <svg aria-hidden className="absolute inset-0 size-full mix-blend-overlay" style={{ opacity: grain }}>
        <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
      <p className="relative p-5 text-2xl font-semibold text-white">Edisi musim panas</p>
    </div>
  )
}

export const controls = {
  grain: { type: 'range', label: 'Butiran', min: 0, max: 1, step: 0.05, default: 0.5 },
  from: { type: 'color', label: 'Warna awal', default: '#ff7a59' },
  to: { type: 'color', label: 'Warna akhir', default: '#5b4bff' },
} satisfies Controls

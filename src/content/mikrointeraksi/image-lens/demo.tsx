import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const art = `radial-gradient(circle at 70% 25%, #fef08a 0 5%, transparent 5.5%), repeating-radial-gradient(circle at 25% 80%, #0f766e 0 2.5%, #14b8a6 2.6% 5%, transparent 5.1% 5.2%) 0 0 / 100% 100%,
  linear-gradient(#0c4a6e, #fb7185)`

export default function ImageLens({ zoom = 2.5, size = 130 }) {
  const [at, setAt] = useState<{ x: number; y: number } | null>({ x: 0.68, y: 0.3 })
  return (
    <div role="img" aria-label="Lukisan bukit dan bulan" onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); setAt({ x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height }) }} onPointerLeave={() => setAt(null)} style={{ background: art }} className="relative aspect-[4/3] w-full max-w-sm cursor-none touch-none overflow-hidden rounded-2xl">
      {at && <span style={{ width: size, height: size, left: `${at.x * 100}%`, top: `${at.y * 100}%` }} className="absolute -translate-1/2 overflow-hidden rounded-full border-4 border-white shadow-2xl"><span style={{ background: art, width: 384 * zoom, height: 288 * zoom, left: size / 2 - 4 - at.x * 384 * zoom, top: size / 2 - 4 - at.y * 288 * zoom }} className="absolute" /></span>}
    </div>
  )
}

export const controls = {
  zoom: { type: 'range', label: 'Perbesaran', min: 1.2, max: 6, step: 0.1, default: 2.5, unit: ' x' },
  size: { type: 'range', label: 'Ukuran lensa', min: 60, max: 220, step: 10, default: 130, unit: ' px' },
} satisfies Controls

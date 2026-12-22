import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function FlipCard({ duration = 0.6, axis = 'mendatar', perspective = 900 }) {
  const [flipped, setFlipped] = useState(false)
  const turn = axis === 'mendatar' ? 'rotateY(180deg)' : 'rotateX(180deg)'
  const face = 'absolute inset-0 grid place-content-center gap-2 rounded-3xl p-6 text-center backface-hidden'
  return (
    <button onClick={() => setFlipped(!flipped)} aria-pressed={flipped} style={{ perspective }} className="h-72 w-56">
      <span style={{ transitionDuration: `${duration}s`, transform: flipped ? turn : undefined }} className="relative block size-full transition-transform ease-in-out transform-3d">
        <span aria-hidden={flipped} className={`${face} bg-chart-3 text-black`}><span className="text-5xl font-semibold">木</span><span>Apa artinya?</span></span>
        <span aria-hidden={!flipped} style={{ transform: turn }} className={`${face} bg-[#0f766e] text-white`}><span className="text-4xl font-semibold">Pohon</span><span>dibaca ki</span></span>
      </span>
    </button>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 2, step: 0.1, default: 0.6, unit: ' detik' },
  axis: { type: 'select', label: 'Sumbu', options: ['mendatar', 'tegak'], default: 'mendatar' },
  perspective: { type: 'range', label: 'Perspektif', min: 300, max: 2000, step: 100, default: 900, unit: ' px' },
} satisfies Controls

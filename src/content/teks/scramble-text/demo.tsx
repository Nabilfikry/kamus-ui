import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

const text = 'AKSES DITERIMA'
const pool = '#%&@$?/<>*+=0123456789'

export default function ScrambleText({ speed = 40, steps = 3 }) {
  const [frame, setFrame] = useState(0)
  const locked = Math.floor(frame / steps)
  useEffect(() => {
    if (locked >= text.length) return
    const id = setTimeout(() => setFrame(frame + 1), speed)
    return () => clearTimeout(id)
  }, [frame, locked, speed])
  return (
    <button onClick={() => setFrame(0)} onPointerEnter={() => setFrame(0)} aria-label={text} className="font-mono text-3xl font-semibold tracking-wide whitespace-pre sm:text-4xl">
      <span aria-hidden>{[...text].map((char, i) => (i < locked || char === ' ' ? char : <span key={i} className="text-chart-6">{pool[(frame * 7 + i * 13) % pool.length]}</span>))}</span>
    </button>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 15, max: 150, step: 5, default: 40, unit: ' ms' },
  steps: { type: 'range', label: 'Acakan per huruf', min: 1, max: 10, step: 1, default: 3 },
} satisfies Controls

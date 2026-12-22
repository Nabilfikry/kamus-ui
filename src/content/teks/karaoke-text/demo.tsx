import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

const words = ['Pelan', 'pelan', 'saja', 'jalannya', 'masih', 'panjang', 'dan', 'indah']

export default function KaraokeText({ pace = 420, zoom = 1.12 }) {
  const [at, setAt] = useState(0)
  useEffect(() => { const id = setTimeout(() => setAt((at + 1) % (words.length + 3)), pace); return () => clearTimeout(id) }, [at, pace])
  return (
    <p className="flex max-w-sm flex-wrap justify-center gap-x-4 gap-y-2 text-4xl font-extrabold tracking-tight">
      {words.map((word, i) => <span key={i} style={{ scale: i === at ? zoom : 1 }} className={`transition duration-150 ${i === at ? 'text-chart-3' : i < at ? 'text-foreground' : 'text-muted-foreground/50'}`}>{word}</span>)}
    </p>
  )
}

export const controls = {
  pace: { type: 'range', label: 'Tempo', min: 120, max: 1200, step: 20, default: 420, unit: ' ms' },
  zoom: { type: 'range', label: 'Perbesaran kata', min: 1, max: 1.5, step: 0.02, default: 1.12 },
} satisfies Controls

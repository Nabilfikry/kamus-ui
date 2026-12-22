import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function AutosizeTextarea({ max = 140, rows = 2 }) {
  const [text, setText] = useState('')
  const left = max - text.length
  return (
    <div className="w-full max-w-80 text-sm">
      <label htmlFor="ulasan" className="font-medium">Ulasan</label>
      <textarea
        id="ulasan"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-describedby="sisa"
        style={{ minHeight: rows * 24 + 24 }}
        className="mt-1.5 block max-h-56 w-full resize-none rounded-xl border border-input bg-background p-3 text-base leading-6 outline-none [field-sizing:content] focus:border-ring focus:ring-2 focus:ring-ring/40"
      />
      <p id="sisa" className="mt-1.5 flex items-center justify-end gap-2 text-muted-foreground tabular-nums">
        <span className={`h-1 rounded-full transition-all ${left < 0 ? 'bg-chart-4' : left < 20 ? 'bg-chart-3' : 'bg-chart-2'}`} style={{ width: Math.min(100, (text.length / max) * 100) }} />
        {left < 0 ? `Lebih ${-left} karakter` : `Sisa ${left}`}
      </p>
    </div>
  )
}

export const controls = {
  max: { type: 'range', label: 'Batas karakter', min: 20, max: 300, step: 10, default: 140 },
  rows: { type: 'range', label: 'Baris awal', min: 1, max: 6, step: 1, default: 2 },
} satisfies Controls

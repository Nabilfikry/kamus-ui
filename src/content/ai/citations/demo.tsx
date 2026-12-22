import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const parts = [
  { text: 'Kopi arabika tumbuh paling baik di ketinggian 1.000 meter ke atas.', source: 'Panduan Kebun, hlm. 12', color: 'var(--chart-2)' },
  { text: 'Suhu seduh yang umum berada di antara 90 dan 96 derajat.', source: 'Catatan Barista, bab 3', color: 'var(--chart-3)' },
]

export default function Citations({ highlight = 22 }) {
  const [active, setActive] = useState(0)
  return (
    <div className="w-full max-w-sm">
      <p className="text-lg leading-8">
        {parts.map(({ text, source, color }, i) => (
          <span key={text}>
            <span style={active === i ? { background: `color-mix(in oklab, ${color} ${highlight}%, transparent)` } : undefined} className="rounded-sm box-decoration-clone transition-colors">{text}</span>
            <button aria-label={`Sumber ${i + 1}: ${source}`} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} style={{ borderColor: color }} className="mx-1 inline-grid size-5.5 -translate-y-1 place-items-center rounded-md border text-xs font-medium">{i + 1}</button>{' '}
          </span>
        ))}
      </p>
      <ul className="mt-5 space-y-2 text-sm">
        {parts.map(({ source, color }, i) => <li key={source} style={{ borderLeftColor: color }} className={`rounded-r-lg border-l-4 px-3 py-2 transition-colors ${active === i ? 'bg-card' : 'text-muted-foreground'}`}>{i + 1}. {source}</li>)}
      </ul>
    </div>
  )
}

export const controls = {
  highlight: { type: 'range', label: 'Kuat sorotan', min: 0, max: 50, step: 2, default: 22, unit: ' %' },
} satisfies Controls

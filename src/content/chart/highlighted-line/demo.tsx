import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { line } from 'd3-shape'

const names = ['Aceh', 'Bali', 'Jambi', 'Jawa', 'Papua', 'Riau', 'Sulawesi']
const series = names.map((_, s) => Array.from({ length: 10 }, (_, i) => 30 + 12 * Math.sin(s * 2.1 + i * 0.7) + ((s * 7) % 5) * 6 + i * ((s % 3) - 0.6) * 2.4))
const path = line<number>().x((_, i) => 12 + i * 34).y((v) => 200 - v * 2)

export default function HighlightedLine({ faded = 0.45 }) {
  const [active, setActive] = useState(1)
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-2 font-medium">Kunjungan {names[active]} dibanding wilayah lain</figcaption>
      <svg viewBox="0 0 400 210" role="img" aria-label={`Garis ${names[active]} disorot`}>
        {series.map((values, i) => i !== active && <path key={i} d={path(values)!} onPointerEnter={() => setActive(i)} fill="none" stroke="var(--muted-foreground)" opacity={faded} strokeWidth="1.5" />)}
        <path d={path(series[active])!} fill="none" stroke="var(--chart-3)" strokeWidth="3" strokeLinejoin="round" />
        <text x="326" y={204 - series[active][9] * 2} fontSize="13" fontWeight="500" className="fill-foreground">{names[active]}</text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-1.5">{names.map((name, i) => <button key={name} aria-pressed={i === active} onClick={() => setActive(i)} className={`rounded-full px-3 py-1.5 ${i === active ? 'bg-chart-3/30' : 'bg-muted'}`}>{name}</button>)}</div>
    </figure>
  )
}

export const controls = {
  faded: { type: 'range', label: 'Garis lain', min: 0.1, max: 1, step: 0.05, default: 0.45 },
} satisfies Controls

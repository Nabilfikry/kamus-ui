import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const people = ['Ayu', 'Bima', 'Citra', 'Dimas', 'Eka', 'Fajar', 'Gita']
const links = [[0, 1, 4], [0, 3, 2], [1, 2, 6], [2, 5, 3], [3, 4, 5], [1, 6, 2], [4, 6, 4], [0, 6, 1]]

export default function ArcDiagram({ flatness = 0.9, scale = 1.3 }) {
  const [active, setActive] = useState(1)
  const x = (i: number) => 25 + i * 58
  const mine = links.filter(([a, b]) => a === active || b === active)
  return (
    <figure className="w-full max-w-md">
      <Head title={`${people[active]} sering bekerja dengan`} info={mine.map(([a, b]) => people[a === active ? b : a]).join(', ')} />
      <svg viewBox="0 0 400 220" role="group" aria-label="Kerja sama tujuh orang" fontSize="13">
        {links.map(([a, b, n], i) => { const r = (x(b) - x(a)) / 2, on = a === active || b === active; return <path key={i} d={`M${x(a)} 180A${r} ${r * flatness} 0 0 1 ${x(b)} 180`} fill="none" stroke={on ? 'var(--chart-4)' : 'var(--muted-foreground)'} strokeWidth={n * scale} opacity={on ? 0.9 : 0.25} className="transition-opacity" /> })}
        {people.map((name, i) => <g key={name} aria-label={name} {...hit(() => setActive(i))} transform={`translate(${x(i)} 180)`} className="outline-none"><rect x="-28" y="-20" width="56" height="60" fill="transparent" /><circle r={i === active ? 10 : 7} fill={mine.some(([a, b]) => a === i || b === i) ? 'var(--chart-4)' : 'var(--muted-foreground)'} stroke="var(--background)" strokeWidth="2" /><text y="30" textAnchor="middle" className="fill-foreground">{name}</text></g>)}
      </svg>
    </figure>
  )
}

export const controls = {
  flatness: { type: 'range', label: 'Tinggi busur', min: 0.3, max: 0.95, step: 0.05, default: 0.9 },
  scale: { type: 'range', label: 'Skala tebal', min: 0.4, max: 3, step: 0.1, default: 1.3 },
} satisfies Controls

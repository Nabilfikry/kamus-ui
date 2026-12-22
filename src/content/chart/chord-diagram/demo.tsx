import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { chord, ribbon, type Chord } from 'd3-chord'
import { arc } from 'd3-shape'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const cities = ['Bandung', 'Jakarta', 'Solo', 'Malang']
const moves = [[0, 58, 12, 9], [44, 0, 26, 31], [10, 38, 0, 14], [8, 29, 17, 0]]

export default function ChordDiagram({ gap = 5, thickness = 12 }) {
  const [active, setActive] = useState(1)
  const chords = chord().padAngle(gap / 100)(moves)
  const outer = 108, inner = outer - thickness
  const ring = arc<(typeof chords.groups)[number]>().innerRadius(inner).outerRadius(outer)
  const band = ribbon<Chord, Chord['source']>().radius(inner - 3)
  const out = moves[active].reduce((a, b) => a + b), into = moves.reduce((s, row) => s + row[active], 0)
  return (
    <figure className="w-full max-w-72">
      <Head title={cities[active]} info={`${out} ribu keluar, ${into} ribu masuk`} />
      <svg viewBox="-140 -122 280 244" role="group" aria-label="Perpindahan empat kota" fontSize="11">
        {chords.map((c, i) => <path key={i} d={band(c) as unknown as string} fill={`var(--chart-${c.source.index + 1})`} opacity={c.source.index === active || c.target.index === active ? 0.8 : 0.12} className="transition-opacity" />)}
        {chords.groups.map((g) => { const a = (g.startAngle + g.endAngle) / 2; return <g key={g.index} aria-label={cities[g.index]} {...hit(() => setActive(g.index))} className="outline-none"><path d={ring(g)!} fill={`var(--chart-${g.index + 1})`} /><text x={Math.sin(a) * 115} y={-Math.cos(a) * 116 + 4} textAnchor={Math.abs(Math.sin(a)) < 0.3 ? 'middle' : a > Math.PI ? 'end' : 'start'} className="fill-foreground font-medium">{cities[g.index].slice(0, 3)}</text></g> })}
      </svg>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Celah', min: 0, max: 20, step: 1, default: 5 },
  thickness: { type: 'range', label: 'Tebal cincin', min: 4, max: 26, step: 1, default: 12, unit: ' px' },
} satisfies Controls

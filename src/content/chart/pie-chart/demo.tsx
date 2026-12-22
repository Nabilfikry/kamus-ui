import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { arc, pie } from 'd3-shape'

const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const data = [['Makanan', 46], ['Minuman', 28], ['Kue', 16], ['Lainnya', 10]] as const
const slices = pie<(typeof data)[number]>().value((d) => d[1]).sort(null)([...data])

export default function Donut({ hole = 62, gap = 2, radius = 4 }) {
  const [active, setActive] = useState(0)
  const [name, value] = data[active]
  return (
    <figure className="flex w-full max-w-md flex-wrap items-center justify-center gap-6 text-sm">
      <svg viewBox="-105 -105 210 210" role="group" aria-label="Porsi penjualan" className="size-52">
        {slices.map((slice, i) => (
          <path key={i} aria-label={`${data[i][0]} ${data[i][1]}%`} {...hit(() => setActive(i))} d={arc<typeof slice>().innerRadius(hole).outerRadius(i === active ? 103 : 97).padAngle(gap / 100).cornerRadius(radius)(slice)!} fill={`var(--chart-${i + 1})`} className="outline-none" />
        ))}
        {hole > 40 && <text textAnchor="middle" y="4" className="fill-foreground text-3xl font-semibold">{value}%</text>}
        {hole > 40 && <text textAnchor="middle" y="24" className="fill-muted-foreground text-xs">{name}</text>}
      </svg>
      <ul className="space-y-2">{data.map(([label, n], i) => <li key={label} className={`flex items-center gap-2.5 ${i === active ? 'font-medium' : ''}`}><span style={{ background: `var(--chart-${i + 1})` }} className="size-2.5 rounded-full" />{label}<span className="ml-auto pl-5 text-muted-foreground tabular-nums">{n}%</span></li>)}</ul>
    </figure>
  )
}

export const controls = {
  hole: { type: 'range', label: 'Lubang tengah', min: 0, max: 86, step: 2, default: 62, unit: ' px' },
  gap: { type: 'range', label: 'Celah', min: 0, max: 10, step: 1, default: 2 },
  radius: { type: 'range', label: 'Radius sudut', min: 0, max: 14, step: 1, default: 4, unit: ' px' },
} satisfies Controls

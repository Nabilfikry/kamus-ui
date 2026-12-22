import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { curveBumpX, line } from 'd3-shape'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const teams = [['Elang', [3, 2, 2, 1, 1, 1]], ['Rusa', [1, 1, 3, 3, 2, 3]], ['Penyu', [4, 4, 1, 2, 3, 2]], ['Lebah', [2, 3, 4, 4, 5, 4]], ['Tapir', [5, 5, 5, 5, 4, 5]]] as const
const path = line<number>().x((_, i) => 20 + i * 58).y((rank) => rank * 40 - 20).curve(curveBumpX)

export default function BumpChart({ thickness = 7, faded = 0.35 }) {
  const [active, setActive] = useState(0)
  const [name, ranks] = teams[active]
  return (
    <figure className="w-full max-w-md">
      <Head title="Klasemen enam pekan" info={`${name}: mulai di posisi ${ranks[0]}, kini di posisi ${ranks[5]}`} />
      <svg viewBox="0 0 380 205" role="group" aria-label="Peringkat lima tim" fontSize="13">
        {teams.map(([team, values], i) => (
          <g key={team} aria-label={`${team} kini posisi ${values[5]}`} {...hit(() => setActive(i))} opacity={i === active ? 1 : faded} className="outline-none transition-opacity">
            <path d={path([...values])!} fill="none" stroke={`var(--chart-${i + 1})`} strokeWidth={thickness} strokeLinecap="round" />
            {values.map((rank, w) => <circle key={w} cx={20 + w * 58} cy={rank * 40 - 20} r={thickness * 0.75 + 3} fill={`var(--chart-${i + 1})`} stroke="var(--background)" strokeWidth="2" />)}
            <text x="328" y={values[5] * 40 - 15} className="fill-foreground font-medium">{team}</text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal garis', min: 2, max: 14, step: 1, default: 7, unit: ' px' },
  faded: { type: 'range', label: 'Pudar yang lain', min: 0.1, max: 1, step: 0.05, default: 0.35 },
} satisfies Controls

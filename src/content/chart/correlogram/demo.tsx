import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const names = ['Harga', 'Rasa', 'Jarak', 'Ulasan', 'Antre']
const r = [[1, 0.42, 0.1, 0.35, -0.3], [0.42, 1, -0.05, 0.86, 0.6], [0.1, -0.05, 1, -0.44, -0.72], [0.35, 0.86, -0.44, 1, 0.58], [-0.3, 0.6, -0.72, 0.58, 1]]

export default function Correlogram({ numbers = false }) {
  const [[a, b], setActive] = useState([1, 3])
  return (
    <figure className="w-full max-w-sm">
      <Head title={`${names[a]} dan ${names[b]}: ${r[a][b] > 0 ? '+' : ''}${r[a][b]}`} info={Math.abs(r[a][b]) > 0.7 ? 'Hubungan kuat' : Math.abs(r[a][b]) > 0.4 ? 'Hubungan sedang' : 'Hubungan lemah'} />
      <svg viewBox="0 0 300 262" role="group" aria-label="Hubungan lima ukuran" fontSize="12">
        {names.map((name, i) => <g key={name} className="fill-muted-foreground"><text x="0" y={26 + i * 48}>{name}</text><text x={74 + i * 48} y="258" textAnchor="middle">{name}</text></g>)}
        {r.flatMap((row, i) => row.map((v, j) => (
          <g key={`${i}${j}`} aria-label={`${names[i]} dan ${names[j]} ${v}`} {...hit(() => setActive([i, j]))} transform={`translate(${74 + j * 48} ${22 + i * 48})`} className="outline-none">
            <rect x="-23" y="-23" width="46" height="46" rx="6" fill="var(--muted)" opacity={i === a && j === b ? 1 : 0.4} /><circle r={Math.sqrt(Math.abs(v)) * 20} fill={`color-mix(in oklab, ${v > 0 ? 'var(--chart-2)' : 'var(--chart-4)'} ${20 + Math.abs(v) * 80}%, var(--muted-foreground))`} />
            {numbers && <text y="4" textAnchor="middle" fontSize="11" className="fill-white">{v}</text>}
          </g>
        )))}
      </svg>
      <figcaption className="mt-1 flex gap-4 text-xs"><span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-chart-2" />Searah</span><span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-chart-4" />Berlawanan</span></figcaption>
    </figure>
  )
}

export const controls = {
  numbers: { type: 'toggle', label: 'Tampilkan angka', default: false },
} satisfies Controls

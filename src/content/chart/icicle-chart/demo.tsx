import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { hierarchy, partition } from 'd3-hierarchy'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
type Node = { name: string; ms?: number; children?: Node[] }
const data: Node = { name: 'muat halaman', children: [
  { name: 'unduh', children: [{ name: 'gambar', ms: 190 }, { name: 'font', ms: 70 }] },
  { name: 'jalankan', children: [{ name: 'render', children: [{ name: 'tabel', ms: 210 }, { name: 'menu', ms: 60 }] }, { name: 'hitung', ms: 90 }] },
  { name: 'gambar layar', ms: 80 },
] }
const root = partition<Node>().size([400, 4])(hierarchy(data).sum((d) => d.ms ?? 0))

export default function Icicle({ height = 40, gap = 2 }) {
  const [info, setInfo] = useState('Total 700 milidetik')
  return (
    <figure className="w-full max-w-md">
      <Head title="Waktu muat halaman" info={info} />
      <svg viewBox={`0 0 400 ${height * 4}`} role="group" aria-label="Rincian waktu muat" fontSize="12">
        {root.descendants().map((node) => {
          const w = node.x1 - node.x0, heavy = node.value! / 700
          return (
            <g key={node.data.name + node.depth} aria-label={`${node.data.name} ${node.value} milidetik`} {...hit(() => setInfo(`${node.data.name}: ${node.value} ms, ${Math.round(heavy * 100)}% dari total`))} transform={`translate(${node.x0} ${node.depth * height})`} className="outline-none">
              <rect width={Math.max(0, w - gap)} height={height - gap} rx="4" fill={`color-mix(in oklab, var(--chart-3) ${30 + heavy * 70}%, var(--muted))`} className="hover:brightness-125" />
              {w > node.data.name.length * 7 + 12 && <text x="8" y={height / 2 + 3} className="pointer-events-none fill-foreground">{node.data.name}</text>}
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi baris', min: 24, max: 60, step: 2, default: 40, unit: ' px' },
  gap: { type: 'range', label: 'Celah', min: 0, max: 6, step: 1, default: 2, unit: ' px' },
} satisfies Controls

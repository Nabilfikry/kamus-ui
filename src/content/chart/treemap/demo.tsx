import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { hierarchy, treemap, treemapSquarify } from 'd3-hierarchy'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
type Node = { name: string; value?: number; children?: Node[] }
const data: Node = { name: 'Semua', children: [
  { name: 'Foto', children: [{ name: 'Liburan', value: 34 }, { name: 'Keluarga', value: 22 }, { name: 'Layar', value: 9 }] },
  { name: 'Video', children: [{ name: 'Kelas', value: 28 }, { name: 'Klip', value: 15 }] },
  { name: 'Aplikasi', children: [{ name: 'Desain', value: 18 }, { name: 'Kode', value: 12 }, { name: 'Musik', value: 6 }] },
] }
const color: Record<string, number> = { Foto: 3, Video: 4, Aplikasi: 5 }

export default function Treemap({ gap = 3, radius = 5 }) {
  const [info, setInfo] = useState('144 GB terpakai')
  const root = treemap<Node>().size([400, 230]).paddingInner(gap).tile(treemapSquarify)(hierarchy(data).sum((d) => d.value ?? 0).sort((a, b) => b.value! - a.value!))
  return (
    <figure className="w-full max-w-md">
      <Head title="Isi penyimpanan" info={info} />
      <svg viewBox="0 0 400 230" role="group" aria-label="Isi penyimpanan menurut folder" fontSize="12">
        {root.leaves().map((leaf) => {
          const group = leaf.parent!.data.name, text = `${group}, ${leaf.data.name}: ${leaf.value} GB`
          return (
            <g key={leaf.data.name} aria-label={text} {...hit(() => setInfo(text))} transform={`translate(${leaf.x0} ${leaf.y0})`} className="outline-none">
              <rect width={leaf.x1 - leaf.x0} height={leaf.y1 - leaf.y0} rx={radius} fill={`color-mix(in oklab, var(--chart-${color[group]}) 88%, black)`} className="hover:brightness-125" />
              {leaf.x1 - leaf.x0 > 54 && <text x="9" y="19" className="pointer-events-none fill-white font-medium">{leaf.data.name}</text>}
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-2 flex gap-4 text-sm">{Object.entries(color).map(([name, n]) => <span key={name} className="flex items-center gap-2"><span style={{ background: `var(--chart-${n})` }} className="size-2.5 rounded-sm" />{name}</span>)}</figcaption>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Celah', min: 0, max: 12, step: 1, default: 3, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 16, step: 1, default: 5, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { hierarchy, pack } from 'd3-hierarchy'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
type Node = { name: string; value?: number; children?: Node[] }
const make = (name: string, values: number[]): Node => ({ name, children: values.map((value, i) => ({ name: `${name} ${i + 1}`, value })) })
const data: Node = { name: 'Kota', children: [make('Kuliner', [30, 22, 14, 9, 6]), make('Mode', [18, 12, 8]), make('Jasa', [16, 10, 7, 5]), make('Seni', [9, 6])] }

export default function CirclePacking({ padding = 4 }) {
  const [info, setInfo] = useState('14 usaha dalam 4 bidang')
  const root = pack<Node>().size([280, 280]).padding(padding)(hierarchy(data).sum((d) => d.value ?? 0).sort((a, b) => b.value! - a.value!))
  return (
    <figure className="w-full max-w-72">
      <Head title="Usaha kecil di kota" info={info} />
      <svg viewBox="0 0 280 280" role="group" aria-label="Usaha menurut bidang" fontSize="12">
        {root.descendants().slice(1).map((node) => {
          const group = root.children!.indexOf(node.ancestors().at(-2)!), leaf = !node.children
          return <circle key={node.data.name} aria-label={`${node.data.name} ${node.value}`} {...hit(() => setInfo(`${node.data.name}: ${node.value} pekerja`))} cx={node.x} cy={node.y} r={node.r} fill={`var(--chart-${group + 2})`} fillOpacity={leaf ? 1 : 0.2} className="outline-none hover:brightness-125" />
        })}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">{root.children!.map((node, i) => <span key={node.data.name} className="flex items-center gap-2"><span style={{ background: `var(--chart-${i + 2})` }} className="size-2.5 rounded-full" />{node.data.name}</span>)}</figcaption>
    </figure>
  )
}

export const controls = {
  padding: { type: 'range', label: 'Jarak', min: 0, max: 14, step: 1, default: 4, unit: ' px' },
} satisfies Controls

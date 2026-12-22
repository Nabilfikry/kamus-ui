import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { hierarchy, partition, type HierarchyRectangularNode } from 'd3-hierarchy'
import { arc } from 'd3-shape'

type Node = { name: string; value?: number; children?: Node[] }
const data: Node = { name: 'Sehari', children: [
  { name: 'Kerja', children: [{ name: 'Desain', value: 4 }, { name: 'Rapat', value: 2 }, { name: 'Email', value: 1.5 }] },
  { name: 'Rumah', children: [{ name: 'Masak', value: 1.5 }, { name: 'Keluarga', value: 3 }] },
  { name: 'Diri', children: [{ name: 'Tidur', value: 7.5 }, { name: 'Olahraga', value: 1 }, { name: 'Baca', value: 1.5 }] },
] }
const root = partition<Node>().size([Math.PI * 2, 3])(hierarchy(data).sum((d) => d.value ?? 0))

export default function Sunburst({ hole = 0.75, gap = 1 }) {
  const [active, setActive] = useState(root as HierarchyRectangularNode<Node>)
  const scale = 118 / (2 + hole)
  const r = (depth: number) => (depth - 1 + hole) * scale
  const shape = arc<HierarchyRectangularNode<Node>>().startAngle((d) => d.x0).endAngle((d) => d.x1).padAngle(gap / 100).padRadius(100).innerRadius((d) => r(d.depth)).outerRadius((d) => r(d.depth + 1) - gap).cornerRadius(3)
  const path = active.ancestors()
  return (
    <figure onPointerLeave={() => setActive(root as HierarchyRectangularNode<Node>)} className="w-full max-w-72 text-center text-sm">
      <svg viewBox="-120 -120 240 240" role="group" aria-label="Pembagian waktu sehari">
        {root.descendants().slice(1).map((node) => {
          const top = node.ancestors().at(-2)!, on = active === root || path.includes(node)
          return <path key={node.data.name} aria-label={`${node.data.name} ${node.value} jam`} tabIndex={0} onPointerEnter={() => setActive(node)} onFocus={() => setActive(node)} d={shape(node)!} fill={`color-mix(in oklab, var(--chart-${root.children!.indexOf(top) + 3}) ${node.depth === 1 ? 100 : 70}%, var(--background))`} opacity={on ? 1 : 0.35} className="outline-none transition-opacity" />
        })}
        <text y="2" textAnchor="middle" fontSize="17" className="fill-foreground font-semibold">{active.value} jam</text><text y="17" textAnchor="middle" fontSize="10" className="fill-muted-foreground">{active.data.name}</text>
      </svg>
      <p aria-live="polite" className="mt-3 text-muted-foreground">{path.map((n) => n.data.name).reverse().join(' › ')}</p>
    </figure>
  )
}

export const controls = {
  hole: { type: 'range', label: 'Lubang tengah', min: 0.3, max: 2, step: 0.05, default: 0.75 },
  gap: { type: 'range', label: 'Celah', min: 0, max: 5, step: 0.5, default: 1 },
} satisfies Controls

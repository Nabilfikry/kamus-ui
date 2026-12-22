import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { sankey, sankeyLinkHorizontal } from 'd3-sankey'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
type N = { name: string }
type L = { source: number; target: number; value: number }
const names = ['Gaji', 'Usaha', 'Belanja', 'Tabungan', 'Rumah', 'Makan', 'Transpor']
const flows = [[0, 2, 60], [0, 3, 25], [1, 2, 20], [1, 3, 15], [2, 4, 35], [2, 5, 30], [2, 6, 15]]

export default function Sankey({ gap = 18, opacity = 45 }) {
  const [active, setActive] = useState<number | null>(null)
  const { nodes, links } = sankey<N, L>().nodeWidth(12).nodePadding(gap).extent([[2, 6], [398, 224]])({ nodes: names.map((name) => ({ name })), links: flows.map(([source, target, value]) => ({ source, target, value })) })
  const flow = active === null ? null : links[active]
  const name = (n: unknown) => (n as N).name
  return (
    <figure className="w-full max-w-md">
      <Head title="Ke mana uang bulanan pergi" info={flow ? `${name(flow.source)} ke ${name(flow.target)}: ${flow.value}%` : 'Sentuh salah satu aliran'} />
      <svg viewBox="0 0 400 230" role="group" aria-label="Aliran uang" fontSize="12">
        {links.map((link, i) => <path key={i} aria-label={`${name(link.source)} ke ${name(link.target)} ${link.value} persen`} {...hit(() => setActive(i))} d={sankeyLinkHorizontal()(link as never)!} fill="none" stroke={`var(--chart-${[3, 5, 2][(link.source as { index: number }).index]})`} strokeWidth={link.width} opacity={i === active ? 0.9 : opacity / 100} className="outline-none transition-opacity" />)}
        {nodes.map((node) => <g key={node.name}><rect x={node.x0} y={node.y0} width="12" height={node.y1! - node.y0!} rx="2" className="fill-foreground" /><text x={node.x0! > 200 ? node.x0! - 7 : node.x1! + 7} y={(node.y0! + node.y1!) / 2 + 4} textAnchor={node.x0! > 200 ? 'end' : 'start'} className="pointer-events-none fill-foreground font-medium">{node.name}</text></g>)}
      </svg>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak simpul', min: 6, max: 40, step: 2, default: 18, unit: ' px' },
  opacity: { type: 'range', label: 'Kepekatan', min: 15, max: 90, step: 5, default: 45, unit: ' %' },
} satisfies Controls

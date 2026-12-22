import type { Controls } from '@/lib/controls'
import { useEffect, useRef, useState } from 'react'
import { forceCenter, forceLink, forceManyBody, forceSimulation, type Simulation } from 'd3-force'

type Dot = { id: number; group: number; x?: number; y?: number; fx?: number | null; fy?: number | null }
type Link = { source: number | Dot; target: number | Dot }
const make = () => ({
  nodes: Array.from({ length: 26 }, (_, id): Dot => ({ id, group: id % 4 })),
  links: Array.from({ length: 25 }, (_, i): Link => ({ source: i + 1, target: i < 4 ? 0 : ((i * 5) % 4) + (i % 4 === 0 ? 4 : 0) })),
})

export default function NetworkGraph({ repel = 60, distance = 28 }) {
  const svg = useRef<SVGSVGElement>(null)
  const sim = useRef<Simulation<Dot, Link>>(null)
  const [{ nodes, links }] = useState(make)
  const [, redraw] = useState(0)
  useEffect(() => {
    const s = forceSimulation(nodes).force('charge', forceManyBody().strength(-repel)).force('link', forceLink<Dot, Link>(links).distance(distance)).force('center', forceCenter(200, 125).strength(1)).on('tick', () => redraw((n) => n + 1))
    sim.current = s
    return () => { s.stop() }
  }, [nodes, links, repel, distance])
  const move = (e: React.PointerEvent<SVGCircleElement>, node: Dot) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse())
    node.fx = p.x; node.fy = p.y
  }
  const release = (node: Dot) => { node.fx = node.fy = null; sim.current?.alphaTarget(0) }
  return (
    <svg ref={svg} viewBox="0 0 400 250" role="img" aria-label="26 simpul dalam empat kelompok" className="w-full max-w-md touch-none">
      {links.map((l, i) => { const a = l.source as Dot, b = l.target as Dot; return <path key={i} d={`M${a.x ?? 0} ${a.y ?? 0}L${b.x ?? 0} ${b.y ?? 0}`} stroke="var(--input)" strokeWidth="1.5" /> })}
      {nodes.map((node) => <circle key={node.id} cx={node.x} cy={node.y} r={node.id < 5 ? 11 : 7} fill={`var(--chart-${node.group + 2})`} stroke="var(--background)" strokeWidth="2" className="cursor-grab" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); sim.current?.alphaTarget(0.3).restart() }} onPointerMove={(e) => move(e, node)} onPointerUp={() => release(node)} onPointerCancel={() => release(node)} />)}
    </svg>
  )
}

export const controls = {
  repel: { type: 'range', label: 'Daya tolak', min: 10, max: 200, step: 10, default: 60 },
  distance: { type: 'range', label: 'Panjang garis', min: 10, max: 70, step: 2, default: 28, unit: ' px' },
} satisfies Controls

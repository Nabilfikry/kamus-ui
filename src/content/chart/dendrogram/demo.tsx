import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { hierarchy, tree } from 'd3-hierarchy'
import { linkHorizontal } from 'd3-shape'
import { AnimatePresence, motion } from 'motion/react'

type Node = { name: string; children?: Node[] }
const data: Node = { name: 'Minuman', children: [{ name: 'Kopi', children: [{ name: 'Espreso' }, { name: 'Tubruk' }, { name: 'Dingin' }] }, { name: 'Teh', children: [{ name: 'Hijau' }, { name: 'Melati' }] }, { name: 'Susu', children: [{ name: 'Cokelat' }, { name: 'Jahe' }] }] }
const link = linkHorizontal<unknown, { x: number; y: number }>().x((d) => d.y).y((d) => d.x)

export default function TreeDiagram({ height = 240 }) {
  const [closed, setClosed] = useState(['Susu'])
  const root = tree<Node>().size([height - 20, 250])(hierarchy(data, (d) => (closed.includes(d.name) ? undefined : d.children)))
  return (
    <svg viewBox={`-8 -10 400 ${height}`} role="tree" aria-label="Jenis minuman" fontSize="13" className="w-full max-w-md">
      <AnimatePresence>
        {root.links().map(({ source, target }) => <motion.path key={target.data.name} initial={{ opacity: 0 }} animate={{ opacity: 1, d: link({ source, target } as never)! }} exit={{ opacity: 0 }} fill="none" stroke={`var(--chart-${['Kopi', 'Teh', 'Susu'].indexOf(target.ancestors().at(-2)!.data.name) + 2})`} strokeWidth="2" />)}
        {root.descendants().map((node) => {
          const { name, children } = node.data, open = !closed.includes(name), can = !!children && node.depth > 0
          const toggle = () => can && setClosed(open ? [...closed, name] : closed.filter((c) => c !== name))
          return (
            <motion.g key={name} role="treeitem" aria-expanded={can ? open : undefined} aria-selected={false} tabIndex={can ? 0 : undefined} onClick={toggle} onKeyDown={(e) => e.key === 'Enter' && toggle()} initial={{ opacity: 0, x: node.parent?.y ?? 0, y: node.parent?.x ?? 0 }} animate={{ opacity: 1, x: node.y, y: node.x }} exit={{ opacity: 0 }} className={can ? 'cursor-pointer' : ''}>
              <circle r="6" fill={can && !open ? 'var(--foreground)' : 'var(--background)'} stroke="var(--foreground)" strokeWidth="2" /><text x={12} y={node.depth === 0 ? -10 : 4.5} className="fill-foreground" paintOrder="stroke" stroke="var(--background)" strokeWidth="5">{name}{can && !open && ` +${children.length}`}</text>
            </motion.g>
          )
        })}
      </AnimatePresence>
    </svg>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi', min: 180, max: 320, step: 10, default: 240, unit: ' px' },
} satisfies Controls

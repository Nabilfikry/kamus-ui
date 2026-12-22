import type { Controls } from '@/lib/controls'
import { File, Folder } from 'lucide-react'

type Node = { name: string; children?: Node[] }
const tree: Node[] = [
  { name: 'src', children: [
    { name: 'komponen', children: [{ name: 'kartu.tsx' }, { name: 'tombol.tsx' }] },
    { name: 'gaya', children: [{ name: 'warna.css' }] },
    { name: 'app.tsx' },
  ] },
  { name: 'package.json' },
]

function Branch({ nodes, indent, depth = 0 }: { nodes: Node[]; indent: number; depth?: number }) {
  return (
    <ul style={{ paddingLeft: depth ? indent : 0 }}>
      {nodes.map((node) => (
        <li key={node.name}>
          {node.children ? (
            <details open={depth < 1} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-1 hover:bg-muted [&::-webkit-details-marker]:hidden">
                <Folder className="size-4 fill-chart-3/30 text-chart-3" /> {node.name}
              </summary>
              <Branch nodes={node.children} indent={indent} depth={depth + 1} />
            </details>
          ) : (
            <span className="flex items-center gap-2 px-2 py-1 text-muted-foreground"><File className="size-4 text-chart-1" /> {node.name}</span>
          )}
        </li>
      ))}
    </ul>
  )
}

export default function TreeView({ indent = 18 }) {
  return (
    <div className="w-60 rounded-2xl border bg-card p-3 font-mono text-[0.8125rem]">
      <Branch nodes={tree} indent={indent} />
    </div>
  )
}

export const controls = {
  indent: { type: 'range', label: 'Lekukan', min: 8, max: 36, step: 2, default: 18, unit: ' px' },
} satisfies Controls

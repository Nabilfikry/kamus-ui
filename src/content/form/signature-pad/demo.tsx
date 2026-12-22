import type { Controls } from '@/lib/controls'
import { useState, type PointerEvent } from 'react'

export default function SignaturePad({ thickness = 3, color = '#7c3aed' }) {
  const [paths, setPaths] = useState<string[]>([])
  const point = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    return `${(e.clientX - box.left).toFixed(1)} ${(e.clientY - box.top).toFixed(1)}`
  }
  return (
    <div className="w-full max-w-80 text-sm">
      <div className="mb-2 flex justify-between"><span className="font-medium">Tanda tangan</span><button disabled={!paths.length} onClick={() => setPaths([])} className="text-link disabled:text-muted-foreground">Hapus</button></div>
      <svg
        role="img"
        aria-label="Bidang tanda tangan"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); const p = point(e); setPaths((all) => [...all, `M${p}`]) }}
        onPointerMove={(e) => { if (!e.currentTarget.hasPointerCapture(e.pointerId)) return; const p = point(e); setPaths((all) => [...all.slice(0, -1), `${all.at(-1)} L${p}`]) }}
        className="h-40 w-full touch-none rounded-2xl border border-input bg-white"
      >
        <line x1="24" x2="92%" y1="122" y2="122" stroke="#b6bcc8" strokeDasharray="4 4" />
        {paths.map((d, i) => <path key={i} d={d} fill="none" stroke={color} strokeWidth={thickness} strokeLinecap="round" strokeLinejoin="round" />)}
      </svg>
    </div>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Ketebalan', min: 1, max: 10, step: 0.5, default: 3, unit: ' px' },
  color: { type: 'color', label: 'Warna tinta', default: '#7c3aed' },
} satisfies Controls

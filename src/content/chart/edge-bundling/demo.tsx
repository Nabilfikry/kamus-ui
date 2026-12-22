import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { curveBundle, line } from 'd3-shape'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const n = 32
const at = (i: number, r: number): [number, number] => { const a = ((i + Math.floor(i / 8) * 1.2) / (n + 4.8)) * Math.PI * 2; return [Math.sin(a) * r, -Math.cos(a) * r] }
const links = Array.from({ length: 70 }, (_, i) => [(i * 7) % n, (i * 13 + 5 + (i % 3) * 9) % n]).filter(([a, b]) => a !== b)

export default function EdgeBundling({ tension = 0.85 }) {
  const [active, setActive] = useState(3)
  const draw = line().curve(curveBundle.beta(tension))
  const center = (i: number) => at(Math.floor(i / 8) * 8 + 3.5, 55)
  const count = links.filter((l) => l.includes(active)).length
  return (
    <figure className="w-full max-w-72">
      <Head title={`File ${active + 1}`} info={`Terhubung dengan ${count} file lain`} />
      <svg viewBox="-125 -125 250 250" role="group" aria-label="Hubungan 32 file">
        {links.map(([a, b], i) => { const on = a === active || b === active; return <path key={i} d={draw([at(a, 108), center(a), [0, 0], center(b), at(b, 108)])!} fill="none" stroke={on ? 'var(--chart-4)' : 'var(--chart-2)'} strokeWidth={on ? 2.5 : 1} opacity={on ? 1 : 0.35} /> })}
        {Array.from({ length: n }, (_, i) => { const [x, y] = at(i, 114); return <g key={i} aria-label={`File ${i + 1}`} {...hit(() => setActive(i))} transform={`translate(${x} ${y})`} className="outline-none"><circle r="10" fill="transparent" /><circle r={i === active ? 7 : 4.5} fill={i === active ? 'var(--chart-4)' : 'var(--chart-2)'} /></g> })}
      </svg>
    </figure>
  )
}

export const controls = {
  tension: { type: 'range', label: 'Ikatan', min: 0, max: 1, step: 0.05, default: 0.85 },
} satisfies Controls

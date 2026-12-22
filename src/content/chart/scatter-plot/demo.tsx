import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const points = Array.from({ length: 42 }, (_, i) => {
  const x = 4 + ((i * 37) % 90)
  return { x, y: Math.max(3, Math.min(97, x * 0.7 + 14 + 22 * Math.sin(i * 2.4))), kota: i % 3 === 0 }
})
const mean = (key: 'x' | 'y') => points.reduce((sum, p) => sum + p[key], 0) / points.length
const slope = points.reduce((s, p) => s + (p.x - mean('x')) * (p.y - mean('y')), 0) / points.reduce((s, p) => s + (p.x - mean('x')) ** 2, 0)
const at = (x: number) => mean('y') + slope * (x - mean('x'))
const px = (x: number) => 34 + x * 3.55
const py = (y: number) => 210 - y * 2

export default function Scatter({ size = 5, trend = true }) {
  const [info, setInfo] = useState('Tiap titik adalah satu kedai')
  return (
    <figure className="w-full max-w-md text-sm">
      <Head title="Makin luas kedai, makin banyak pembeli" info={info} />
      <svg viewBox="0 0 400 240" role="group" aria-label="Hubungan luas dan pembeli" fontSize="12">
        {[0, 50, 100].map((n) => <g key={n}><path d={`M34 ${py(n)}H396`} stroke="var(--border)" /><text x="26" y={py(n) + 4} textAnchor="end" className="fill-muted-foreground">{n}</text></g>)}
        <text x="396" y="234" textAnchor="end" className="fill-muted-foreground">Luas (m²)</text>
        {trend && <path d={`M${px(2)} ${py(at(2))}L${px(98)} ${py(at(98))}`} stroke="var(--muted-foreground)" strokeWidth="1.5" strokeDasharray="6 4" />}
        {points.map((p, i) => (
          <g key={i} {...hit(() => setInfo(`${p.x} m², ${Math.round(p.y)} pembeli, ${p.kota ? 'pusat kota' : 'pinggiran'}`))} transform={`translate(${px(p.x)} ${py(p.y)})`} stroke="var(--background)" strokeWidth="1.5">
            <circle r="12" fill="transparent" stroke="none" />
            {p.kota ? <circle r={size} fill="var(--chart-4)" /> : <rect x={-size} y={-size} width={size * 2} height={size * 2} rx="1.5" fill="var(--chart-2)" />}
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 flex gap-5"><span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-chart-4" />Pusat kota</span><span className="flex items-center gap-2"><span className="size-2.5 bg-chart-2" />Pinggiran</span></figcaption>
    </figure>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran titik', min: 2, max: 10, step: 0.5, default: 5, unit: ' px' },
  trend: { type: 'toggle', label: 'Garis tren', default: true },
} satisfies Controls

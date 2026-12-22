import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const values = Array.from({ length: 400 }, (_, i) => { const u = ((i * 0.618034) % 1) * 2 - 1; const v = Math.sign(u) * Math.sqrt(-2 * Math.log(1 - Math.abs(u) * 0.985)) * 0.62; return i % 5 < 3 ? 22 + v * 7 : 46 + v * 8 })

export default function Histogram({ bins = 20 }) {
  const [info, setInfo] = useState('400 pesanan')
  const width = 80 / bins
  const counts = Array.from({ length: bins }, (_, i) => values.filter((v) => v >= i * width && v < (i + 1) * width).length)
  const max = Math.max(...counts)
  return (
    <figure className="w-full max-w-md">
      <Head title="Lama pengantaran" info={info} />
      <svg viewBox="0 0 400 220" role="group" aria-label="Sebaran lama pengantaran" fontSize="12">
        {counts.map((n, i) => (
          <g key={i} aria-label={`${n} pesanan`} {...hit(() => setInfo(`${Math.round(i * width)}-${Math.round((i + 1) * width)} menit: ${n} pesanan`))} className="group outline-none">
            <rect x={(i * 400) / bins} width={400 / bins} height="195" fill="transparent" /><rect x={(i * 400) / bins + 1} width={400 / bins - 2} y={195 - (n / max) * 185} height={(n / max) * 185} rx="2" fill="var(--chart-1)" className="group-hover:fill-chart-4 group-focus:fill-chart-4" />
          </g>
        ))}
        <path d="M0 195.5H400" stroke="var(--border)" />
        {[0, 20, 40, 60, 80].map((n) => <text key={n} x={n * 5} y="213" textAnchor={n === 0 ? 'start' : n === 80 ? 'end' : 'middle'} className="fill-muted-foreground">{n} mnt</text>)}
      </svg>
    </figure>
  )
}

export const controls = {
  bins: { type: 'range', label: 'Jumlah kelompok', min: 4, max: 50, step: 1, default: 20 },
} satisfies Controls

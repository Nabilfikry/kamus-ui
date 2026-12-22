import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const rows = [['Tombol A', 4.1, 0.9], ['Tombol B', 5.4, 0.8], ['Tombol C', 6.9, 0.7]] as const
const x = (n: number) => 76 + n * 36

export default function ErrorBars({ cap = 8, size = 8 }) {
  const [active, setActive] = useState(2)
  const [name, value, error] = rows[active]
  const f = (n: number) => n.toFixed(1).replace('.', ',')
  return (
    <figure className="w-full max-w-md">
      <Head title={`${name}: ${f(value)}% diklik`} info={`Kemungkinan besar di antara ${f(value - error)}% dan ${f(value + error)}%`} />
      <svg viewBox="0 0 400 180" role="group" aria-label="Rasio klik tiga tombol" fontSize="13">
        {[2, 4, 6, 8].map((n) => <g key={n}><path d={`M${x(n)} 0V155`} stroke="var(--border)" /><text x={x(n)} y="174" textAnchor="middle" fontSize="11" className="fill-muted-foreground">{n}%</text></g>)}
        {rows.map(([label, v, e], i) => (
          <g key={label} aria-label={`${label} ${f(v)}, plus minus ${f(e)}`} {...hit(() => setActive(i))} transform={`translate(0 ${28 + i * 50})`} className="outline-none">
            <rect y="-24" width="400" height="48" fill="transparent" /><text y="5" className="fill-foreground">{label}</text>
            <path d={`M${x(v - e)} ${-cap}v${cap * 2}m0 ${-cap}H${x(v + e)}m0 ${-cap}v${cap * 2}`} fill="none" stroke={`var(--chart-${i + 3})`} strokeWidth="2.5" /><circle cx={x(v)} r={size} fill={`var(--chart-${i + 3})`} stroke="var(--background)" strokeWidth="2" />
          </g>
        ))}
      </svg>
    </figure>
  )
}

export const controls = {
  cap: { type: 'range', label: 'Ujung garis', min: 0, max: 18, step: 1, default: 8, unit: ' px' },
  size: { type: 'range', label: 'Ukuran titik', min: 3, max: 14, step: 1, default: 8, unit: ' px' },
} satisfies Controls

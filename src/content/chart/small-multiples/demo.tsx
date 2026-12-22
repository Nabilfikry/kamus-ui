import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { area, line } from 'd3-shape'

const names = ['Kopi', 'Teh', 'Roti', 'Kue', 'Jus', 'Es']
const series = names.map((_, s) => Array.from({ length: 12 }, (_, i) => 22 + 14 * Math.sin(i / 2 + s * 1.3) + (s % 3) * i * 0.9 + s * 2))
const mean = series[0].map((_, i) => series.reduce((sum, v) => sum + v[i], 0) / 6)
const x = (i: number) => i * 10, y = (n: number) => 62 - n

export default function SmallMultiples({ average = true }) {
  const [month, setMonth] = useState(11)
  return (
    <figure className="w-full max-w-md text-xs">
      <figcaption className="mb-3 text-sm font-medium">Penjualan bulan ke-{month + 1}, skala semua panel sama</figcaption>
      <div className="grid grid-cols-3 gap-x-4 gap-y-5">
        {series.map((values, s) => (
          <div key={s}>
            <p className="mb-1 flex justify-between"><span>{names[s]}</span><b className="font-medium tabular-nums">{Math.round(values[month])}</b></p>
            <svg viewBox="0 0 110 62" role="img" aria-label={`${names[s]} ${Math.round(values[month])}`} onPointerMove={(e) => { const box = e.currentTarget.getBoundingClientRect(); setMonth(Math.max(0, Math.min(11, Math.round(((e.clientX - box.left) / box.width) * 11)))) }} className="w-full overflow-visible">
              <path d={area<number>().x((_, i) => x(i)).y0(62).y1(y)(values)!} fill={`var(--chart-${s + 1})`} opacity="0.2" />
              {average && <path d={line<number>().x((_, i) => x(i)).y(y)(mean)!} fill="none" stroke="var(--muted-foreground)" opacity="0.7" />}
              <path d={line<number>().x((_, i) => x(i)).y(y)(values)!} fill="none" stroke={`var(--chart-${s + 1})`} strokeWidth="2" /><path d="M0 62H110" stroke="var(--border)" /><circle cx={x(month)} cy={y(values[month])} r="3.5" fill={`var(--chart-${s + 1})`} stroke="var(--background)" strokeWidth="1.5" />
            </svg>
          </div>
        ))}
      </div>
    </figure>
  )
}

export const controls = {
  average: { type: 'toggle', label: 'Garis rata-rata', default: true },
} satisfies Controls

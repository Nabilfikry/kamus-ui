import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { arc } from 'd3-shape'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
const rain = [310, 340, 260, 190, 120, 70, 45, 40, 80, 150, 240, 300]

export default function PolarArea({ gap = 2, area = true }) {
  const [active, setActive] = useState(1)
  const r = (n: number) => (area ? Math.sqrt(n / 340) : n / 340) * 98
  return (
    <figure className="w-full max-w-72">
      <Head title={`${months[active]}: ${rain[active]} mm hujan`} info={rain[active] > 200 ? 'Musim hujan' : rain[active] < 100 ? 'Musim kemarau' : 'Peralihan'} />
      <svg viewBox="-120 -120 240 240" role="group" aria-label="Curah hujan per bulan" fontSize="10">
        {[0.5, 1].map((t) => <circle key={t} r={t * 98} fill="none" stroke="var(--border)" />)}
        {rain.map((n, i) => {
          const a = (i / 12) * Math.PI * 2, mid = a + Math.PI / 12
          return (
            <g key={i} aria-label={`${months[i]} ${n} mm`} {...hit(() => setActive(i))} className="outline-none">
              <path d={arc()({ innerRadius: 0, outerRadius: 98, startAngle: a, endAngle: a + Math.PI / 6 })!} fill="transparent" /><path d={arc().cornerRadius(3).padRadius(98)({ innerRadius: 8, outerRadius: r(n), startAngle: a, endAngle: a + Math.PI / 6, padAngle: gap / 100 })!} fill={i === active ? 'var(--chart-3)' : `color-mix(in oklab, var(--chart-1) ${35 + (n / 340) * 65}%, var(--muted))`} />
              <text x={Math.sin(mid) * 109} y={-Math.cos(mid) * 109 + 3} textAnchor="middle" className={i === active ? 'fill-foreground font-medium' : 'fill-muted-foreground'}>{months[i]}</text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Celah', min: 0, max: 12, step: 1, default: 2 },
  area: { type: 'toggle', label: 'Skala luas', default: true },
} satisfies Controls

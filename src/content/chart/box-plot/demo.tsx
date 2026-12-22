import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { area, curveBasis } from 'd3-shape'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const groups = [['A', [12, 18, 20, 22, 23, 25, 26, 28, 31, 48]], ['B', [10, 12, 13, 14, 16, 38, 40, 41, 43, 46]], ['C', [24, 27, 29, 30, 31, 32, 33, 35, 38, 41]]] as const
const at = (v: readonly number[], q: number) => { const i = q * (v.length - 1), f = Math.floor(i); return v[f] + (v[Math.min(f + 1, v.length - 1)] - v[f]) * (i - f) }
const y = (n: number) => 205 - n * 3.6

export default function BoxPlot({ violin = true, width = 34 }) {
  const [active, setActive] = useState(1)
  const [name, v] = groups[active]
  return (
    <figure className="w-full max-w-md">
      <Head title={`Mesin ${name}: median ${at(v, 0.5)} detik`} info={`Separuh data di antara ${at(v, 0.25).toFixed(0)} dan ${at(v, 0.75).toFixed(0)} detik`} />
      <svg viewBox="0 0 400 230" role="group" aria-label="Lama seduh tiga mesin" fontSize="12">
        {[10, 30, 50].map((n) => <g key={n}><path d={`M24 ${y(n)}H400`} stroke="var(--border)" /><text y={y(n) + 4} className="fill-muted-foreground">{n}</text></g>)}
        {groups.map(([label, values], i) => {
          const q1 = at(values, 0.25), q3 = at(values, 0.75), reach = 1.5 * (q3 - q1)
          const inside = values.filter((n) => n >= q1 - reach && n <= q3 + reach)
          const ys = Array.from({ length: 56 }, (_, n) => n)
          const density = ys.map((t) => values.reduce((s, n) => s + Math.exp(-((t - n) ** 2) / 24), 0))
          return (
            <g key={label} aria-label={`Mesin ${label}`} {...hit(() => setActive(i))} transform={`translate(${90 + i * 120} 0)`} className="outline-none">
              <rect x="-55" width="110" height="210" fill="transparent" />
              {violin && <path d={area<number>().y((_, t) => y(t)).x0((d) => -d * 9).x1((d) => d * 9).curve(curveBasis)(density)!} fill={`var(--chart-${i + 3})`} opacity="0.3" />}
              <path d={`M0 ${y(inside[0])}V${y(q1)}M0 ${y(q3)}V${y(inside.at(-1)!)}`} stroke="var(--foreground)" strokeWidth="1.5" /><rect x={-width / 2} y={y(q3)} width={width} height={y(q1) - y(q3)} rx="3" fill={`var(--chart-${i + 3})`} /><path d={`M${-width / 2} ${y(at(values, 0.5))}h${width}`} stroke="var(--background)" strokeWidth="3" />
              {values.filter((n) => !inside.includes(n)).map((n) => <circle key={n} cy={y(n)} r="4" fill="none" stroke="var(--foreground)" strokeWidth="1.5" />)}
              <text y="226" textAnchor="middle" className="fill-foreground">Mesin {label}</text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

export const controls = {
  violin: { type: 'toggle', label: 'Tampilkan violin', default: true },
  width: { type: 'range', label: 'Lebar kotak', min: 10, max: 60, step: 2, default: 34, unit: ' px' },
} satisfies Controls

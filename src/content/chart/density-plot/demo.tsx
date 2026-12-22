import type { Controls } from '@/lib/controls'
import { area, curveBasis, line } from 'd3-shape'

const groups = [['Pagi', [12, 15, 17, 18, 20, 21, 24, 30]], ['Siang', [22, 28, 31, 33, 34, 38, 41, 55]], ['Sore', [18, 30, 44, 47, 50, 52, 54, 60]], ['Malam', [10, 14, 16, 45, 48, 50, 53, 66]]] as const

export default function Ridgeline({ bandwidth = 5, overlap = 1.6 }) {
  const xs = Array.from({ length: 81 }, (_, i) => i)
  const curves = groups.map(([, values]) => xs.map((x) => values.reduce((s, v) => s + Math.exp(-((x - v) ** 2) / (2 * bandwidth ** 2)), 0) / (values.length * bandwidth)))
  const max = Math.max(...curves.flat())
  const y = (v: number) => -(v / max) * 44 * overlap
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-2 font-medium">Lama kunjungan menurut waktu, menit</figcaption>
      <svg viewBox="0 0 400 260" role="img" aria-label="Kunjungan pagi paling singkat, sore paling lama" fontSize="12">
        {curves.map((curve, i) => (
          <g key={i} transform={`translate(0 ${85 + i * 48})`}>
            <path d={area<number>().x((_, x) => 56 + x * 4.25).y0(0).y1(y).curve(curveBasis)(curve)!} fill={`color-mix(in oklab, var(--chart-${i + 2}) 55%, var(--background))`} /><path d={line<number>().x((_, x) => 56 + x * 4.25).y(y).curve(curveBasis)(curve)!} fill="none" stroke={`var(--chart-${i + 2})`} strokeWidth="2" />
            <text x="0" y="-3" className="fill-foreground">{groups[i][0]}</text>
          </g>
        ))}
        {[0, 20, 40, 60, 80].map((n) => <text key={n} x={56 + n * 4.25} y="250" textAnchor={n === 80 ? 'end' : 'middle'} className="fill-muted-foreground">{n}</text>)}
      </svg>
    </figure>
  )
}

export const controls = {
  bandwidth: { type: 'range', label: 'Kehalusan', min: 1.5, max: 12, step: 0.5, default: 5 },
  overlap: { type: 'range', label: 'Tumpang tindih', min: 0.4, max: 2, step: 0.1, default: 1.6 },
} satisfies Controls

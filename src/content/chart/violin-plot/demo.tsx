import type { Controls } from '@/lib/controls'
import { area, curveBasis } from 'd3-shape'

const groups = [['Versi A', [22, 25, 27, 28, 30, 31, 33, 36]], ['Versi B', [12, 15, 17, 19, 38, 41, 43, 44]], ['Versi C', [30, 33, 35, 36, 37, 39, 42, 48]]] as const

export default function ViolinPlot({ bandwidth = 4, showMedian = true }) {
  const values = Array.from({ length: 61 }, (_, i) => i)
  const y = (v: number) => 210 - v * 3.3
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-2 font-medium">Waktu selesai per versi, detik</figcaption>
      <svg viewBox="0 0 400 235" role="img" aria-label="Versi B punya dua kelompok pengguna: cepat dan lambat" fontSize="12">
        {groups.map(([name, data], i) => {
          const density = values.map((v) => data.reduce((sum, d) => sum + Math.exp(-((v - d) ** 2) / (2 * bandwidth ** 2)), 0) / bandwidth)
          const max = Math.max(...density)
          const x = 90 + i * 120
          const median = (data[3] + data[4]) / 2
          return (
            <g key={name}>
              <path d={area<number>().y((_, v) => y(v)).x0((d) => x - (d / max) * 40).x1((d) => x + (d / max) * 40).curve(curveBasis)(density)!} fill={`var(--chart-${i + 1})`} />
              {showMedian && <line x1={x - 14} x2={x + 14} y1={y(median)} y2={y(median)} stroke="var(--background)" strokeWidth="3" />}
              <text x={x} y="230" textAnchor="middle" className="fill-foreground">{name}</text>
            </g>
          )
        })}
        {[0, 20, 40, 60].map((n) => <text key={n} x="0" y={y(n)} className="fill-muted-foreground">{n}</text>)}
      </svg>
    </figure>
  )
}

export const controls = {
  bandwidth: { type: 'range', label: 'Kehalusan', min: 1.5, max: 8, step: 0.5, default: 4 },
  showMedian: { type: 'toggle', label: 'Tampilkan median', default: true },
} satisfies Controls

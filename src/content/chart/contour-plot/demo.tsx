import type { Controls } from '@/lib/controls'
import { contours } from 'd3-contour'
import { geoPath } from 'd3-geo'

const w = 100, h = 58
const grid = Array.from({ length: w * h }, (_, i) => { const x = i % w, y = Math.floor(i / w); return Math.exp(-((x - 32) ** 2) / 320 - ((y - 32) ** 2) / 150) + 0.75 * Math.exp(-((x - 70) ** 2) / 200 - ((y - 20) ** 2) / 120) + 0.06 * Math.sin(x / 5) * Math.cos(y / 6) })
const path = geoPath()

export default function ContourPlot({ levels = 10, lines = true }) {
  const steps = Array.from({ length: levels }, (_, i) => 0.05 + (i / levels) * 0.95)
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3 font-medium">Dua puncak bukit, meter</figcaption>
      <svg viewBox="0 0 100 58" role="img" aria-label="Puncak tertinggi di kiri, puncak kedua di kanan atas" className="rounded-xl bg-muted">
        {contours().size([w, h]).thresholds(steps)(grid).map((shape, i) => <path key={i} d={path(shape)!} fill={`color-mix(in oklab, var(--chart-2) ${10 + (i / levels) * 90}%, var(--muted))`} stroke={lines ? 'var(--background)' : 'none'} strokeWidth="0.35" />)}
        <g fontSize="3.6" className="fill-white" textAnchor="middle"><text x="32" y="33">1.240</text><text x="70" y="21">930</text></g>
      </svg>
    </figure>
  )
}

export const controls = {
  levels: { type: 'range', label: 'Jumlah tingkat', min: 3, max: 24, step: 1, default: 10 },
  lines: { type: 'toggle', label: 'Garis batas', default: true },
} satisfies Controls

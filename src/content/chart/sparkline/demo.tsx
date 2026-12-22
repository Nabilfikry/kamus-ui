import type { Controls } from '@/lib/controls'
import { line } from 'd3-shape'

const rows = [['Kunjungan', '12.480', [3, 4, 4, 6, 5, 7, 9, 8, 11], 2], ['Pesanan', '862', [9, 8, 9, 7, 8, 6, 6, 5, 6], 4], ['Ulasan', '4,8', [5, 5, 6, 5, 6, 7, 6, 7, 7], 3]] as const

export default function Sparklines({ width = 110, height = 32, area = true }) {
  return (
    <table className="text-sm">
      <caption className="mb-3 text-left font-medium">Sembilan minggu terakhir</caption>
      <tbody>
        {rows.map(([name, value, points, color]) => {
          const min = Math.min(...points), max = Math.max(...points)
          const x = (i: number) => 4 + (i / 8) * (width - 10)
          const y = (v: number) => height - 5 - ((v - min) / (max - min)) * (height - 10)
          const d = line<number>().x((_, i) => x(i)).y(y)([...points])!
          return (
            <tr key={name} className="border-t">
              <th scope="row" className="py-3 pr-5 text-left font-normal text-muted-foreground">{name}</th>
              <td className="pr-5">
                <svg width={width} height={height} role="img" aria-label={points[8] > points[0] ? 'Cenderung naik' : 'Cenderung turun'}>
                  {area && <path d={`${d}L${x(8)} ${height}L${x(0)} ${height}Z`} fill={`var(--chart-${color})`} opacity="0.15" />}
                  <path d={d} fill="none" stroke={`var(--chart-${color})`} strokeWidth="2" strokeLinejoin="round" /><circle cx={x(8)} cy={y(points[8])} r="3.5" fill={`var(--chart-${color})`} />
                </svg>
              </td>
              <td className="text-right font-medium tabular-nums">{value}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export const controls = {
  width: { type: 'range', label: 'Lebar', min: 60, max: 160, step: 5, default: 110, unit: ' px' },
  height: { type: 'range', label: 'Tinggi', min: 16, max: 56, step: 2, default: 32, unit: ' px' },
  area: { type: 'toggle', label: 'Isi area', default: true },
} satisfies Controls

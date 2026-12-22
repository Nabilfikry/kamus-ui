import type { Controls } from '@/lib/controls'
import { Bar, BarChart, CartesianGrid, Rectangle, Tooltip, XAxis, YAxis } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = [['Jan', 42], ['Feb', 38], ['Mar', 51], ['Apr', 47], ['Mei', 73], ['Jun', 58]].map(([bulan, juta]) => ({ bulan, juta }))

export default function MonthlyColumns({ thickness = 24, highlight = true }) {
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3 font-medium">Penjualan tertinggi terjadi pada Mei</figcaption>
      <BarChart responsive data={data} margin={{ left: -20 }} style={{ width: '100%', height: 220 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="bulan" {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tip} />
        <Bar dataKey="juta" name="Rp juta" fill="var(--chart-3)" barSize={thickness} shape={(props) => <Rectangle {...props} radius={[4, 4, 0, 0]} fill={highlight && props.index !== 4 ? 'color-mix(in oklab, var(--chart-3) 40%, var(--muted))' : 'var(--chart-3)'} />} />
      </BarChart>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal batang', min: 8, max: 40, step: 2, default: 24, unit: ' px' },
  highlight: { type: 'toggle', label: 'Sorot tertinggi', default: true },
} satisfies Controls

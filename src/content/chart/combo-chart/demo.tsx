import type { Controls } from '@/lib/controls'
import { Bar, CartesianGrid, ComposedChart, Legend, Line, Tooltip, XAxis, YAxis } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = [['Jan', 42, 45], ['Feb', 49, 47], ['Mar', 46, 50], ['Apr', 58, 53], ['Mei', 63, 57], ['Jun', 59, 61]].map(([bulan, hasil, target]) => ({ bulan, hasil, target }))

export default function Combo({ thickness = 22 }) {
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3 font-medium">Penjualan dan target, Rp juta</figcaption>
      <ComposedChart responsive data={data} margin={{ left: -20 }} style={{ width: '100%', height: 240 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="bulan" {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tip} />
        <Legend iconSize={10} formatter={(v) => <span className="text-foreground">{v}</span>} />
        <Bar dataKey="hasil" name="Hasil" fill="var(--chart-2)" barSize={thickness} radius={[4, 4, 0, 0]} />
        <Line dataKey="target" name="Target" stroke="var(--chart-4)" strokeWidth={2.5} dot={{ r: 4, fill: 'var(--chart-4)', stroke: 'var(--background)', strokeWidth: 2 }} />
      </ComposedChart>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal batang', min: 8, max: 36, step: 2, default: 22, unit: ' px' },
} satisfies Controls

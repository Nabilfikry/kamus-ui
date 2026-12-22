import type { Controls } from '@/lib/controls'
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = [{ kota: 'Bandung', pagi: 62, sore: 88 }, { kota: 'Malang', pagi: 54, sore: 61 }, { kota: 'Solo', pagi: 71, sore: 49 }, { kota: 'Medan', pagi: 45, sore: 77 }]

export default function GroupedBars({ gap = 2, thickness = 18 }) {
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3 font-medium">Pengunjung pagi dan sore</figcaption>
      <BarChart responsive data={data} barGap={gap} margin={{ left: -20 }} style={{ width: '100%', height: 240 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="kota" {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tip} />
        <Legend iconType="circle" iconSize={9} formatter={(v) => <span className="text-foreground">{v}</span>} />
        <Bar dataKey="pagi" name="Pagi" fill="var(--chart-3)" barSize={thickness} radius={[4, 4, 0, 0]} />
        <Bar dataKey="sore" name="Sore" fill="var(--chart-5)" barSize={thickness} radius={[4, 4, 0, 0]} />
      </BarChart>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak batang', min: 0, max: 14, step: 1, default: 2, unit: ' px' },
  thickness: { type: 'range', label: 'Tebal batang', min: 6, max: 26, step: 2, default: 18, unit: ' px' },
} satisfies Controls

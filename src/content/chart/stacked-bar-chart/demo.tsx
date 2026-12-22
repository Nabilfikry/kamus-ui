import type { Controls } from '@/lib/controls'
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = [{ hari: 'Sen', web: 32, toko: 41, telepon: 12 }, { hari: 'Sel', web: 40, toko: 36, telepon: 9 }, { hari: 'Rab', web: 51, toko: 38, telepon: 14 }, { hari: 'Kam', web: 47, toko: 52, telepon: 8 }, { hari: 'Jum', web: 66, toko: 58, telepon: 11 }]
const series = [['web', 'Web', 1], ['toko', 'Toko', 2], ['telepon', 'Telepon', 3]] as const

export default function StackedBars({ percent = false, thickness = 24 }) {
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3 font-medium">Pesanan menurut saluran</figcaption>
      <BarChart responsive data={data} stackOffset={percent ? 'expand' : 'none'} margin={{ left: -12 }} style={{ width: '100%', height: 240 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="hari" {...axis} />
        <YAxis {...axis} tickFormatter={(v) => (percent ? `${Math.round(v * 100)}%` : v)} />
        <Tooltip {...tip} />
        <Legend iconType="circle" iconSize={9} formatter={(v) => <span className="text-foreground">{v}</span>} />
        {series.map(([key, name, n]) => <Bar key={key} dataKey={key} name={name} stackId="a" fill={`var(--chart-${n})`} stroke="var(--background)" strokeWidth={2} barSize={thickness} />)}
      </BarChart>
    </figure>
  )
}

export const controls = {
  percent: { type: 'toggle', label: 'Tampilkan persen', default: false },
  thickness: { type: 'range', label: 'Tebal batang', min: 10, max: 40, step: 2, default: 24, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { Area, AreaChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = Array.from({ length: 12 }, (_, i) => ({ minggu: i + 1, baru: Math.round(20 + 9 * Math.sin(i / 2) + i * 2), lama: Math.round(34 + 7 * Math.cos(i / 1.6) + i) }))

export default function StackedArea({ stacked = true, opacity = 35 }) {
  const common = { type: 'monotone' as const, strokeWidth: 2, fillOpacity: opacity / 100, stackId: stacked ? 'a' : undefined }
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3 font-medium">Pelanggan aktif per minggu</figcaption>
      <AreaChart responsive data={data} margin={{ left: -20 }} style={{ width: '100%', height: 240 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="minggu" {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tip} labelFormatter={(v) => `Minggu ${v}`} />
        <Legend iconType="circle" iconSize={9} formatter={(v) => <span className="text-foreground">{v}</span>} />
        <Area {...common} dataKey="lama" name="Pelanggan lama" stroke="var(--chart-5)" fill="var(--chart-5)" />
        <Area {...common} dataKey="baru" name="Pelanggan baru" stroke="var(--chart-3)" fill="var(--chart-3)" />
      </AreaChart>
    </figure>
  )
}

export const controls = {
  stacked: { type: 'toggle', label: 'Tumpuk', default: true },
  opacity: { type: 'range', label: 'Kepekatan', min: 5, max: 90, step: 5, default: 35, unit: ' %' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { Bar, BarChart, LabelList, Rectangle, ReferenceLine, Tooltip, XAxis, YAxis } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = [{ name: 'Kopi', ubah: 18 }, { name: 'Roti', ubah: 9 }, { name: 'Teh', ubah: 3 }, { name: 'Jus', ubah: -6 }, { name: 'Soda', ubah: -14 }]

export default function DivergingBars({ thickness = 20 }) {
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-2 font-medium">Perubahan penjualan dari bulan lalu</figcaption>
      <BarChart responsive layout="vertical" data={data} margin={{ left: 0, right: 30 }} style={{ width: '100%', height: 220 }}>
        <XAxis type="number" hide domain={[-22, 22]} />
        <YAxis type="category" dataKey="name" width={52} {...axis} />
        <Tooltip {...tip} formatter={(v) => `${Number(v) > 0 ? '+' : ''}${v}%`} />
        <ReferenceLine x={0} stroke="var(--muted-foreground)" />
        <Bar dataKey="ubah" name="Perubahan" barSize={thickness} shape={(props) => <Rectangle {...props} radius={2} fill={Number(props.value) < 0 || props.width < 0 ? 'var(--chart-4)' : 'var(--chart-2)'} />}>
          <LabelList dataKey="ubah" position="right" formatter={(v) => `${Number(v) > 0 ? '+' : ''}${v}%`} fill="var(--foreground)" fontSize={12} />
        </Bar>
      </BarChart>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal batang', min: 6, max: 30, step: 2, default: 20, unit: ' px' },
} satisfies Controls

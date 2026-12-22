import type { Controls } from '@/lib/controls'
import { Bar, BarChart, LabelList, XAxis, YAxis, Tooltip } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = [{ name: 'Kopi susu', cup: 420 }, { name: 'Teh melati', cup: 310 }, { name: 'Cokelat panas', cup: 185 }, { name: 'Jus jeruk', cup: 140 }, { name: 'Air soda', cup: 65 }]

export default function RankedBars({ thickness = 20, radius = 4, sorted = true }) {
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-2 font-medium">Minuman terjual minggu ini</figcaption>
      <BarChart responsive layout="vertical" data={sorted ? data : [data[3], data[0], data[4], data[2], data[1]]} margin={{ right: 40 }} style={{ width: '100%', height: 220 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="name" width={104} {...axis} />
        <Tooltip {...tip} />
        <Bar dataKey="cup" name="Gelas" fill="var(--chart-2)" barSize={thickness} radius={[0, radius, radius, 0]}>
          <LabelList dataKey="cup" position="right" fill="var(--foreground)" fontSize={12} />
        </Bar>
      </BarChart>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal batang', min: 6, max: 32, step: 2, default: 20, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 16, step: 1, default: 4, unit: ' px' },
  sorted: { type: 'toggle', label: 'Urutkan', default: true },
} satisfies Controls

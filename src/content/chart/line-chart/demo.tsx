import type { Controls } from '@/lib/controls'
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu'].map((bulan, i) => ({ bulan, bandung: [22, 26, 25, 31, 38, 41, 47, 52][i], malang: [30, 29, 33, 32, 30, 34, 33, 36][i] }))
const label = (name: string) => (props: { x?: unknown; y?: unknown; index?: number }) => (props.index === data.length - 1 ? <text x={Number(props.x) + 10} y={Number(props.y) + 4} fontSize={12} fill="var(--foreground)">{name}</text> : null)

export default function TwoLines({ curve = 'lurus', thickness = 2, dots = false }) {
  const type = curve === 'halus' ? 'monotone' : curve === 'bertingkat' ? 'stepAfter' : 'linear'
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3 font-medium">Bandung menyusul Malang sejak Mei</figcaption>
      <LineChart responsive data={data} margin={{ left: -20, right: 60, top: 6 }} style={{ width: '100%', height: 230 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="bulan" {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tip} />
        <Line type={type} dataKey="bandung" name="Bandung" stroke="var(--chart-4)" strokeWidth={thickness} dot={dots} activeDot={{ r: 5 }} label={label('Bandung')} />
        <Line type={type} dataKey="malang" name="Malang" stroke="var(--chart-2)" strokeWidth={thickness} dot={dots} activeDot={{ r: 5 }} label={label('Malang')} />
      </LineChart>
    </figure>
  )
}

export const controls = {
  curve: { type: 'select', label: 'Bentuk garis', options: ['lurus', 'halus', 'bertingkat'], default: 'lurus' },
  thickness: { type: 'range', label: 'Ketebalan', min: 1, max: 6, step: 0.5, default: 2, unit: ' px' },
  dots: { type: 'toggle', label: 'Tampilkan titik', default: false },
} satisfies Controls

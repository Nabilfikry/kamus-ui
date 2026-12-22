import type { Controls } from '@/lib/controls'
import { Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, Tooltip } from 'recharts'

const axis = { tickLine: false, axisLine: false, tick: { fill: 'var(--muted-foreground)', fontSize: 12 } }
const tip = { contentStyle: { background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }, itemStyle: { color: 'var(--foreground)' }, cursor: { fill: 'var(--muted)', opacity: 0.5, stroke: 'var(--border)' } }
const data = [['Rasa', 9, 7], ['Aroma', 8, 6], ['Harga', 5, 9], ['Layanan', 7, 8], ['Tempat', 8, 5], ['Lokasi', 6, 9]].map(([aspek, senja, pagi]) => ({ aspek, senja, pagi }))

export default function Radars({ opacity = 20, grid = 'polygon' }) {
  return (
    <figure className="w-full max-w-sm text-sm">
      <figcaption className="text-center font-medium">Penilaian dua kedai</figcaption>
      <RadarChart responsive data={data} outerRadius="72%" style={{ width: '100%', height: 280 }}>
        <PolarGrid gridType={grid === 'lingkaran' ? 'circle' : 'polygon'} stroke="var(--border)" />
        <PolarAngleAxis dataKey="aspek" tick={axis.tick} />
        <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
        <Tooltip {...tip} />
        <Legend iconType="circle" iconSize={9} formatter={(v) => <span className="text-foreground">{v}</span>} />
        <Radar dataKey="senja" name="Kedai Senja" stroke="var(--chart-4)" fill="var(--chart-4)" fillOpacity={opacity / 100} strokeWidth={2} />
        <Radar dataKey="pagi" name="Kedai Pagi" stroke="var(--chart-2)" fill="var(--chart-2)" fillOpacity={opacity / 100} strokeWidth={2} />
      </RadarChart>
    </figure>
  )
}

export const controls = {
  opacity: { type: 'range', label: 'Kepekatan', min: 0, max: 60, step: 5, default: 20, unit: ' %' },
  grid: { type: 'select', label: 'Bentuk jaring', options: ['polygon', 'lingkaran'], default: 'polygon' },
} satisfies Controls

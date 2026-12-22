import type { Controls } from '@/lib/controls'
import { useMemo, useState } from 'react'
import { forceCollide, forceSimulation, forceX, forceY } from 'd3-force'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
type Dot = { value: number; group: number; x?: number; y?: number }
const data = Array.from({ length: 110 }, (_, i): Dot => ({ value: Math.round(50 + 34 * Math.sin(i * 12.9898) * Math.cos(i * 4.1) + (i % 3) * 5), group: i % 3 }))

export default function Beeswarm({ size = 6 }) {
  const [info, setInfo] = useState('110 peserta')
  const dots = useMemo(() => {
    const nodes = data.map((d) => ({ ...d }))
    forceSimulation(nodes).force('x', forceX<Dot>((d) => 20 + d.value * 3.6).strength(1)).force('y', forceY(100).strength(0.12)).force('c', forceCollide(size + 1)).stop().tick(140)
    return nodes
  }, [size])
  return (
    <figure className="w-full max-w-md">
      <Head title="Nilai ujian semua peserta" info={info} />
      <svg viewBox="0 0 400 215" role="group" aria-label="Nilai setiap peserta" fontSize="12">
        {dots.map((d, i) => <circle key={i} aria-label={`Nilai ${d.value}`} {...hit(() => setInfo(`Peserta ${i + 1}, kelas ${'ABC'[d.group]}: ${d.value}`))} cx={d.x} cy={d.y} r={size} fill={`var(--chart-${d.group + 2})`} className="outline-none hover:fill-foreground focus:fill-foreground" />)}
        {[0, 25, 50, 75, 100].map((n) => <text key={n} x={20 + n * 3.6} y="211" textAnchor="middle" className="fill-muted-foreground">{n}</text>)}
      </svg>
      <figcaption className="flex gap-4 text-sm">{['A', 'B', 'C'].map((g, i) => <span key={g} className="flex items-center gap-2"><span style={{ background: `var(--chart-${i + 2})` }} className="size-2.5 rounded-full" />Kelas {g}</span>)}</figcaption>
    </figure>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran titik', min: 3, max: 9, step: 0.5, default: 6, unit: ' px' },
} satisfies Controls

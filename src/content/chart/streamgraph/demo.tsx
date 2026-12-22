import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { area, curveBasis, stack, stackOffsetWiggle, stackOrderInsideOut } from 'd3-shape'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const genres = ['Pop', 'Dangdut', 'Rock', 'Indie', 'Koplo']
const rows = Array.from({ length: 16 }, (_, i) => Object.fromEntries(genres.map((g, s) => [g, 8 + 7 * Math.sin(i / (2 + s * 0.5) + s * 1.7) + (s === 4 ? i * 1.1 : s === 2 ? 14 - i * 0.7 : 3)])))
const layers = stack<Record<string, number>>().keys(genres).offset(stackOffsetWiggle).order(stackOrderInsideOut)(rows)
const all = layers.flat(2)
const min = Math.min(...all), max = Math.max(...all)
const shape = area<[number, number]>().x((_, i) => i * (400 / 15)).y0((d) => 210 - ((d[0] - min) / (max - min)) * 200).y1((d) => 210 - ((d[1] - min) / (max - min)) * 200).curve(curveBasis)

export default function Streamgraph({ faded = 0.3 }) {
  const [active, setActive] = useState<string | null>(null)
  return (
    <figure onPointerLeave={() => setActive(null)} className="w-full max-w-md">
      <Head title="Musik yang diputar, 2010-2025" info={active ?? 'Sentuh salah satu aliran'} />
      <svg viewBox="0 0 400 220" role="group" aria-label="Aliran musik">
        {layers.map((layer, i) => <path key={layer.key} aria-label={layer.key} {...hit(() => setActive(layer.key))} d={shape(layer as unknown as [number, number][])!} fill={`var(--chart-${i + 1})`} opacity={!active || active === layer.key ? 1 : faded} stroke="var(--background)" strokeWidth="2" className="transition-opacity" />)}
      </svg>
    </figure>
  )
}

export const controls = {
  faded: { type: 'range', label: 'Pudar yang lain', min: 0, max: 1, step: 0.05, default: 0.3 },
} satisfies Controls

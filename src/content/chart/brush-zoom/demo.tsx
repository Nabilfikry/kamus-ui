import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { area, line } from 'd3-shape'
import { Slider } from 'radix-ui'

const values = Array.from({ length: 90 }, (_, i) => 40 + 18 * Math.sin(i / 7) + 9 * Math.sin(i / 1.9) + i * 0.25)

export default function BrushZoom({ height = 170 }) {
  const [[from, to], setRange] = useState([30, 62])
  const x = (i: number) => ((i - from) / (to - from)) * 400
  const mini = area<number>().x((_, i) => (i / 89) * 400).y0(44).y1((v) => 44 - v * 0.45)(values)!
  const handle = 'block h-12 w-3.5 rounded-md border-2 border-background bg-foreground'
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3 flex justify-between"><b className="font-medium">Pengunjung harian</b><output className="text-muted-foreground tabular-nums">Hari {from + 1}-{to + 1}</output></figcaption>
      <svg viewBox={`0 0 400 ${height}`} role="img" aria-label={`Pengunjung hari ${from + 1} sampai ${to + 1}`} className="overflow-hidden rounded-xl bg-card"><path d={line<number>().x((_, i) => x(i)).y((v) => height - v * (height / 100))(values)!} fill="none" stroke="var(--chart-4)" strokeWidth="2.5" strokeLinejoin="round" /></svg>
      <div className="relative mt-3">
        <svg viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden className="h-12 w-full rounded-md bg-card"><path d={mini} fill="var(--chart-4)" opacity="0.4" /></svg>
        <Slider.Root value={[from, to]} onValueChange={([a, b]) => setRange([a, b])} max={89} minStepsBetweenThumbs={6} className="absolute inset-0 flex touch-none items-center"><Slider.Track className="relative h-full flex-1"><Slider.Range className="absolute h-full bg-chart-4/25" /></Slider.Track><Slider.Thumb aria-label="Awal rentang" className={handle} /><Slider.Thumb aria-label="Akhir rentang" className={handle} /></Slider.Root>
      </div>
    </figure>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi grafik', min: 100, max: 220, step: 10, default: 170, unit: ' px' },
} satisfies Controls

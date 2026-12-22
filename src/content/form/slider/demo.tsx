import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Slider } from 'radix-ui'

const thumb = 'block size-6 rounded-full border-2 border-chart-2 bg-white shadow'

export default function PriceRange({ step = 10, thickness = 6 }) {
  const [range, setRange] = useState([80, 240])
  return (
    <div className="w-full max-w-72 text-sm">
      <div className="mb-3 flex justify-between"><span className="font-medium">Harga</span><output className="tabular-nums">Rp{range[0]} rb - Rp{range[1]} rb</output></div>
      <Slider.Root value={range} onValueChange={setRange} min={0} max={400} step={step} minStepsBetweenThumbs={1} className="relative flex h-6 touch-none items-center">
        <Slider.Track style={{ height: thickness }} className="relative flex-1 rounded-full bg-muted"><Slider.Range className="absolute h-full rounded-full bg-chart-2" /></Slider.Track>
        <Slider.Thumb aria-label="Harga terendah" className={thumb} />
        <Slider.Thumb aria-label="Harga tertinggi" className={thumb} />
      </Slider.Root>
    </div>
  )
}

export const controls = {
  step: { type: 'range', label: 'Langkah', min: 5, max: 50, step: 5, default: 10 },
  thickness: { type: 'range', label: 'Ketebalan', min: 2, max: 18, step: 1, default: 6, unit: ' px' },
} satisfies Controls

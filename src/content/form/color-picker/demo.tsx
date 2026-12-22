import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function ColorPicker({ lightness = 68, chroma = 15 }) {
  const [hue, setHue] = useState(35)
  const color = `oklch(${lightness}% ${chroma / 100} ${hue})`
  const stops = Array.from({ length: 13 }, (_, i) => `oklch(${lightness}% ${chroma / 100} ${i * 30})`).join(',')
  return (
    <div className="w-full max-w-72 rounded-2xl border bg-card p-4 text-sm">
      <div className="h-28 rounded-xl" style={{ background: color }} />
      <label htmlFor="rona" className="mt-4 flex justify-between"><span className="font-medium">Rona</span><span className="tabular-nums">{hue}°</span></label>
      <input id="rona" type="range" min={0} max={360} value={hue} onChange={(e) => setHue(Number(e.target.value))} style={{ background: `linear-gradient(90deg, ${stops})` }} className="mt-2 h-4 w-full appearance-none rounded-full [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-3 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-transparent [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/.4)]" />
      <code className="mt-4 block rounded-lg bg-background px-3 py-2 font-mono text-xs">{color}</code>
    </div>
  )
}

export const controls = {
  lightness: { type: 'range', label: 'Terang', min: 20, max: 95, step: 1, default: 68, unit: ' %' },
  chroma: { type: 'range', label: 'Kekuatan warna', min: 0, max: 30, step: 1, default: 15 },
} satisfies Controls

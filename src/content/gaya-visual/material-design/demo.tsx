import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function MaterialDesign({ hue = 145, level = 2 }) {
  const [on, setOn] = useState([true, false, false])
  const c = (l: number, chroma: number) => `oklch(${l} ${chroma} ${hue})`
  return (
    <div style={{ background: c(0.97, 0.015), color: c(0.25, 0.03) }} className="w-76 rounded-[28px] p-5">
      <div style={{ background: c(0.95 - level * 0.012, 0.02 + level * 0.008), boxShadow: `0 ${level}px ${level * 3}px #0003` }} className="rounded-3xl p-5"><p className="text-xl">Ruang tamu</p><p className="mt-1 text-sm">Lampu, tirai, dan musik</p>
        <div className="mt-4 flex flex-wrap gap-2">{['Lampu', 'Tirai', 'Musik'].map((n, i) => <button key={n} aria-pressed={on[i]} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))} style={on[i] ? { background: c(0.86, 0.09) } : { outline: `1px solid ${c(0.6, 0.02)}`, outlineOffset: -1 }} className="rounded-lg px-4 py-2 text-sm font-medium">{on[i] && '✓ '}{n}</button>)}</div></div>
      <div className="mt-5 flex items-center justify-between"><button style={{ color: c(0.45, 0.13) }} className="rounded-full px-4 py-2.5 font-medium">Batal</button><button style={{ background: c(0.45, 0.13) }} className="rounded-full px-6 py-2.5 font-medium text-white">Simpan</button></div>
    </div>
  )
}

export const controls = {
  hue: { type: 'range', label: 'Rona sumber', min: 0, max: 360, step: 5, default: 145, unit: ' derajat' },
  level: { type: 'range', label: 'Ketinggian', min: 0, max: 5, step: 1, default: 2 },
} satisfies Controls

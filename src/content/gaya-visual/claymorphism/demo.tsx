import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function Claymorphism({ puff = 14, radius = 40, color = '#fda4af' }) {
  const [n, setN] = useState(6)
  const clay = (c: string) => ({ background: c, borderRadius: radius, boxShadow: `inset ${-puff * 0.5}px ${-puff * 0.6}px ${puff}px color-mix(in oklab, ${c} 70%, black), inset ${puff * 0.5}px ${puff * 0.6}px ${puff}px color-mix(in oklab, ${c} 35%, white), 0 ${puff * 1.2}px ${puff * 2}px color-mix(in oklab, ${c} 45%, transparent)` })
  return (
    <div className="grid w-full max-w-sm place-items-center rounded-3xl bg-[#ede9fe] p-9 text-[#3b0764]">
      <div style={clay(color)} className="w-60 p-6 text-center"><p className="font-semibold">Air putih hari ini</p><p className="my-3 text-6xl font-extrabold">{n}</p><button onClick={() => setN(n + 1)} style={clay('#fde68a')} className="px-6 py-3 font-bold transition-transform active:scale-94">Tambah gelas</button></div>
    </div>
  )
}

export const controls = {
  puff: { type: 'range', label: 'Ketebalan', min: 0, max: 30, step: 1, default: 14, unit: ' px' },
  radius: { type: 'range', label: 'Kebulatan', min: 8, max: 60, step: 2, default: 40, unit: ' px' },
  color: { type: 'color', label: 'Warna', default: '#fda4af' },
} satisfies Controls

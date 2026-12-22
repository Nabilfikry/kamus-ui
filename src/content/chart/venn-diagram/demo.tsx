import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const areas = [['Hanya kopi', 124], ['Keduanya', 58], ['Hanya teh', 86]] as const

export default function Venn({ distance = 105, opacity = 75 }) {
  const [active, setActive] = useState(1)
  const r = 80, a = 200 - distance / 2, b = 200 + distance / 2, h = Math.sqrt(r * r - (distance / 2) ** 2)
  const fade = (i: number) => (i === active ? 1 : opacity / 100)
  return (
    <figure className="w-full max-w-md">
      <Head title={`${areas[active][0]}: ${areas[active][1]} orang`} info="Dari 268 pembeli minggu ini" />
      <svg viewBox="0 0 400 200" role="group" aria-label="Pembeli kopi dan teh" fontSize="14" textAnchor="middle">
        <circle aria-label="Hanya kopi, 124" {...hit(() => setActive(0))} cx={a} cy="100" r={r} fill="var(--chart-3)" opacity={fade(0)} className="outline-none" /><circle aria-label="Hanya teh, 86" {...hit(() => setActive(2))} cx={b} cy="100" r={r} fill="var(--chart-2)" opacity={fade(2)} className="outline-none" />
        <path aria-label="Keduanya, 58" {...hit(() => setActive(1))} d={`M200 ${100 - h}A${r} ${r} 0 0 1 200 ${100 + h}A${r} ${r} 0 0 1 200 ${100 - h}`} fill="var(--chart-5)" className="outline-none" />
        <g pointerEvents="none" className="fill-white font-semibold"><text x={a - distance / 3} y="105">124</text><text x="200" y="105">58</text><text x={b + distance / 3} y="105">86</text></g>
        <g className="fill-foreground"><text x={a - 86} y="24">Kopi</text><text x={b + 86} y="24">Teh</text></g>
      </svg>
    </figure>
  )
}

export const controls = {
  distance: { type: 'range', label: 'Jarak pusat', min: 60, max: 150, step: 5, default: 105, unit: ' px' },
  opacity: { type: 'range', label: 'Kepekatan', min: 30, max: 100, step: 5, default: 75, unit: ' %' },
} satisfies Controls

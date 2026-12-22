import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const data = [['Arab Saudi', 88], ['Turki', 84], ['Finlandia', 81], ['Belanda', 77], ['Brasil', 73], ['Indonesia', 69], ['Jepang', 62]] as const

export default function Lollipop({ size = 7, thickness = 2 }) {
  const [active, setActive] = useState(5)
  return (
    <figure className="w-full max-w-md">
      <Head title="Skor contoh peminum kopi" info={`${data[active][0]}: ${data[active][1]}`} />
      <svg viewBox="0 0 400 224" role="group" aria-label="Skor tujuh negara" fontSize="13">
        {data.map(([name, value], i) => {
          const color = i === active ? 'var(--chart-4)' : 'var(--chart-1)'
          return (
            <g key={name} aria-label={`${name} ${value}`} {...hit(() => setActive(i))} transform={`translate(0 ${16 + i * 32})`} className="outline-none">
              <rect y="-16" width="400" height="32" fill="transparent" />
              <text x="80" y="4" textAnchor="end" className={i === active ? 'fill-foreground font-medium' : 'fill-muted-foreground'}>{name}</text>
              <path d={`M92 0H${92 + value * 3}`} stroke={color} strokeWidth={thickness} /><circle cx={92 + value * 3} r={size} fill={color} />
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran titik', min: 3, max: 13, step: 0.5, default: 7, unit: ' px' },
  thickness: { type: 'range', label: 'Tebal garis', min: 1, max: 8, step: 0.5, default: 2, unit: ' px' },
} satisfies Controls

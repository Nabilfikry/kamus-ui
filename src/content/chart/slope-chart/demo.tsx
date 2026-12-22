import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const data = [['Kopi', 72, 58], ['Teh', 44, 65], ['Jus', 30, 34], ['Susu', 20, 12]] as const

export default function SlopeChart({ thickness = 3 }) {
  const [active, setActive] = useState(1)
  const [name, from, to] = data[active]
  const y = (n: number) => 232 - n * 2.6
  return (
    <figure className="w-full max-w-sm">
      <Head title="Minuman pilihan pertama" info={`${name} ${to > from ? 'naik' : 'turun'} ${Math.abs(to - from)} poin`} />
      <svg viewBox="0 0 340 240" role="group" aria-label="Perubahan 2020 ke 2026" fontSize="13">
        <text x="90" y="12" textAnchor="middle" className="fill-muted-foreground">2020</text><text x="250" y="12" textAnchor="middle" className="fill-muted-foreground">2026</text>
        <path d="M90 26V225M250 26V225" stroke="var(--border)" />
        {data.map(([label, a, b], i) => {
          const color = i === active ? (b > a ? 'var(--chart-2)' : 'var(--chart-4)') : 'var(--muted-foreground)'
          return (
            <g key={label} aria-label={`${label} dari ${a} ke ${b}`} {...hit(() => setActive(i))} opacity={i === active ? 1 : 0.55} className="outline-none">
              <path d={`M90 ${y(a)}L250 ${y(b)}`} stroke="transparent" strokeWidth="22" />
              <path d={`M90 ${y(a)}L250 ${y(b)}`} stroke={color} strokeWidth={thickness} /><circle cx="90" cy={y(a)} r="5" fill={color} /><circle cx="250" cy={y(b)} r="5" fill={color} />
              <text x="78" y={y(a) + 4} textAnchor="end" className="fill-foreground">{label} {a}</text><text x="262" y={y(b) + 4} className="fill-foreground">{b} {label}</text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal garis', min: 1, max: 8, step: 0.5, default: 3, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const rows = [['60+', 28, 34], ['45-59', 46, 48], ['30-44', 62, 58], ['15-29', 71, 66], ['0-14', 54, 51]] as const

export default function Pyramid({ thickness = 24, gap = 56 }) {
  const [active, setActive] = useState(3)
  const [age, a, b] = rows[active]
  const w = (n: number) => (n / 75) * (200 - gap / 2)
  return (
    <figure className="w-full max-w-md">
      <Head title={`Umur ${age}`} info={`Laki-laki ${a} ribu, perempuan ${b} ribu`} />
      <svg viewBox="0 0 400 210" role="group" aria-label="Penduduk menurut umur" fontSize="13">
        <text x={200 - gap / 2} y="12" textAnchor="end" className="fill-foreground">Laki-laki</text><text x={200 + gap / 2} y="12" className="fill-foreground">Perempuan</text>
        {rows.map(([label, m, f], i) => (
          <g key={label} aria-label={`${label}: ${m} dan ${f} ribu`} {...hit(() => setActive(i))} transform={`translate(0 ${42 + i * 36})`} opacity={i === active ? 1 : 0.75} className="outline-none">
            <rect y="-18" width="400" height="36" fill="transparent" />
            <rect x={200 - gap / 2 - w(m)} y={-thickness / 2} width={w(m)} height={thickness} rx="3" fill="var(--chart-2)" /><rect x={200 + gap / 2} y={-thickness / 2} width={w(f)} height={thickness} rx="3" fill="var(--chart-3)" /><text x="200" y="5" textAnchor="middle" className="fill-foreground">{label}</text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal batang', min: 8, max: 34, step: 2, default: 24, unit: ' px' },
  gap: { type: 'range', label: 'Celah tengah', min: 50, max: 100, step: 2, default: 56, unit: ' px' },
} satisfies Controls

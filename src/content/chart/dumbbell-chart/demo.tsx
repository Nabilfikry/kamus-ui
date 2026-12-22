import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const data = [['Bayar', 48, 91], ['Cari', 55, 82], ['Daftar', 40, 63], ['Bantuan', 52, 60], ['Profil', 66, 71]] as const

export default function Dumbbell({ size = 7, thickness = 4 }) {
  const [active, setActive] = useState(0)
  const [name, before, after] = data[active]
  const x = (n: number) => 70 + (n - 30) * 4.5
  return (
    <figure className="w-full max-w-md text-sm">
      <Head title="Tugas yang berhasil diselesaikan" info={`${name}: ${before}% menjadi ${after}%, naik ${after - before} poin`} />
      <svg viewBox="0 0 400 200" role="group" aria-label="Sebelum dan sesudah" fontSize="13">
        {[40, 60, 80, 100].map((n) => <g key={n}><path d={`M${x(n)} 0V176`} stroke="var(--border)" /><text x={x(n)} y="194" textAnchor="middle" fontSize="11" className="fill-muted-foreground">{n}%</text></g>)}
        {data.map(([label, a, b], i) => (
          <g key={label} aria-label={`${label}, ${a} menjadi ${b} persen`} {...hit(() => setActive(i))} transform={`translate(0 ${18 + i * 35})`} opacity={i === active ? 1 : 0.65} className="outline-none">
            <rect y="-17" width="400" height="34" fill="transparent" />
            <text y="4" className="fill-foreground">{label}</text>
            <path d={`M${x(a)} 0H${x(b)}`} stroke="var(--input)" strokeWidth={thickness} />
            <circle cx={x(a)} r={size} fill="var(--background)" stroke="var(--chart-3)" strokeWidth="3" /><circle cx={x(b)} r={size + 1} fill="var(--chart-2)" />
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 flex gap-5"><span className="flex items-center gap-2"><span className="size-3 rounded-full border-3 border-chart-3" />Sebelum</span><span className="flex items-center gap-2"><span className="size-3 rounded-full bg-chart-2" />Sesudah</span></figcaption>
    </figure>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran titik', min: 3, max: 12, step: 0.5, default: 7, unit: ' px' },
  thickness: { type: 'range', label: 'Tebal garis', min: 1, max: 14, step: 1, default: 4, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const days = Array.from({ length: 26 * 7 }, (_, i) => (i % 7 > 4 ? (i * 13) % 3 : Math.max(0, Math.round(4 + 4 * Math.sin(i / 11) + ((i * 29) % 7) - 3))))
const total = days.reduce((a, b) => a + b, 0)
const date = (i: number) => new Date(2026, 5, 29 + i).toLocaleDateString('id', { day: 'numeric', month: 'long' })

export default function CalendarHeatmap({ size = 12, radius = 3 }) {
  const [info, setInfo] = useState(`${total} catatan dalam 26 minggu`)
  return (
    <figure className="max-w-full">
      <Head title="Catatan harian" info={info} />
      <div tabIndex={0} aria-label="Kalender aktivitas" role="group" className="overflow-x-auto pb-2">
        <div style={{ gridTemplateRows: `repeat(7, ${size}px)`, gridAutoColumns: size }} className="grid w-fit grid-flow-col gap-0.75">
          {days.map((n, i) => <span key={i} role="img" aria-label={`${date(i)}, ${n} catatan`} onPointerEnter={() => setInfo(`${date(i)}: ${n} catatan`)} style={{ borderRadius: radius, background: n ? `color-mix(in oklab, var(--chart-6) ${20 + n * 8}%, var(--muted))` : 'var(--muted)' }} />)}
        </div>
      </div>
      <figcaption className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">Sedikit{[0, 28, 52, 76, 100].map((n) => <span key={n} style={{ background: `color-mix(in oklab, var(--chart-6) ${n}%, var(--muted))` }} className="size-3 rounded-sm" />)}Banyak</figcaption>
    </figure>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran kotak', min: 7, max: 18, step: 1, default: 12, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 9, step: 1, default: 3, unit: ' px' },
} satisfies Controls

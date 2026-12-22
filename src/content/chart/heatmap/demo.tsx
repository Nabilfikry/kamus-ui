import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
const hours = Array.from({ length: 12 }, (_, i) => i + 8)
const value = (d: number, h: number) => Math.round(8 + 46 * Math.exp(-((h - (d > 4 ? 11 : 13)) ** 2) / (d > 4 ? 12 : 4)) + 34 * Math.exp(-((h - 18) ** 2) / 3) + ((d * 5 + h) % 7))

export default function Heatmap({ gap = 2, radius = 3, color = 'oranye' }) {
  const [info, setInfo] = useState('Sentuh kotak untuk melihat jumlahnya')
  const base = { oranye: 3, ungu: 5, hijau: 2 }[color]
  return (
    <figure className="w-full max-w-md text-xs">
      <Head title="Pengunjung per jam" info={info} />
      <div style={{ gap }} className="grid grid-cols-[2rem_repeat(12,1fr)] items-center">
        {days.map((day, d) => [
          <span key={day} className="text-muted-foreground">{day}</span>,
          ...hours.map((h) => <div key={h} role="img" aria-label={`${day} pukul ${h}, ${value(d, h)} orang`} {...hit(() => setInfo(`${day} pukul ${h}.00, ${value(d, h)} orang`))} style={{ borderRadius: radius, background: `color-mix(in oklab, var(--chart-${base}) ${6 + value(d, h) * 1.45}%, var(--muted))` }} className="aspect-square" />),
        ])}
        <span />{hours.map((h) => <span key={h} className="text-center text-muted-foreground">{h % 2 ? '' : h}</span>)}
      </div>
      <figcaption className="mt-3 flex items-center gap-2 text-muted-foreground">Sepi<span style={{ background: `linear-gradient(90deg, var(--muted), var(--chart-${base}))` }} className="h-2 w-28 rounded" />Ramai</figcaption>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak', min: 0, max: 6, step: 1, default: 2, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 14, step: 1, default: 3, unit: ' px' },
  color: { type: 'select', label: 'Warna', options: ['oranye', 'ungu', 'hijau'], default: 'oranye' },
} satisfies Controls

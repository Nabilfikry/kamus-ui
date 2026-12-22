import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const chapters = ['Pembuka', 'Bahan', 'Alat', 'Teknik', 'Hasil', 'Catatan']

export default function VerticalNav({ long = 56, falloff = 14 }) {
  const [active, setActive] = useState(1)
  const [hover, setHover] = useState<number | null>(null)
  const at = hover ?? active
  return (
    <nav aria-label="Bab" onPointerLeave={() => setHover(null)} className="w-52 text-sm">
      {chapters.map((name, i) => (
        <button key={name} aria-current={i === active ? 'location' : undefined} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} onClick={() => setActive(i)} className="flex h-9 w-full items-center gap-3 text-left">
          <span style={{ width: Math.max(12, long - Math.abs(i - at) * falloff) }} className={`h-0.75 rounded-full transition-[width] duration-200 ${i === active ? 'bg-chart-3' : 'bg-input'}`} />
          <span className={i === at ? 'font-medium' : 'text-muted-foreground'}>{name}</span>
        </button>
      ))}
    </nav>
  )
}

export const controls = {
  long: { type: 'range', label: 'Panjang garis', min: 24, max: 110, step: 4, default: 56, unit: ' px' },
  falloff: { type: 'range', label: 'Penurunan', min: 0, max: 40, step: 2, default: 14, unit: ' px' },
} satisfies Controls

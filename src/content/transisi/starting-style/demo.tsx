import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function EntryAnimation({ duration = 500, distance = 16 }) {
  const [items, setItems] = useState([1])
  return (
    <div className="w-full max-w-xs text-sm">
      <button type="button" onClick={() => setItems((list) => [...list.slice(-2), list[list.length - 1] + 1])} className="rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground">
        Tambah kartu
      </button>
      <ul className="mt-3 space-y-2">
        {items.map((n) => (
          <li key={n} style={{ transitionDuration: `${duration}ms`, ['--from' as string]: `${distance}px` }} className="rounded-xl border bg-card p-3 transition-[opacity,translate] motion-reduce:transition-none starting:translate-y-(--from) starting:opacity-0">
            Kartu {n}
          </li>
        ))}
      </ul>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 100, max: 1500, step: 100, default: 500, unit: 'ms' },
  distance: { type: 'range', label: 'Jarak', min: 0, max: 48, step: 4, default: 16, unit: 'px' },
} satisfies Controls

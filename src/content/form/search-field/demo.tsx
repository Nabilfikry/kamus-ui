import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { Search, X } from 'lucide-react'

export default function SearchField({ closed = 120, opened = 280, duration = 300 }) {
  const [query, setQuery] = useState('')
  const [focus, setFocus] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  return (
    <search
      style={{ width: focus || query ? opened : closed, transitionDuration: `${duration}ms` }}
      className="flex h-11 max-w-full items-center gap-2.5 rounded-full border border-input bg-card px-4 transition-[width] ease-out focus-within:border-ring"
    >
      <Search className="size-4 shrink-0 text-chart-3" />
      <input ref={input} aria-label="Cari resep" placeholder="Cari resep" value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm" />
      {query && <button aria-label="Hapus pencarian" onClick={() => { setQuery(''); input.current?.focus() }}><X className="size-4 text-muted-foreground" /></button>}
    </search>
  )
}

export const controls = {
  closed: { type: 'range', label: 'Lebar tertutup', min: 100, max: 200, step: 10, default: 120, unit: ' px' },
  opened: { type: 'range', label: 'Lebar terbuka', min: 200, max: 360, step: 10, default: 280, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0, max: 800, step: 50, default: 300, unit: ' ms' },
} satisfies Controls

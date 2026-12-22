import type { Controls } from '@/lib/controls'
import { useEffect, useRef, useState } from 'react'
import { LoaderCircle } from 'lucide-react'

export default function InfiniteLoader({ margin = 60, wait = 700 }) {
  const [count, setCount] = useState(8)
  const list = useRef<HTMLUListElement>(null)
  const end = useRef<HTMLLIElement>(null)
  const full = count >= 48
  useEffect(() => {
    if (full) return
    let id = 0
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting && !id) id = window.setTimeout(() => setCount(count + 8), wait) }, { root: list.current, rootMargin: `${margin}px` })
    observer.observe(end.current!)
    return () => { observer.disconnect(); clearTimeout(id) }
  }, [count, full, margin, wait])
  return (
    <ul ref={list} tabIndex={0} aria-label="Lagu" className="h-80 w-full max-w-xs overflow-y-auto rounded-2xl border bg-card px-4">
      {Array.from({ length: count }, (_, i) => <li key={i} className="flex items-center gap-3 border-b py-3 text-sm font-medium"><span className={`size-9 rounded-lg ${['bg-chart-4', 'bg-chart-3', 'bg-chart-2', 'bg-chart-5', 'bg-chart-6'][i % 5]}`} />Lagu {i + 1}</li>)}
      <li ref={end} role="status" className="flex h-14 items-center justify-center gap-2 text-sm text-muted-foreground">{full ? 'Sudah semua' : <><LoaderCircle className="size-4 animate-spin" />Memuat lagu</>}</li>
    </ul>
  )
}

export const controls = {
  margin: { type: 'range', label: 'Mulai sebelum akhir', min: 0, max: 300, step: 20, default: 60, unit: ' px' },
  wait: { type: 'range', label: 'Waktu server', min: 100, max: 3000, step: 100, default: 700, unit: ' ms' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useEffect, useRef, useState } from 'react'

const colors = ['bg-chart-1', 'bg-chart-2', 'bg-chart-3', 'bg-chart-4', 'bg-chart-5', 'bg-chart-6']

export default function InfiniteScroll({ delay = 700, batch = 4 }) {
  const box = useRef<HTMLDivElement>(null)
  const end = useRef<HTMLParagraphElement>(null)
  const [count, setCount] = useState(6)
  useEffect(() => {
    let timer = 0
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) timer = window.setTimeout(() => setCount((n) => n + batch), delay) },
      { root: box.current },
    )
    observer.observe(end.current!)
    return () => { observer.disconnect(); clearTimeout(timer) }
  }, [count, delay, batch])
  return (
    <div ref={box} tabIndex={0} className="h-full overflow-y-auto p-5">
      <ul className="mx-auto max-w-sm space-y-3 text-sm">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="flex items-center gap-3 rounded-xl border bg-card p-3"><span className={`size-10 rounded-lg ${colors[i % 6]}`} />Foto ke-{i + 1}</li>
        ))}
      </ul>
      <p ref={end} aria-live="polite" className="py-6 text-center text-sm text-muted-foreground">Memuat lagi…</p>
    </div>
  )
}

export const controls = {
  delay: { type: 'range', label: 'Lama memuat', min: 100, max: 3000, step: 100, default: 700, unit: ' ms' },
  batch: { type: 'range', label: 'Jumlah per muat', min: 1, max: 12, step: 1, default: 4 },
} satisfies Controls

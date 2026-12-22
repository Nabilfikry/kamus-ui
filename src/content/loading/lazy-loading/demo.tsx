import type { Controls } from '@/lib/controls'
import { useEffect, useRef, useState } from 'react'

const total = 12
const colors = ['#f59e0b,#b91c1c', '#22d3ee,#1e3a8a', '#a3e635,#166534', '#f472b6,#6d28d9', '#fde047,#ea580c', '#5eead4,#0f766e']

export default function LazyLoading({ margin = 0, duration = 0.5 }) {
  const list = useRef<HTMLUListElement>(null)
  const [seen, setSeen] = useState<number[]>([])
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => { const now = entries.filter((e) => e.isIntersecting).map((e) => Number((e.target as HTMLElement).dataset.i)); setSeen((s) => [...new Set([...s, ...now])]) }, { root: list.current, rootMargin: `${margin}px` })
    for (const el of list.current!.children) observer.observe(el)
    return () => observer.disconnect()
  }, [margin])
  return (
    <div className="w-full max-w-xs">
      <p className="mb-3 text-sm font-medium tabular-nums">{seen.length} dari {total} gambar diunduh</p>
      <ul ref={list} tabIndex={0} aria-label="Galeri" className="grid h-72 grid-cols-2 gap-2 overflow-y-auto">
        {Array.from({ length: total }, (_, i) => <li key={i} data-i={i} className="h-28 overflow-hidden rounded-xl bg-muted"><div style={{ background: `linear-gradient(135deg, ${colors[i % 6]})`, opacity: seen.includes(i) ? 1 : 0, scale: seen.includes(i) ? 1 : 1.15, transition: `all ${duration}s` }} className="size-full" /></li>)}
      </ul>
    </div>
  )
}

export const controls = {
  margin: { type: 'range', label: 'Mulai lebih awal', min: 0, max: 300, step: 20, default: 0, unit: ' px' },
  duration: { type: 'range', label: 'Durasi muncul', min: 0, max: 2, step: 0.1, default: 0.5, unit: ' detik' },
} satisfies Controls

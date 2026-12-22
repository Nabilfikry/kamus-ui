import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ total = 12, shape = 'lingkaran' }) {
  const [raw, setPage] = useState(5)
  const page = Math.min(raw, total)
  const start = Math.max(2, Math.min(page - 1, total - 4))
  const middle = total <= 7 ? Array.from({ length: Math.max(0, total - 2) }, (_, i) => i + 2) : page < 5 ? [2, 3, 4, 5] : page > total - 4 ? [total - 4, total - 3, total - 2, total - 1] : [start, start + 1, start + 2]
  const cell = `grid size-9 place-items-center text-sm tabular-nums hover:bg-muted disabled:opacity-30 ${shape === 'lingkaran' ? 'rounded-full' : 'rounded-lg'}`
  const number = (n: number) => <button key={n} aria-label={`Halaman ${n}`} aria-current={n === page ? 'page' : undefined} onClick={() => setPage(n)} className={`${cell} aria-[current]:bg-[#6d28d9] aria-[current]:text-white`}>{n}</button>
  return (
    <nav aria-label="Halaman" className="flex flex-wrap items-center justify-center gap-0.5">
      <button aria-label="Sebelumnya" disabled={page === 1} onClick={() => setPage(page - 1)} className={cell}><ChevronLeft className="size-4" /></button>
      {number(1)}
      {total > 7 && page >= 5 && <span className="w-6 text-center">…</span>}
      {middle.map(number)}
      {total > 7 && page <= total - 4 && <span className="w-6 text-center">…</span>}
      {total > 1 && number(total)}
      <button aria-label="Berikutnya" disabled={page === total} onClick={() => setPage(page + 1)} className={cell}><ChevronRight className="size-4" /></button>
    </nav>
  )
}

export const controls = {
  total: { type: 'range', label: 'Jumlah halaman', min: 3, max: 40, step: 1, default: 12 },
  shape: { type: 'select', label: 'Bentuk', options: ['lingkaran', 'kotak'], default: 'lingkaran' },
} satisfies Controls

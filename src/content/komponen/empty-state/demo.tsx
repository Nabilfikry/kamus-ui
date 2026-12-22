import { useState } from 'react'
import { Plus } from 'lucide-react'

export default function EmptyState() {
  const [notes, setNotes] = useState(0)
  if (notes > 0)
    return (
      <div className="w-full max-w-xs space-y-2 text-sm">
        {Array.from({ length: notes }, (_, i) => (
          <p key={i} className="rounded-xl border bg-card px-4 py-3">Catatan {i + 1}</p>
        ))}
        <button onClick={() => setNotes(0)} className="px-4 py-1 text-link">Kosongkan lagi</button>
      </div>
    )
  return (
    <div className="max-w-xs text-center">
      <svg viewBox="0 0 120 80" className="mx-auto h-24" aria-hidden>
        <rect x="18" y="16" width="46" height="56" rx="6" className="fill-chart-3" transform="rotate(-10 41 44)" />
        <rect x="54" y="12" width="46" height="56" rx="6" className="fill-chart-2" transform="rotate(8 77 40)" />
        <rect x="37" y="14" width="46" height="58" rx="6" className="fill-card stroke-input" />
        <path d="M46 30h28M46 40h28M46 50h16" className="stroke-input" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <h3 className="mt-4 font-medium">Belum ada catatan</h3>
      <p className="mt-1 text-sm text-muted-foreground">Catatan rapat dan ide Anda akan muncul di sini.</p>
      <button onClick={() => setNotes(1)} className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground">
        <Plus className="size-4" /> Tulis catatan
      </button>
    </div>
  )
}

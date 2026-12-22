import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Pencil } from 'lucide-react'

export default function InlineEdit({ size = 26 }) {
  const [text, setText] = useState('Rencana liburan')
  const [draft, setDraft] = useState<string | null>(null)
  const style = { fontSize: size }
  const save = () => { if (draft?.trim()) setText(draft.trim()); setDraft(null) }
  const box = 'w-full rounded-lg border px-3 py-1.5 text-left font-semibold tracking-tight'
  return (
    <div className="w-full max-w-80">
      {draft === null ? (
        <button style={style} onClick={() => setDraft(text)} className={`${box} group flex items-center justify-between border-transparent hover:border-input`}>
          {text}
          <Pencil aria-label="Ubah" className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
        </button>
      ) : (
        <input autoFocus aria-label="Judul" style={style} value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={save} onKeyDown={(e) => { if (e.key === 'Enter') save(); if (e.key === 'Escape') setDraft(null) }} className={`${box} border-chart-5 bg-transparent outline-none ring-2 ring-chart-5/40`} />
      )}
      <p className="mt-2 px-3 text-sm text-muted-foreground">Enter menyimpan, Esc membatalkan.</p>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran teks', min: 16, max: 40, step: 2, default: 26, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { X } from 'lucide-react'

const colors = ['bg-chart-1/20', 'bg-chart-2/20', 'bg-chart-3/20', 'bg-chart-4/20', 'bg-chart-5/20']

export default function TagInput({ max = 6 }) {
  const [tags, setTags] = useState(['tipografi', 'warna'])
  const [text, setText] = useState('')
  const add = (raw: string) => {
    const next = raw.split(',').map((tag) => tag.trim()).filter(Boolean)
    setTags([...new Set([...tags, ...next])].slice(0, max))
    setText('')
  }
  return (
    <div className="w-full max-w-80 text-sm">
      <label htmlFor="topik" className="font-medium">Topik</label>
      <div className="mt-1.5 flex flex-wrap gap-1.5 rounded-xl border border-input p-2 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40">
        {tags.map((tag, i) => (
          <span key={tag} className={`flex items-center gap-1 rounded-md py-1 pr-1 pl-2.5 ${colors[i % colors.length]}`}>
            {tag}
            <button aria-label={`Hapus ${tag}`} onClick={() => setTags(tags.filter((t) => t !== tag))} className="rounded p-0.5 hover:bg-foreground/15"><X className="size-3.5" /></button>
          </span>
        ))}
        <input
          id="topik"
          value={text}
          disabled={tags.length >= max}
          onChange={(e) => (e.target.value.includes(',') ? add(e.target.value) : setText(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); add(text) }
            if (e.key === 'Backspace' && !text) setTags(tags.slice(0, -1))
          }}
          className="h-7 min-w-20 flex-1 bg-transparent px-1.5 text-base outline-none sm:text-sm"
        />
      </div>
      <p className="mt-1.5 text-muted-foreground">{tags.length} dari {max}. Tekan Enter untuk menambah.</p>
    </div>
  )
}

export const controls = {
  max: { type: 'range', label: 'Batas', min: 2, max: 10, step: 1, default: 6 },
} satisfies Controls

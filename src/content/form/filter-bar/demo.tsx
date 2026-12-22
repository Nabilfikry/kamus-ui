import { useState } from 'react'

const items = [
  { name: 'Mug', color: 'Teal', swatch: 'bg-chart-2' }, { name: 'Teko', color: 'Teal', swatch: 'bg-chart-2' },
  { name: 'Mug', color: 'Oranye', swatch: 'bg-chart-3' }, { name: 'Piring', color: 'Oranye', swatch: 'bg-chart-3' },
  { name: 'Piring', color: 'Ungu', swatch: 'bg-chart-5' }, { name: 'Mug', color: 'Ungu', swatch: 'bg-chart-5' },
]

export default function FilterBar() {
  const [picked, setPicked] = useState<string[]>(['Mug'])
  const groups = [[...new Set(items.map((i) => i.name))], [...new Set(items.map((i) => i.color))]]
  const fits = (item: (typeof items)[number], filters: string[]) => groups.every((group) => { const on = group.filter((o) => filters.includes(o)); return !on.length || on.includes(item.name) || on.includes(item.color) })
  const results = items.filter((item) => fits(item, picked))
  return (
    <div className="w-full max-w-sm text-sm">
      {groups.map((group, g) => (
        <div key={g} className="mb-2 flex flex-wrap gap-1.5">
          {group.map((option) => {
            const others = picked.filter((p) => !group.includes(p))
            const count = items.filter((item) => fits(item, [...others, option])).length
            const on = picked.includes(option)
            return <button key={option} aria-pressed={on} disabled={!count && !on} onClick={() => setPicked(on ? picked.filter((p) => p !== option) : [...picked, option])} className={`h-8 rounded-full border px-3 disabled:opacity-40 ${on ? 'border-chart-1 bg-chart-1/20' : 'border-input'}`}>{option} <span className="text-muted-foreground">{count}</span></button>
          })}
        </div>
      ))}
      <p aria-live="polite" className="mt-4 mb-2 text-muted-foreground">{results.length} barang</p>
      <ul className="grid grid-cols-3 gap-2">
        {results.map((item, i) => <li key={i} className="rounded-xl border bg-card p-3"><span className={`mb-2 block h-8 rounded-md ${item.swatch}`} />{item.name}</li>)}
      </ul>
    </div>
  )
}

import { useState } from 'react'
import { ChevronDown, ChevronUp, GripVertical } from 'lucide-react'
import { Reorder } from 'motion/react'

const colors: Record<string, string> = { Desain: 'bg-chart-5', Riset: 'bg-chart-3', Kode: 'bg-chart-1', Uji: 'bg-chart-2' }

export default function SortableList() {
  const [items, setItems] = useState(['Riset', 'Desain', 'Kode', 'Uji'])
  const shift = (from: number, by: number) => {
    const next = [...items]
    next.splice(from + by, 0, next.splice(from, 1)[0])
    setItems(next)
  }
  return (
    <Reorder.Group axis="y" values={items} onReorder={setItems} className="w-full max-w-72 space-y-2 text-sm">
      {items.map((item, i) => (
        <Reorder.Item key={item} value={item} whileDrag={{ scale: 1.03, boxShadow: '0 12px 30px rgb(0 0 0 / .3)' }} className="flex cursor-grab items-center gap-3 rounded-xl border bg-card px-3 py-2.5 select-none active:cursor-grabbing">
          <GripVertical className="size-4 text-muted-foreground" />
          <span className={`size-2.5 rounded-full ${colors[item]}`} />
          <span className="flex-1 font-medium">{item}</span>
          <button aria-label={`Naikkan ${item}`} disabled={i === 0} onClick={() => shift(i, -1)} className="disabled:opacity-25"><ChevronUp className="size-4" /></button>
          <button aria-label={`Turunkan ${item}`} disabled={i === items.length - 1} onClick={() => shift(i, 1)} className="disabled:opacity-25"><ChevronDown className="size-4" /></button>
        </Reorder.Item>
      ))}
    </Reorder.Group>
  )
}

import { useState } from 'react'
import { SmilePlus } from 'lucide-react'
import { Popover } from 'radix-ui'

const emoji = [['👍', 'jempol'], ['🎉', 'perayaan'], ['😂', 'tertawa'], ['😮', 'kaget'], ['🙏', 'terima kasih'], ['🔥', 'api'], ['👀', 'mata'], ['☕', 'kopi']]

export default function Reactions() {
  const [counts, setCounts] = useState<Record<string, number>>({ '👍': 3, '🎉': 1 })
  const [mine, setMine] = useState<string[]>([])
  const toggle = (icon: string) => {
    const on = mine.includes(icon)
    setMine(on ? mine.filter((m) => m !== icon) : [...mine, icon])
    setCounts({ ...counts, [icon]: (counts[icon] ?? 0) + (on ? -1 : 1) })
  }
  return (
    <div className="w-full max-w-72 text-sm">
      <p className="rounded-2xl rounded-bl-sm border bg-card px-4 py-3">Versi baru sudah terbit!</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {Object.entries(counts).filter(([, n]) => n > 0).map(([icon, n]) => (
          <button key={icon} aria-pressed={mine.includes(icon)} aria-label={`${icon} ${n} orang`} onClick={() => toggle(icon)} className={`h-8 rounded-full border px-2.5 tabular-nums ${mine.includes(icon) ? 'border-chart-3 bg-chart-3/20' : 'bg-card'}`}>{icon} {n}</button>
        ))}
        <Popover.Root>
          <Popover.Trigger aria-label="Tambah reaksi" className="grid h-8 w-9 place-items-center rounded-full border hover:bg-muted"><SmilePlus className="size-4" /></Popover.Trigger>
          <Popover.Portal>
            <Popover.Content sideOffset={6} className="z-50 grid grid-cols-4 gap-1 rounded-2xl border bg-popover p-2 shadow-xl">
              {emoji.map(([icon, name]) => <Popover.Close key={icon} aria-label={name} onClick={() => toggle(icon)} className="grid size-10 place-items-center rounded-lg text-xl hover:bg-muted">{icon}</Popover.Close>)}
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </div>
  )
}

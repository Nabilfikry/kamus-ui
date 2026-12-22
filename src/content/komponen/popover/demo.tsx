import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Popover } from 'radix-ui'

const colors = ['bg-chart-1', 'bg-chart-2', 'bg-chart-3', 'bg-chart-4', 'bg-chart-5', 'bg-chart-6']
const names = ['Biru', 'Teal', 'Kuning tua', 'Merah muda', 'Ungu', 'Hijau']

export default function ColorPopover({ side = 'bottom', arrow = true }) {
  const [active, setActive] = useState(2)
  return (
    <Popover.Root>
      <Popover.Trigger className="flex h-10 items-center gap-2.5 rounded-full border border-input px-4 text-sm font-medium hover:bg-muted">
        <span className={`size-4 rounded-full ${colors[active]}`} /> Warna label
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content side={side as 'top' | 'right' | 'bottom' | 'left'} sideOffset={8} className="z-50 rounded-2xl border bg-popover p-3 shadow-xl outline-none">
          <div className="grid grid-cols-3 gap-2">
            {colors.map((color, i) => (
              <button
                key={color}
                aria-label={names[i]}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={`size-9 rounded-full ${color} ${active === i ? 'ring-2 ring-foreground ring-offset-2 ring-offset-popover' : ''}`}
              />
            ))}
          </div>
          {arrow && <Popover.Arrow className="fill-popover" />}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

export const controls = {
  side: { type: 'select', label: 'Sisi', options: ['top', 'right', 'bottom', 'left'], default: 'bottom' },
  arrow: { type: 'toggle', label: 'Panah', default: true },
} satisfies Controls

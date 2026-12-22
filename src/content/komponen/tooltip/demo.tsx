import type { Controls } from '@/lib/controls'
import { Bold, Italic, Link } from 'lucide-react'
import { Tooltip } from 'radix-ui'

const tools = [
  { label: 'Tebal', keys: 'Ctrl B', Icon: Bold },
  { label: 'Miring', keys: 'Ctrl I', Icon: Italic },
  { label: 'Tautan', keys: 'Ctrl L', Icon: Link },
]

export default function TooltipDemo({ delay = 300, side = 'top' }) {
  return (
    <Tooltip.Provider delayDuration={delay}>
      <div className="flex gap-1 rounded-xl border bg-card p-1">
        {tools.map(({ label, keys, Icon }) => (
          <Tooltip.Root key={label}>
            <Tooltip.Trigger aria-label={label} className="grid size-10 place-items-center rounded-lg hover:bg-muted">
              <Icon className="size-4" />
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side={side as 'top' | 'right' | 'bottom' | 'left'}
                sideOffset={6}
                className="z-50 rounded-lg bg-foreground px-2.5 py-1.5 text-xs font-medium text-background"
              >
                {label} <span className="ml-1 opacity-70">{keys}</span>
                <Tooltip.Arrow className="fill-foreground" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        ))}
      </div>
    </Tooltip.Provider>
  )
}

export const controls = {
  delay: { type: 'range', label: 'Jeda muncul', min: 0, max: 1200, step: 50, default: 300, unit: ' ms' },
  side: { type: 'select', label: 'Posisi', options: ['top', 'right', 'bottom', 'left'], default: 'top' },
} satisfies Controls

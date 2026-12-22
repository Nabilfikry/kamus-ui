import type { Controls } from '@/lib/controls'
import { Check, ChevronDown } from 'lucide-react'
import { Select } from 'radix-ui'

const labels = [['Mendesak', 'bg-chart-4'], ['Penting', 'bg-chart-3'], ['Biasa', 'bg-chart-1'], ['Nanti', 'bg-chart-2']]

export default function PrioritySelect({ width = 220 }) {
  return (
    <div style={{ width }} className="text-sm">
      <label id="prioritas" className="mb-1.5 block font-medium">Prioritas</label>
      <Select.Root defaultValue="Penting">
        <Select.Trigger aria-labelledby="prioritas" className="flex h-11 w-full items-center justify-between rounded-xl border border-input bg-background px-3">
          <Select.Value />
          <ChevronDown className="size-4 text-muted-foreground" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Content position="popper" sideOffset={6} className="z-50 w-(--radix-select-trigger-width) rounded-xl border bg-popover p-1 text-sm shadow-xl">
            <Select.Viewport>
              {labels.map(([name, color]) => (
                <Select.Item key={name} value={name} className="flex cursor-pointer items-center rounded-lg px-2.5 py-2 outline-none data-highlighted:bg-accent">
                  <Select.ItemText><span className="flex items-center gap-2.5"><span className={`size-2.5 rounded-full ${color}`} />{name}</span></Select.ItemText>
                  <Select.ItemIndicator className="ml-auto"><Check className="size-4" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}

export const controls = {
  width: { type: 'range', label: 'Lebar', min: 160, max: 320, step: 10, default: 220, unit: ' px' },
} satisfies Controls

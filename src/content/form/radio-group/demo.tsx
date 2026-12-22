import type { Controls } from '@/lib/controls'
import { RadioGroup } from 'radix-ui'

export default function Shipping({ direction = 'vertikal' }) {
  return (
    <fieldset className="text-sm">
      <legend className="mb-3 font-medium">Pengiriman</legend>
      <RadioGroup.Root defaultValue="Reguler" aria-label="Pengiriman" className={`flex gap-4 ${direction === 'vertikal' ? 'flex-col' : 'flex-wrap'}`}>
        {['Hemat', 'Reguler', 'Kilat'].map((name) => (
          <label key={name} className="flex items-center gap-3">
            <RadioGroup.Item value={name} className="grid size-5 place-items-center rounded-full border border-input data-[state=checked]:border-chart-4">
              <RadioGroup.Indicator className="size-2.5 rounded-full bg-chart-4" />
            </RadioGroup.Item>
            {name}
          </label>
        ))}
      </RadioGroup.Root>
    </fieldset>
  )
}

export const controls = {
  direction: { type: 'select', label: 'Arah', options: ['vertikal', 'horizontal'], default: 'vertikal' },
} satisfies Controls

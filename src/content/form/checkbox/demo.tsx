import { useState } from 'react'
import { Check, Minus } from 'lucide-react'
import { Checkbox } from 'radix-ui'

const all = ['Kopi', 'Teh', 'Cokelat']
const box = 'grid size-5 shrink-0 place-items-center rounded-md border border-input text-white data-[state=checked]:border-transparent data-[state=checked]:bg-[#0f766e] data-[state=indeterminate]:border-transparent data-[state=indeterminate]:bg-[#0f766e] [&_svg]:size-3.5'

export default function CheckboxGroup() {
  const [picked, setPicked] = useState(['Kopi'])
  const state = picked.length === all.length ? true : picked.length ? 'indeterminate' : false
  return (
    <fieldset className="text-sm">
      <legend className="mb-3 font-medium">Minuman yang dijual</legend>
      <label className="flex items-center gap-3">
        <Checkbox.Root checked={state} onCheckedChange={() => setPicked(state === true ? [] : all)} className={box}>
          <Checkbox.Indicator>{state === 'indeterminate' ? <Minus strokeWidth={3} /> : <Check strokeWidth={3} />}</Checkbox.Indicator>
        </Checkbox.Root>
        Semua
      </label>
      <div className="mt-3 ml-2.5 space-y-3 border-l pl-5">
        {all.map((name) => (
          <label key={name} className="flex items-center gap-3">
            <Checkbox.Root checked={picked.includes(name)} onCheckedChange={(on) => setPicked(on ? [...picked, name] : picked.filter((p) => p !== name))} className={box}>
              <Checkbox.Indicator><Check strokeWidth={3} /></Checkbox.Indicator>
            </Checkbox.Root>
            {name}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

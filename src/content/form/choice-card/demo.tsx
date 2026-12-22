import type { Controls } from '@/lib/controls'
const plans = [
  { name: 'Pribadi', text: 'Untuk satu orang', price: 'Gratis' },
  { name: 'Tim', text: 'Sampai 10 anggota', price: 'Rp90 rb' },
  { name: 'Usaha', text: 'Tanpa batas anggota', price: 'Rp290 rb' },
]

export default function ChoiceCards({ gap = 10, radius = 14 }) {
  return (
    <fieldset className="w-full max-w-80 text-sm">
      <legend className="mb-3 font-medium">Pilih paket</legend>
      <div style={{ gap }} className="grid">
        {plans.map((plan, i) => (
          <label key={plan.name} style={{ borderRadius: radius }} className="flex cursor-pointer items-center gap-3 border border-input p-4 has-checked:border-chart-5 has-checked:bg-chart-5/10 has-focus-visible:outline-2 has-focus-visible:outline-ring">
            <input type="radio" name="paket" defaultChecked={i === 1} className="size-4.5 accent-chart-5" />
            <span className="flex-1"><span className="block font-medium">{plan.name}</span><span className="text-muted-foreground">{plan.text}</span></span>
            <span className="font-medium">{plan.price}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak', min: 0, max: 24, step: 2, default: 10, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 28, step: 2, default: 14, unit: ' px' },
} satisfies Controls

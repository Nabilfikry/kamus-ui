import { useState } from 'react'

const models = [
  { name: 'Ringan', use: 'Ringkasan dan jawaban cepat', speed: 5, depth: 2 },
  { name: 'Seimbang', use: 'Pekerjaan sehari-hari', speed: 4, depth: 4 },
  { name: 'Mendalam', use: 'Analisis dan kode rumit', speed: 2, depth: 5 },
]
const Bars = ({ name, value, color }: { name: string; value: number; color: string }) => (
  <span className="flex items-center gap-2 text-xs"><span className="w-12 text-muted-foreground">{name}</span><span className="sr-only">{value} dari 5</span>{[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-1.5 w-4 rounded-full ${n <= value ? color : 'bg-muted'}`} />)}</span>
)

export default function ModelSelector() {
  const [active, setActive] = useState('Seimbang')
  return (
    <fieldset className="w-full max-w-sm space-y-2 text-sm">
      <legend className="mb-3 font-medium">Mode jawaban</legend>
      {models.map(({ name, use, speed, depth }) => (
        <label key={name} className="flex cursor-pointer items-center gap-4 rounded-xl border bg-card p-3.5 has-checked:border-chart-4 has-focus-visible:outline-2 has-focus-visible:outline-ring">
          <input type="radio" name="mode" checked={active === name} onChange={() => setActive(name)} className="size-4 accent-chart-4" />
          <span className="flex-1 font-medium">{name}<span className="block text-xs font-normal text-muted-foreground">{use}</span></span>
          <span className="space-y-1.5"><Bars name="Cepat" value={speed} color="bg-chart-2" /><Bars name="Teliti" value={depth} color="bg-chart-5" /></span>
        </label>
      ))}
    </fieldset>
  )
}

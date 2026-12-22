import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const levels = [['Terlalu pendek', 'bg-chart-4'], ['Lemah', 'bg-chart-3'], ['Cukup', 'bg-chart-1'], ['Kuat', 'bg-chart-2']]

export default function PasswordInput({ minimum = 8 }) {
  const [value, setValue] = useState('kopi pagi')
  const [show, setShow] = useState(false)
  const level = value.length < minimum ? 0 : Math.min(3, 1 + Math.floor((value.length - minimum) / 4))
  return (
    <div className="w-full max-w-72 text-sm">
      <label htmlFor="sandi" className="font-medium">Kata sandi baru</label>
      <div className="mt-1.5 flex rounded-xl border border-input focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40">
        <input id="sandi" type={show ? 'text' : 'password'} autoComplete="new-password" value={value} onChange={(e) => setValue(e.target.value)} aria-describedby="kuat" className="h-11 min-w-0 flex-1 bg-transparent px-3 text-base outline-none" />
        <button aria-label="Lihat kata sandi" aria-pressed={show} onClick={() => setShow(!show)} className="px-3 text-muted-foreground">{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
      </div>
      <div className="mt-2.5 flex gap-1.5">
        {levels.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${value && i <= level ? levels[level][1] : 'bg-muted'}`} />)}
      </div>
      <p id="kuat" aria-live="polite" className="mt-1.5 h-5 text-muted-foreground">{value && levels[level][0]}</p>
    </div>
  )
}

export const controls = {
  minimum: { type: 'range', label: 'Panjang minimum', min: 6, max: 16, step: 1, default: 8 },
} satisfies Controls

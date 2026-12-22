import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Star } from 'lucide-react'

export default function Rating({ count = 5, size = 34 }) {
  const [value, setValue] = useState(3)
  const [hover, setHover] = useState(0)
  return (
    <fieldset className="text-center text-sm">
      <legend className="mx-auto mb-3 font-medium">Bagaimana kopinya?</legend>
      <div onPointerLeave={() => setHover(0)} className="flex justify-center">
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
          <label key={n} onPointerEnter={() => setHover(n)} className="cursor-pointer rounded-lg p-1 has-focus-visible:outline-2 has-focus-visible:outline-ring">
            <input type="radio" name="nilai" checked={value === n} onChange={() => setValue(n)} aria-label={`${n} bintang`} className="sr-only" />
            <Star style={{ width: size, height: size }} className={`transition-transform hover:scale-115 ${n <= (hover || value) ? 'fill-chart-3 text-chart-3' : 'text-input'}`} />
          </label>
        ))}
      </div>
      <output className="mt-2 block text-muted-foreground">{value} dari {count}</output>
    </fieldset>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah bintang', min: 3, max: 10, step: 1, default: 5 },
  size: { type: 'range', label: 'Ukuran', min: 20, max: 52, step: 2, default: 34, unit: ' px' },
} satisfies Controls

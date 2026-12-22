import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Check } from 'lucide-react'

const steps = ['Keranjang', 'Alamat', 'Bayar', 'Selesai']

export default function Stepper({ size = 34, line = 3 }) {
  const [at, setAt] = useState(1)
  return (
    <div className="w-full max-w-md text-sm">
      <ol className="grid grid-cols-4">
        {steps.map((name, i) => (
          <li key={name} aria-current={i === at ? 'step' : undefined} className="relative text-center">
            {i > 0 && <span style={{ height: line, top: size / 2 - line / 2 }} className={`absolute right-1/2 w-full transition-colors duration-300 ${i <= at ? 'bg-chart-4' : 'bg-muted'}`} />}
            <button disabled={i >= at} onClick={() => setAt(i)} style={{ width: size, height: size }} className={`relative inline-grid place-items-center rounded-full border-2 font-medium ${i < at ? 'border-chart-4 bg-[#be185d] text-white' : i === at ? 'border-chart-4 bg-background' : 'border-input bg-background text-muted-foreground'}`}>{i < at ? <Check className="size-4" /> : i + 1}</button>
            <span className={`mt-2 block ${i === at ? 'font-medium' : 'text-muted-foreground'}`}>{name}</span>
          </li>
        ))}
      </ol>
      <button onClick={() => setAt((at + 1) % 4)} className="mx-auto mt-7 block h-10 rounded-full border border-input px-5 font-medium hover:bg-muted">{at < 3 ? 'Lanjut' : 'Mulai lagi'}</button>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran', min: 24, max: 48, step: 2, default: 34, unit: ' px' },
  line: { type: 'range', label: 'Tebal garis', min: 1, max: 8, step: 1, default: 3, unit: ' px' },
} satisfies Controls

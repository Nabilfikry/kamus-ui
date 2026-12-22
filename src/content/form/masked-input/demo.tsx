import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function CardInput({ perspective = 900 }) {
  const [number, setNumber] = useState('')
  const [back, setBack] = useState(false)
  const digits = number.replace(/\D/g, '')
  const shown = digits.padEnd(16, '•').replace(/(.{4})(?=.)/g, '$1 ')
  const face = 'absolute inset-0 rounded-2xl p-5 text-white backface-hidden'
  const input = 'h-10 min-w-0 rounded-lg border border-input bg-background px-3 text-base sm:text-sm'
  return (
    <div className="w-full max-w-72 text-sm" style={{ perspective }}>
      <div aria-hidden className="relative h-40 transition-transform duration-600 transform-3d" style={{ transform: `rotateY(${back ? 180 : 0}deg)` }}>
        <div className={`${face} bg-[linear-gradient(135deg,#7c3aed,#be185d)]`}>
          <span className="block h-7 w-10 rounded-md bg-chart-3" />
          <p className="mt-9 font-mono text-base tracking-wide">{shown}</p>
        </div>
        <div className={`${face} rotate-y-180 bg-[linear-gradient(135deg,#be185d,#7c3aed)]`}>
          <span className="absolute inset-x-0 top-6 h-9 bg-black/60" />
          <span className="absolute right-5 bottom-8 rounded bg-white px-3 py-1 font-mono text-black">CVC</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-[1fr_4.5rem] gap-2">
        <input aria-label="Nomor contoh" placeholder="Nomor contoh" inputMode="numeric" value={digits.replace(/(.{4})(?=.)/g, '$1 ')} onChange={(e) => setNumber(e.target.value.replace(/\D/g, '').slice(0, 16))} className={input} />
        <input aria-label="CVC contoh" placeholder="CVC" inputMode="numeric" maxLength={3} onFocus={() => setBack(true)} onBlur={() => setBack(false)} className={input} />
      </div>
    </div>
  )
}

export const controls = {
  perspective: { type: 'range', label: 'Perspektif', min: 300, max: 2000, step: 100, default: 900, unit: ' px' },
} satisfies Controls

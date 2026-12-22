import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function OtpInput({ length = 6, group = true }) {
  const [code, setCode] = useState('')
  const [focus, setFocus] = useState(false)
  return (
    <div className="text-sm">
      <label htmlFor="kode" className="mb-3 block text-center font-medium">Kode dari SMS</label>
      <div className="relative flex gap-2">
        {Array.from({ length }, (_, i) => (
          <span
            key={i}
            aria-hidden
            className={`grid h-13 w-10 place-items-center rounded-lg border text-xl font-medium transition-colors ${group && i === length / 2 ? 'ml-3' : ''} ${focus && i === Math.min(code.length, length - 1) ? 'border-chart-5 ring-2 ring-chart-5/40' : code[i] ? 'border-chart-5' : 'border-input'}`}
          >
            {code[i]}
          </span>
        ))}
        <input
          id="kode"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={length}
          value={code}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, length))}
          className="absolute inset-0 w-full cursor-text opacity-0"
        />
      </div>
      <p aria-live="polite" className="mt-3 h-5 text-center text-muted-foreground">{code.length === length ? 'Kode lengkap' : 'Ketik atau tempel kodenya'}</p>
    </div>
  )
}

export const controls = {
  length: { type: 'range', label: 'Jumlah digit', min: 4, max: 6, step: 2, default: 6 },
  group: { type: 'toggle', label: 'Beri jarak tengah', default: true },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function TextField({ label = 'Email', help = true, radius = 10 }) {
  const [value, setValue] = useState('')
  const [left, setLeft] = useState(false)
  const error = left && !/^\S+@\S+\.\S+$/.test(value)
  return (
    <div className="w-full max-w-72 text-sm">
      <label htmlFor="alamat" className="font-medium">{label}</label>
      <input
        id="alamat"
        type="email"
        autoComplete="email"
        value={value}
        aria-invalid={error}
        aria-describedby="alamat-info"
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => setLeft(value !== '')}
        style={{ borderRadius: radius }}
        className={`mt-1.5 h-11 w-full border bg-background px-3 text-base outline-none focus:ring-2 ${error ? 'border-chart-4 focus:ring-chart-4/40' : 'border-input focus:border-ring focus:ring-ring/40'}`}
      />
      <p id="alamat-info" aria-live="polite" className="mt-1.5 min-h-5 text-muted-foreground">
        {error ? 'Tulis alamat lengkap, misalnya ayu@contoh.id.' : help && 'Kuitansi dikirim ke alamat ini.'}
      </p>
    </div>
  )
}

export const controls = {
  label: { type: 'select', label: 'Label', options: ['Email', 'Alamat email', 'Email kerja'], default: 'Email' },
  help: { type: 'toggle', label: 'Teks bantuan', default: true },
  radius: { type: 'range', label: 'Radius', min: 0, max: 22, step: 2, default: 10, unit: ' px' },
} satisfies Controls

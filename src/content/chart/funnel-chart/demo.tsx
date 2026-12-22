import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const steps = [['Lihat produk', 4200], ['Masuk keranjang', 1680], ['Isi alamat', 1130], ['Bayar', 890]] as const

export default function Funnel({ gap = 3, curve = 0.5 }) {
  const [active, setActive] = useState(1)
  const h = 52
  const w = (n: number) => 20 + (n / 4200) * 180
  return (
    <figure className="flex w-full max-w-md items-center gap-4 text-sm">
      <svg viewBox="0 0 200 208" aria-hidden className="w-1/2">
        {steps.map(([name, n], i) => {
          const a = w(n) / 2, b = w(steps[i + 1]?.[1] ?? n * 0.85) / 2, y = i * h, e = y + h - gap, m = h * curve
          return <path key={name} onPointerEnter={() => setActive(i)} d={`M${100 - a} ${y}H${100 + a}C${100 + a} ${y + m} ${100 + b} ${e - m} ${100 + b} ${e}H${100 - b}C${100 - b} ${e - m} ${100 - a} ${y + m} ${100 - a} ${y}Z`} fill={`color-mix(in oklab, var(--chart-5) ${100 - i * 18}%, var(--background))`} opacity={i === active ? 1 : 0.75} />
        })}
      </svg>
      <ol className="flex-1">
        {steps.map(([name, n], i) => (
          <li key={name} onPointerEnter={() => setActive(i)} className="flex h-13 flex-col justify-center border-b last:border-0">
            <span className={i === active ? 'font-medium' : ''}>{name}</span>
            <span className="text-muted-foreground tabular-nums">{n.toLocaleString('id')}{i > 0 && `, ${Math.round((n / steps[i - 1][1]) * 100)}% lanjut`}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Celah', min: 0, max: 14, step: 1, default: 3, unit: ' px' },
  curve: { type: 'range', label: 'Lengkung', min: 0, max: 0.8, step: 0.05, default: 0.5 },
} satisfies Controls

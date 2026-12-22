import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const fields = [['Toko', 'Kedai Senja', 98], ['Tanggal', '12 Januari 2027', 91], ['Total', 'Rp184.000', 62], ['Pajak', 'Rp1B.400', 38]] as const

export default function ConfidenceReview({ threshold = 80 }) {
  const [checked, setChecked] = useState<string[]>([])
  const left = fields.filter(([name, , score]) => score < threshold && !checked.includes(name)).length
  return (
    <div className="w-full max-w-sm text-sm">
      <p aria-live="polite" className="mb-3 font-medium">{left ? `${left} isian perlu dicek` : 'Semua sudah dicek'}</p>
      <dl className="divide-y rounded-2xl border bg-card">
        {fields.map(([name, value, score]) => {
          const doubt = score < threshold && !checked.includes(name)
          return (
            <div key={name} className="flex h-14 items-center gap-3 px-4">
              <dt className="w-16 text-muted-foreground">{name}</dt>
              <dd className={`flex-1 font-medium ${doubt ? 'underline decoration-chart-3 decoration-wavy underline-offset-4' : ''}`}>{value}</dd>
              {doubt && <button onClick={() => setChecked([...checked, name])} className="h-8 rounded-full bg-chart-3/25 px-3">{score < 50 ? 'Sangat ragu, cek' : 'Ragu, cek'}</button>}
            </div>
          )
        })}
      </dl>
    </div>
  )
}

export const controls = {
  threshold: { type: 'range', label: 'Batas yakin', min: 0, max: 100, step: 5, default: 80, unit: ' %' },
} satisfies Controls

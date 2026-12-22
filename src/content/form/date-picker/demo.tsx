import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const total = 31
const offset = 4

export default function DateRange({ maxNights = 14 }) {
  const [start, setStart] = useState(8)
  const [end, setEnd] = useState<number | null>(12)
  const pick = (day: number) => {
    if (end !== null || day <= start || day - start > maxNights) {
      setStart(day)
      setEnd(null)
    } else setEnd(day)
  }
  return (
    <div className="w-72 rounded-2xl border bg-card p-4 text-sm">
      <div className="mb-3 flex justify-between"><p className="font-medium">Januari 2027</p><p aria-live="polite" className="text-muted-foreground">{end ? `${end - start} malam` : 'Pilih tanggal pulang'}</p></div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {['Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb', 'Mg'].map((day) => <span key={day} className="text-xs text-muted-foreground">{day}</span>)}
        {Array.from({ length: total }, (_, i) => {
          const day = i + 1
          const edge = day === start || day === end
          const inside = end !== null && day >= start && day <= end
          return (
            <button
              key={day}
              aria-label={`${day} Januari 2027`}
              aria-pressed={edge || inside}
              onClick={() => pick(day)}
              style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
              className={`h-9 ${inside ? 'bg-chart-4/20' : ''} ${day === start ? 'rounded-l-full' : ''} ${day === end ? 'rounded-r-full' : ''}`}
            >
              <span className={`mx-auto grid size-9 place-items-center rounded-full ${edge ? 'bg-[#be185d] font-medium text-white' : 'hover:bg-muted'}`}>{day}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export const controls = {
  maxNights: { type: 'range', label: 'Maksimum malam', min: 1, max: 23, step: 1, default: 14 },
} satisfies Controls

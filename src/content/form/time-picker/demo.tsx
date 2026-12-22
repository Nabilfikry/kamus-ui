import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const full = ['09.30', '11.00', '13.30']

export default function TimeSlots({ interval = 30 }) {
  const [picked, setPicked] = useState('10.00')
  const slots = Array.from({ length: Math.floor(360 / interval) }, (_, i) => {
    const minutes = 540 + i * interval
    return `${String(Math.floor(minutes / 60)).padStart(2, '0')}.${String(minutes % 60).padStart(2, '0')}`
  })
  return (
    <fieldset className="w-full max-w-72 text-sm">
      <legend className="mb-3 font-medium">Jam konsultasi, Rabu 13 Januari</legend>
      <div className="grid max-h-56 grid-cols-3 gap-2 overflow-y-auto p-1">
        {slots.map((slot) => {
          const taken = full.includes(slot)
          return (
            <button
              key={slot}
              disabled={taken}
              aria-pressed={picked === slot}
              onClick={() => setPicked(slot)}
              className={`h-10 rounded-lg border tabular-nums ${picked === slot ? 'border-transparent bg-[#0f766e] text-white' : 'border-input hover:bg-muted'} disabled:border-dashed disabled:text-muted-foreground disabled:line-through`}
            >
              {slot}
              {taken && <span className="sr-only"> penuh</span>}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export const controls = {
  interval: { type: 'range', label: 'Jarak slot', min: 15, max: 60, step: 15, default: 30, unit: ' menit' },
} satisfies Controls

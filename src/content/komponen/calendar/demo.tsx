import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const events: Record<number, string> = { 5: 'bg-chart-2', 12: 'bg-chart-4', 13: 'bg-chart-3', 21: 'bg-chart-5' }

export default function Calendar() {
  const [month, setMonth] = useState(new Date(2027, 0, 1))
  const [picked, setPicked] = useState(new Date(2027, 0, 12).getTime())
  const offset = (month.getDay() + 6) % 7
  const total = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const move = (by: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + by, 1))
  const arrow = 'grid size-8 place-items-center rounded-lg hover:bg-muted'
  return (
    <div className="w-72 rounded-2xl border bg-card p-4 text-sm">
      <div className="mb-3 flex items-center justify-between">
        <button aria-label="Bulan sebelumnya" onClick={() => move(-1)} className={arrow}><ChevronLeft className="size-4" /></button>
        <p aria-live="polite" className="font-medium">{month.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</p>
        <button aria-label="Bulan berikutnya" onClick={() => move(1)} className={arrow}><ChevronRight className="size-4" /></button>
      </div>
      <div className="grid grid-cols-7 text-center">
        {['Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb', 'Mg'].map((day) => (
          <span key={day} className="py-1 text-xs text-muted-foreground">{day}</span>
        ))}
        {Array.from({ length: total }, (_, i) => {
          const date = new Date(month.getFullYear(), month.getMonth(), i + 1)
          const active = date.getTime() === picked
          return (
            <button
              key={i}
              aria-pressed={active}
              aria-label={date.toLocaleDateString('id-ID', { dateStyle: 'full' })}
              style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
              onClick={() => setPicked(date.getTime())}
              className={`relative h-9 rounded-lg tabular-nums ${active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
            >
              {i + 1}
              {events[i + 1] && !active && <span className={`absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full ${events[i + 1]}`} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

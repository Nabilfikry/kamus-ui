import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const tasks = [['Riset', 1, 5, 100, 5], ['Desain', 4, 7, 70, 4], ['Bangun', 9, 9, 15, 2], ['Uji', 15, 5, 0, 3], ['Rilis', 20, 1, 0, 1]] as const

export default function Gantt({ height = 18, today = 10 }) {
  const [active, setActive] = useState(1)
  const [name, start, days, done] = tasks[active]
  const x = (day: number) => 60 + (day - 1) * 16
  return (
    <figure className="w-full max-w-md">
      <Head title="Jadwal Januari" info={`${name}: ${start}-${start + days - 1} Januari, ${done}% selesai`} />
      <svg viewBox="0 0 400 200" role="group" aria-label="Jadwal lima tugas" fontSize="12">
        {[1, 6, 11, 16, 21].map((day) => <g key={day}><path d={`M${x(day)} 18V200`} stroke="var(--border)" /><text x={x(day)} y="11" className="fill-muted-foreground">{day}</text></g>)}
        {tasks.map(([label, from, length, percent, color], i) => (
          <g key={label} aria-label={`${label}, ${percent}% selesai`} {...hit(() => setActive(i))} transform={`translate(0 ${40 + i * 34})`} className="outline-none">
            <rect y="-17" width="400" height="34" fill={i === active ? 'var(--muted)' : 'transparent'} opacity="0.6" rx="6" />
            <text x="6" y="4" className="fill-foreground">{label}</text>
            <rect x={x(from)} y={-height / 2} width={length * 16 - 2} height={height} rx="4" fill={`var(--chart-${color})`} opacity="0.35" /><rect x={x(from)} y={-height / 2} width={((length * 16 - 2) * percent) / 100} height={height} rx="4" fill={`var(--chart-${color})`} />
          </g>
        ))}
        <path d={`M${x(today)} 18V200`} stroke="var(--foreground)" strokeWidth="1.5" strokeDasharray="6 4" /><text x={x(today) + 5} y="28" className="fill-foreground font-medium">Hari ini</text>
      </svg>
    </figure>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tebal batang', min: 6, max: 28, step: 2, default: 18, unit: ' px' },
  today: { type: 'range', label: 'Hari ini', min: 1, max: 21, step: 1, default: 10 },
} satisfies Controls

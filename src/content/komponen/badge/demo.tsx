import type { Controls } from '@/lib/controls'
const statuses = [
  ['Terbit', 'bg-chart-2'],
  ['Ditinjau', 'bg-chart-3'],
  ['Ditolak', 'bg-chart-4'],
  ['Draf', 'bg-muted-foreground'],
]

export default function Badge({ dot = true, shape = 'kapsul' }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {statuses.map(([name, color]) => (
        <span
          key={name}
          className={`inline-flex items-center gap-1.5 border bg-card px-2.5 py-0.5 text-xs font-medium ${shape === 'kapsul' ? 'rounded-full' : 'rounded'}`}
        >
          {dot && <span className={`size-1.5 rounded-full ${color}`} />}
          {name}
        </span>
      ))}
    </div>
  )
}

export const controls = {
  dot: { type: 'toggle', label: 'Titik warna', default: true },
  shape: { type: 'select', label: 'Bentuk', options: ['kapsul', 'kotak'], default: 'kapsul' },
} satisfies Controls

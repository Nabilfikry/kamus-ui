import type { Controls } from '@/lib/controls'
const events = [
  { title: 'Pesanan dibuat', time: '08.12', color: 'bg-chart-2' },
  { title: 'Dikemas penjual', time: '10.40', color: 'bg-chart-2' },
  { title: 'Dalam perjalanan', time: '13.05', color: 'bg-chart-3' },
  { title: 'Sampai di tujuan', time: 'Besok', color: 'bg-input' },
]

export default function Timeline({ gap = 24, side = 'kiri' }) {
  return (
    <ol className="w-full max-w-64 text-sm">
      {events.map((event, i) => (
        <li key={event.title} style={{ paddingBottom: i < events.length - 1 ? gap : 0 }} className={`relative flex gap-4 ${side === 'kanan' ? 'flex-row-reverse text-right' : ''}`}>
          {i < events.length - 1 && <span aria-hidden className={`absolute top-4 bottom-0 w-px bg-input ${side === 'kanan' ? 'right-1.5' : 'left-1.5'}`} />}
          <span className={`relative mt-1 size-3.25 shrink-0 rounded-full ring-4 ring-background ${event.color}`} />
          <div>
            <p className="font-medium">{event.title}</p>
            <time className="text-xs text-muted-foreground">{event.time}</time>
          </div>
        </li>
      ))}
    </ol>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak', min: 8, max: 48, step: 4, default: 24, unit: ' px' },
  side: { type: 'select', label: 'Garis di', options: ['kiri', 'kanan'], default: 'kiri' },
} satisfies Controls

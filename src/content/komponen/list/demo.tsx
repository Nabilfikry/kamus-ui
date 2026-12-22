import type { Controls } from '@/lib/controls'
const messages = [
  { from: 'Bima', text: 'Desainnya sudah saya kirim', time: '09.24', color: 'bg-chart-2', unread: true },
  { from: 'Citra', text: 'Rapat pindah ke jam dua', time: '08.10', color: 'bg-chart-4', unread: true },
  { from: 'Dimas', text: 'Terima kasih banyak', time: 'Kemarin', color: 'bg-chart-5', unread: false },
]

export default function MessageList({ density = 14, divider = true }) {
  return (
    <ul className="w-full max-w-sm overflow-hidden rounded-2xl border bg-card text-sm">
      {messages.map((message, i) => (
        <li key={message.from} style={{ paddingBlock: density }} className={`flex items-center gap-3 px-4 ${divider && i ? 'border-t' : ''}`}>
          <span className={`size-9 shrink-0 rounded-full ${message.color}`} />
          <div className="min-w-0 flex-1">
            <p className={message.unread ? 'font-semibold' : 'font-medium'}>{message.from}</p>
            <p className="truncate text-muted-foreground">{message.text}</p>
          </div>
          <span className="text-xs text-muted-foreground">{message.time}</span>
        </li>
      ))}
    </ul>
  )
}

export const controls = {
  density: { type: 'range', label: 'Kerapatan', min: 6, max: 24, step: 2, default: 14, unit: ' px' },
  divider: { type: 'toggle', label: 'Garis pemisah', default: true },
} satisfies Controls

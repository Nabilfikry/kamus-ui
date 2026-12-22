import type { Controls } from '@/lib/controls'
export default function Alignment({ mess = 0, guide = true, align = 'kiri' }) {
  const rows: [string, string, number][] = [['h-8', '78%', 0], ['h-3', '94%', 14], ['h-3', '60%', -9], ['h-28', '100%', 8], ['h-10', '38%', 22]]
  return (
    <div className="relative w-full max-w-xs px-6 py-4">
      {guide && <span aria-hidden className={`absolute inset-y-0 w-0.5 bg-chart-4 ${align === 'kiri' ? 'left-6' : 'left-1/2'}`} />}
      <div className={`grid gap-3 ${align === 'tengah' ? 'justify-items-center' : ''}`}>{rows.map(([h, w, off], i) => <span key={i} style={{ width: w, translate: `${off * mess}px 0`, background: ['var(--foreground)', 'var(--muted-foreground)', 'var(--muted-foreground)', 'var(--chart-2)', 'var(--chart-3)'][i] }} className={`block rounded ${h}`} />)}</div>
    </div>
  )
}

export const controls = {
  mess: { type: 'range', label: 'Berantakan', min: 0, max: 2, step: 0.1, default: 0, unit: ' x' },
  guide: { type: 'toggle', label: 'Garis bantu', default: true },
  align: { type: 'select', label: 'Rata', options: ['kiri', 'tengah'], default: 'kiri' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function AutoFitGrid({ width = 100, min = 110, count = 5, mode = 'auto-fit' }) {
  return (
    <div style={{ width: `${width}%` }} className="rounded-xl border border-dashed border-muted-foreground p-2">
      <div style={{ gridTemplateColumns: `repeat(${mode}, minmax(min(${min}px, 100%), 1fr))` }} className="grid gap-2">{Array.from({ length: count }, (_, i) => <span key={i} style={{ background: `var(--chart-${(i % 6) + 1})` }} className="grid h-20 place-items-center rounded-lg text-lg font-semibold text-black">{i + 1}</span>)}</div>
    </div>
  )
}

export const controls = {
  width: { type: 'range', label: 'Lebar wadah', min: 30, max: 100, step: 1, default: 100, unit: '%' },
  min: { type: 'range', label: 'Lebar terkecil', min: 50, max: 220, step: 5, default: 110, unit: ' px' },
  count: { type: 'range', label: 'Jumlah kartu', min: 1, max: 12, step: 1, default: 5 },
  mode: { type: 'select', label: 'Cara', options: ['auto-fit', 'auto-fill'], default: 'auto-fit' },
} satisfies Controls

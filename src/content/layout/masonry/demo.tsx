import type { Controls } from '@/lib/controls'

const heights = [90, 60, 110, 70, 50, 95, 65, 80, 60]
const colors = ['#6d28d9', '#c2410c', '#0f766e', '#be185d']

export default function Masonry({ columns = 3, gap = 10 }) {
  return (
    <div className="max-h-64 w-full max-w-xs overflow-hidden" style={{ columns, columnGap: gap }}>
      {heights.map((height, i) => (
        <div
          key={i}
          style={{ height, marginBottom: gap, background: colors[i % colors.length] }}
          className="grid break-inside-avoid place-items-center rounded-xl font-medium text-white"
        >
          {i + 1}
        </div>
      ))}
    </div>
  )
}

export const controls = {
  columns: { type: 'range', label: 'Kolom', min: 2, max: 5, step: 1, default: 3 },
  gap: { type: 'range', label: 'Jarak', min: 0, max: 24, step: 1, default: 10, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function TwelveColumnGrid({ first = 7, gutter = 10, margin = 16, guides = true }) {
  const grid = { gap: gutter, padding: `0 ${margin}px`, gridTemplateColumns: 'repeat(12, minmax(0, 1fr))' }
  return (
    <div className="relative w-full py-4">
      {guides && <div aria-hidden style={grid} className="absolute inset-0 grid">{Array.from({ length: 12 }, (_, i) => <span key={i} className="bg-chart-4/25" />)}</div>}
      <div style={grid} className="relative grid text-center font-medium text-black"><span className="col-span-12 rounded-lg bg-chart-3 py-4">12</span><span style={{ gridColumn: `span ${first}` }} className="rounded-lg bg-chart-2 py-10">{first}</span><span style={{ gridColumn: `span ${12 - first}` }} className="rounded-lg bg-chart-6 py-10">{12 - first}</span>{[1, 2, 3].map((i) => <span key={i} className="col-span-4 rounded-lg bg-chart-5 py-5">4</span>)}</div>
    </div>
  )
}

export const controls = {
  first: { type: 'range', label: 'Lebar kotak kiri', min: 2, max: 10, step: 1, default: 7, unit: ' kolom' },
  gutter: { type: 'range', label: 'Gutter', min: 0, max: 28, step: 1, default: 10, unit: ' px' },
  margin: { type: 'range', label: 'Margin', min: 0, max: 48, step: 2, default: 16, unit: ' px' },
  guides: { type: 'toggle', label: 'Garis bantu', default: true },
} satisfies Controls

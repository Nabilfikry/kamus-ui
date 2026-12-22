import type { Controls } from '@/lib/controls'
const colors = ['#c2410c', '#0f766e', '#6d28d9', '#be185d', '#a16207', '#4d7c0f']

export default function CssScrollDriven({ range = 40, from = 0.7 }) {
  return (
    <div tabIndex={0} className="overflow-y-auto">
      <style>{`@keyframes hadir { from { opacity: 0; scale: ${from}; translate: 0 60px } }
        @supports (animation-timeline: view()) { @media (prefers-reduced-motion: no-preference) { .hadir { animation: hadir linear both; animation-timeline: view(); animation-range: entry 0% cover ${range}% } } }`}</style>
      <ul className="grid gap-4 p-5 pb-16">{colors.map((color, i) => <li key={color} style={{ background: color }} className="hadir flex h-40 items-end rounded-2xl p-5 text-3xl font-semibold text-white">Lagu {i + 1}</li>)}</ul>
    </div>
  )
}

export const controls = {
  range: { type: 'range', label: 'Selesai pada', min: 10, max: 60, step: 5, default: 40, unit: ' %' },
  from: { type: 'range', label: 'Ukuran awal', min: 0.2, max: 1, step: 0.05, default: 0.7, unit: ' x' },
} satisfies Controls

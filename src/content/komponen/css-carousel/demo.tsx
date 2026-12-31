import type { Controls } from '@/lib/controls'

export default function CssCarousel({ slides = 4 }) {
  return (
    <div className="w-full max-w-xs">
      <ul tabIndex={0} aria-label="Galeri" className="flex snap-x snap-mandatory gap-3 overflow-x-auto [scroll-marker-group:after] [scrollbar-width:none] [&::scroll-marker-group]:mt-3 [&::scroll-marker-group]:flex [&::scroll-marker-group]:justify-center [&::scroll-marker-group]:gap-2">
        {Array.from({ length: slides }, (_, i) => (
          <li key={i} className="grid h-40 w-full shrink-0 snap-center place-items-center rounded-2xl text-3xl font-semibold text-white [&::scroll-marker]:size-2 [&::scroll-marker]:rounded-full [&::scroll-marker]:bg-input [&::scroll-marker]:content-[''] [&::scroll-marker:target-current]:bg-primary" style={{ background: `var(--chart-${(i % 6) + 1})` }}>
            {i + 1}
          </li>
        ))}
      </ul>
    </div>
  )
}

export const controls = {
  slides: { type: 'range', label: 'Jumlah slide', min: 2, max: 6, step: 1, default: 4 },
} satisfies Controls

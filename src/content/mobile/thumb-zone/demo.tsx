import type { Controls } from '@/lib/controls'
export default function ThumbZone({ hand = 'kanan', reach = 62 }) {
  const x = hand === 'kanan' ? 92 : 8
  const ring = (scale: number, color: string) => <circle cx={x} cy="88" r={reach * scale} fill={color} />
  return (
    <figure className="flex items-center gap-6 text-sm">
      <svg viewBox="0 0 100 190" role="img" aria-label={`Jangkauan ibu jari tangan ${hand}`} className="h-72">
        <clipPath id="layar"><rect x="2" y="2" width="96" height="186" rx="14" /></clipPath>
        <g clipPath="url(#layar)" transform="translate(0 0)">
          <path d="M0 0h100v190H0z" className="fill-chart-4/60" />
          <g transform="translate(0 52)">{ring(1.65, 'var(--chart-3)')}{ring(1.1, 'var(--chart-2)')}</g>
        </g>
        <rect x="2" y="2" width="96" height="186" rx="14" className="fill-none stroke-foreground" strokeWidth="3" />
      </svg>
      <figcaption className="space-y-3">
        {[['bg-chart-2', 'Mudah'], ['bg-chart-3', 'Agak jauh'], ['bg-chart-4/60', 'Sulit']].map(([color, name]) => <p key={name} className="flex items-center gap-2"><span className={`size-3 rounded-full ${color}`} />{name}</p>)}
      </figcaption>
    </figure>
  )
}

export const controls = {
  hand: { type: 'select', label: 'Tangan', options: ['kanan', 'kiri'], default: 'kanan' },
  reach: { type: 'range', label: 'Jangkauan', min: 40, max: 85, step: 1, default: 62 },
} satisfies Controls

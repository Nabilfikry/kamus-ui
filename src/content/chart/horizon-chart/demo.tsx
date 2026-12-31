import type { Controls } from '@/lib/controls'
import { area, curveBasis } from 'd3-shape'

const servers = ['Server 1', 'Server 2', 'Server 3', 'Server 4']
const load = servers.map((_, s) => Array.from({ length: 48 }, (_, t) => Math.max(0, Math.min(1, 0.45 + 0.35 * Math.sin(t / (3 + s) + s * 2) + 0.2 * Math.sin(t / 1.7 + s)))))

export default function HorizonChart({ bands = 3 }) {
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-2 font-medium">Beban server selama 48 jam</figcaption>
      <svg viewBox="0 0 400 190" role="img" aria-label="Beban empat server naik turun bergantian" fontSize="12">
        {load.map((series, s) => (
          <svg key={s} x="70" y={s * 46} width="330" height="40" viewBox="0 0 330 40">
            {Array.from({ length: bands }, (_, b) => (
              <path key={b} fill="var(--chart-1)" fillOpacity={0.9 / bands + 0.08} d={area<number>().x((_, i) => i * (330 / 47)).y0(40).y1((v) => 40 - Math.max(0, Math.min(1, v * bands - b)) * 40).curve(curveBasis)(series)!} />
            ))}
          </svg>
        ))}
        {servers.map((name, s) => <text key={name} x="0" y={s * 46 + 25} className="fill-foreground">{name}</text>)}
      </svg>
    </figure>
  )
}

export const controls = {
  bands: { type: 'range', label: 'Jumlah pita', min: 1, max: 5, step: 1, default: 3 },
} satisfies Controls

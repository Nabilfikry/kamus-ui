import type { Controls } from '@/lib/controls'
import { area, line } from 'd3-shape'

const past = [20, 24, 23, 29, 33, 31, 38, 42]
const future = [42, 45, 48, 52, 55]
const x = (i: number) => i * 34, y = (n: number) => 205 - n * 2.6

export default function Forecast({ spread = 4 }) {
  return (
    <figure className="w-full max-w-md text-sm">
      <figcaption className="mb-3"><b className="block font-medium">Penjualan bisa mencapai Rp55 juta</b><span className="text-muted-foreground">Kemungkinan antara {55 - spread * 4} dan {55 + spread * 4} juta pada Desember</span></figcaption>
      <svg viewBox="0 0 400 215" role="img" aria-label="Data nyata sampai Agustus, ramalan sampai Desember" fontSize="12">
        {[10, 30, 50].map((n) => <path key={n} d={`M0 ${y(n)}H400`} stroke="var(--border)" />)}
        <path d={area<number>().x((_, i) => x(i + 7)).y0((v, i) => y(v - i * spread)).y1((v, i) => y(v + i * spread))(future)!} fill="var(--chart-3)" opacity="0.22" />
        <path d={line<number>().x((_, i) => x(i)).y(y)(past)!} fill="none" stroke="var(--chart-3)" strokeWidth="2.5" /><path d={line<number>().x((_, i) => x(i + 7)).y(y)(future)!} fill="none" stroke="var(--chart-3)" strokeWidth="2.5" strokeDasharray="6 5" />
        <path d={`M${x(7)} 14V205`} stroke="var(--muted-foreground)" strokeDasharray="3 3" /><circle cx={x(7)} cy={y(42)} r="5" fill="var(--chart-3)" stroke="var(--background)" strokeWidth="2" />
        <text x={x(7) - 8} y="22" textAnchor="end" className="fill-muted-foreground">Data nyata</text><text x={x(7) + 8} y="22" className="fill-muted-foreground">Ramalan</text>
      </svg>
    </figure>
  )
}

export const controls = {
  spread: { type: 'range', label: 'Ketidakpastian', min: 0, max: 10, step: 0.5, default: 4 },
} satisfies Controls

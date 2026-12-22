import type { Controls } from '@/lib/controls'
import { useMemo, useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const points = Array.from({ length: 2400 }, (_, i) => {
  const r = Math.sqrt(-2 * Math.log(1 - ((i * 0.754877) % 1) * 0.999)), a = ((i * 0.56984) % 1) * Math.PI * 2, second = i % 3 === 0
  return [(second ? 285 : 150) + r * Math.cos(a) * (second ? 32 : 48), (second ? 68 : 130) + r * Math.sin(a) * (second ? 24 : 34)]
})

export default function Hexbin({ size = 12 }) {
  const [info, setInfo] = useState('2.400 titik')
  const cells = useMemo(() => {
    const map = new Map<string, { x: number; y: number; n: number }>(), w = size * Math.sqrt(3), h = size * 1.5
    for (const [px, py] of points) {
      const near = [Math.floor(py / h), Math.ceil(py / h)].map((row) => { const o = (row & 1) * (w / 2), col = Math.round((px - o) / w); return { x: col * w + o, y: row * h } })
      const best = near.sort((a, b) => Math.hypot(a.x - px, a.y - py) - Math.hypot(b.x - px, b.y - py))[0], key = `${best.x.toFixed(1)},${best.y}`
      map.set(key, { ...best, n: (map.get(key)?.n ?? 0) + 1 })
    }
    return [...map.values()]
  }, [size])
  const max = Math.max(...cells.map((c) => c.n))
  const hex = Array.from({ length: 6 }, (_, i) => `${(size - 0.8) * Math.sin((i * Math.PI) / 3)},${(size - 0.8) * Math.cos((i * Math.PI) / 3)}`).join(' ')
  return (
    <figure className="w-full max-w-md">
      <Head title="Lokasi penjemputan" info={info} />
      <svg viewBox="0 0 400 230" role="group" aria-label="Kepadatan lokasi">{cells.map((c) => <polygon key={`${c.x},${c.y}`} onPointerEnter={() => setInfo(`${c.n} penjemputan di sel ini`)} points={hex} transform={`translate(${c.x} ${c.y})`} fill={`color-mix(in oklab, var(--chart-4) ${12 + (c.n / max) * 88}%, var(--muted))`} />)}</svg>
      <figcaption className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">Sedikit<span className="h-2 w-28 rounded bg-linear-to-r from-muted to-chart-4" />Banyak</figcaption>
    </figure>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran sel', min: 6, max: 24, step: 1, default: 12, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { curveCatmullRom, line } from 'd3-shape'
import { motion } from 'motion/react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const years = [[20, 30], [28, 42], [40, 48], [54, 44], [62, 54], [58, 68], [66, 80], [82, 84]].map(([price, sold], i) => ({ price, sold, year: 2019 + i }))
const x = (n: number) => n * 4, y = (n: number) => 215 - n * 2.2
const d = line<(typeof years)[number]>().x((p) => x(p.price)).y((p) => y(p.sold)).curve(curveCatmullRom)(years)!

export default function ConnectedScatter({ duration = 2 }) {
  const [active, setActive] = useState(7)
  const p = years[active]
  return (
    <figure className="w-full max-w-md">
      <Head title={`Tahun ${p.year}`} info={`Harga Rp${p.price} rb, terjual ${p.sold} ribu`} />
      <svg viewBox="0 0 400 220" role="group" aria-label="Harga dan penjualan 2019-2026" fontSize="12">
        {[50, 105, 160].map((n) => <path key={n} d={`M0 ${n}H400`} stroke="var(--border)" />)}
        <motion.path key={duration} d={d} fill="none" stroke="var(--chart-5)" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration, ease: 'easeInOut' }} />
        {years.map((q, i) => <g key={q.year} aria-label={`${q.year}`} {...hit(() => setActive(i))} transform={`translate(${x(q.price)} ${y(q.sold)})`} className="outline-none"><circle r="14" fill="transparent" /><circle r={i === active ? 7 : 5} fill={i === active ? 'var(--chart-3)' : 'var(--chart-5)'} stroke="var(--background)" strokeWidth="2" />{(i === 0 || i === 7) && <text y="-13" textAnchor="middle" className="fill-foreground font-medium">{q.year}</text>}</g>)}
        <text x="400" y="216" textAnchor="end" className="fill-muted-foreground">Harga →</text>
      </svg>
    </figure>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Lama gambar', min: 0, max: 6, step: 0.25, default: 2, unit: ' detik' },
} satisfies Controls

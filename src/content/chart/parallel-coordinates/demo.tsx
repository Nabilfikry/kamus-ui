import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const axes = [['Harga', 'jt', 4, 20], ['Baterai', 'jam', 6, 22], ['Berat', 'kg', 0.9, 2.4], ['Layar', 'inci', 12, 17]] as const
const laptops = [['Awan', [6, 9, 1.7, 14]], ['Bukit', [11, 18, 1.2, 13.3]], ['Kabut', [18, 14, 2.2, 16]], ['Pasir', [8, 12, 1.5, 14]], ['Ombak', [14, 20, 1, 13]]] as const
const x = (i: number) => 30 + i * 113
const y = (v: number, i: number) => 200 - ((v - axes[i][2]) / (axes[i][3] - axes[i][2])) * 160

export default function ParallelCoordinates({ faded = 0.4, thickness = 2.5 }) {
  const [active, setActive] = useState(1)
  const [name, values] = laptops[active]
  return (
    <figure className="w-full max-w-md">
      <Head title={`Laptop ${name}`} info={values.map((v, i) => `${v.toLocaleString('id')} ${axes[i][1]}`).join(', ')} />
      <svg viewBox="0 0 400 225" role="group" aria-label="Lima laptop, empat ukuran" fontSize="12">
        {axes.map(([label, , min, max], i) => <g key={label} textAnchor="middle" className="fill-muted-foreground"><path d={`M${x(i)} 40V200`} stroke="var(--input)" /><text x={x(i)} y="14" className="fill-foreground">{label}</text><text x={x(i)} y="32" fontSize="11">{max.toLocaleString('id')}</text><text x={x(i)} y="217" fontSize="11">{min.toLocaleString('id')}</text></g>)}
        {laptops.map(([label, v], i) => { const d = `M${v.map((n, k) => `${x(k)} ${y(n, k)}`).join('L')}`; return <g key={label} aria-label={label} {...hit(() => setActive(i))} fill="none" className="outline-none"><path d={d} stroke="transparent" strokeWidth="16" /><path d={d} stroke={i === active ? 'var(--chart-3)' : 'var(--chart-1)'} strokeWidth={i === active ? thickness + 1 : thickness} opacity={i === active ? 1 : faded} strokeLinejoin="round" /></g> })}
      </svg>
    </figure>
  )
}

export const controls = {
  faded: { type: 'range', label: 'Pudar yang lain', min: 0.1, max: 1, step: 0.05, default: 0.4 },
  thickness: { type: 'range', label: 'Tebal garis', min: 1, max: 6, step: 0.5, default: 2.5, unit: ' px' },
} satisfies Controls

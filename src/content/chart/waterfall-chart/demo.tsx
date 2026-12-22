import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const steps = [['Awal', 60, true], ['Jual', 45, false], ['Jasa', 18, false], ['Bahan', -32, false], ['Gaji', -24, false], ['Akhir', 67, true]] as const

export default function Waterfall({ thickness = 40, connector = true }) {
  const [active, setActive] = useState(5)
  let run = 0
  const bars = steps.map(([name, value, total]) => { const from = total ? 0 : run; run = total ? value : run + value; return { name, value, total, from, to: run } })
  const y = (n: number) => 190 - n * 1.35
  const { name, value, total } = bars[active]
  return (
    <figure className="w-full max-w-md">
      <Head title="Dari kas awal ke kas akhir, Rp juta" info={`${name}: ${!total && value > 0 ? '+' : ''}${value} juta`} />
      <svg viewBox="0 0 400 215" role="group" aria-label="Perubahan kas" fontSize="12">
        <path d="M0 190H400" stroke="var(--border)" />
        {bars.map((bar, i) => {
          const x = 12 + i * 65 + (50 - thickness) / 2
          return (
            <g key={bar.name} aria-label={`${bar.name} ${bar.value}`} {...hit(() => setActive(i))} className="outline-none">
              <rect x={x} y={y(Math.max(bar.from, bar.to))} width={thickness} height={Math.abs(bar.value) * 1.35} rx="3" fill={bar.total ? 'var(--muted-foreground)' : bar.value > 0 ? 'var(--chart-2)' : 'var(--chart-4)'} opacity={i === active ? 1 : 0.8} />
              {connector && i < 5 && <path d={`M${x + thickness} ${y(bar.to)}h${65 - thickness}`} stroke="var(--muted-foreground)" />}
              <text x={x + thickness / 2} y={y(Math.max(bar.from, bar.to)) - 6} textAnchor="middle" className="fill-foreground">{!bar.total && bar.value > 0 ? '+' : ''}{bar.value}</text>
              <text x={x + thickness / 2} y="208" textAnchor="middle" className="fill-muted-foreground">{bar.name}</text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal batang', min: 14, max: 56, step: 2, default: 40, unit: ' px' },
  connector: { type: 'toggle', label: 'Garis penghubung', default: true },
} satisfies Controls

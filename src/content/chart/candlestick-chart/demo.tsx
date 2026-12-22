import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
let price = 52
const candles = Array.from({ length: 22 }, (_, i) => {
  const open = price
  const close = open + Math.sin(i * 1.9) * 6 + Math.cos(i * 0.6) * 3
  price = close
  return { open, close, high: Math.max(open, close) + 2 + (i % 3) * 1.5, low: Math.min(open, close) - 2 - ((i + 1) % 3) * 1.5 }
})
const low = Math.min(...candles.map((c) => c.low)), high = Math.max(...candles.map((c) => c.high))
const y = (v: number) => 205 - ((v - low) / (high - low)) * 200

export default function Candlestick({ width = 11, hollow = true }) {
  const [active, setActive] = useState(21)
  const c = candles[active]
  return (
    <figure className="w-full max-w-md tabular-nums">
      <Head title={`Hari ${active + 1}, ${c.close >= c.open ? 'naik' : 'turun'}`} info={`Buka ${c.open.toFixed(1)}, tutup ${c.close.toFixed(1)}, tertinggi ${c.high.toFixed(1)}, terendah ${c.low.toFixed(1)}`} />
      <svg viewBox="0 0 400 210" role="group" aria-label="Harga 22 hari">
        {[0.25, 0.5, 0.75].map((t) => <path key={t} d={`M0 ${210 * t}H400`} stroke="var(--border)" />)}
        {candles.map(({ open, close, high: top, low: bottom }, i) => {
          const up = close >= open, color = up ? 'var(--chart-2)' : 'var(--chart-4)', x = 10 + i * 18
          return (
            <g key={i} aria-label={`Hari ${i + 1}`} {...hit(() => setActive(i))} stroke={color} strokeWidth="1.5" className="outline-none">
              <rect x={x - 9} width="18" height="210" stroke="none" fill={i === active ? 'var(--muted)' : 'transparent'} />
              <path d={`M${x} ${y(top)}V${y(Math.max(open, close))}M${x} ${y(Math.min(open, close))}V${y(bottom)}`} /><rect x={x - width / 2} y={y(Math.max(open, close))} width={width} height={Math.max(1.5, Math.abs(y(open) - y(close)))} rx="1" fill={up && hollow ? 'var(--background)' : color} />
            </g>
          )
        })}
      </svg>
    </figure>
  )
}

export const controls = {
  width: { type: 'range', label: 'Lebar lilin', min: 3, max: 16, step: 1, default: 11, unit: ' px' },
  hollow: { type: 'toggle', label: 'Naik berongga', default: true },
} satisfies Controls

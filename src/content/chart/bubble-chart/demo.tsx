import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const shops = [['Senja', 18, 82, 90], ['Pagi', 34, 64, 42], ['Ladang', 52, 74, 160], ['Hujan', 67, 40, 66], ['Kayu', 82, 56, 24], ['Atap', 27, 30, 52], ['Taman', 74, 80, 110]] as const

export default function Bubbles({ scale = 3, opacity = 70 }) {
  const [active, setActive] = useState(2)
  const [name, price, rating, buyers] = shops[active]
  return (
    <figure className="w-full max-w-md text-sm">
      <Head title={`Kedai ${name}`} info={`Harga ${price} rb, nilai ${rating}, ${buyers} pembeli per hari`} />
      <svg viewBox="0 0 400 250" role="group" aria-label="Harga, nilai, dan jumlah pembeli" fontSize="12">
        {[25, 50, 75].map((n) => <path key={n} d={`M0 ${235 - n * 2.3}H400`} stroke="var(--border)" />)}
        {[...shops.keys()].sort((a, b) => shops[b][3] - shops[a][3]).map((i) => {
          const [label, x, y, size] = shops[i]
          return <circle key={label} aria-label={`${label}, ${size} pembeli`} {...hit(() => setActive(i))} cx={x * 4} cy={235 - y * 2.3} r={Math.sqrt(size) * scale} fill="var(--chart-3)" fillOpacity={i === active ? 1 : opacity / 100} stroke="var(--background)" strokeWidth="2" className="outline-none" />
        })}
        <text x="396" y="248" textAnchor="end" className="fill-muted-foreground">Harga →</text>
        <text x="0" y="12" className="fill-muted-foreground">↑ Nilai</text>
      </svg>
    </figure>
  )
}

export const controls = {
  scale: { type: 'range', label: 'Skala ukuran', min: 1, max: 5, step: 0.25, default: 3 },
  opacity: { type: 'range', label: 'Kepekatan', min: 20, max: 100, step: 5, default: 70, unit: ' %' },
} satisfies Controls

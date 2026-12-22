import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const segments = [['Rumah', 45, [50, 30, 20]], ['Kantor', 32, [25, 55, 20]], ['Kafe', 23, [15, 35, 50]]] as const
const brands = ['Laras', 'Senja', 'Lainnya']

export default function Marimekko({ gap = 3 }) {
  const [info, setInfo] = useState('Lebar kolom adalah besar segmen')
  let x = 0
  return (
    <figure className="w-full max-w-md">
      <Head title="Pangsa mesin kopi" info={info} />
      <svg viewBox="0 0 400 225" role="group" aria-label="Pangsa tiga merek di tiga segmen" fontSize="12">
        {segments.map(([segment, width, shares]) => {
          const left = x, w = width * 4
          x += w
          let y = 0
          return <g key={segment} transform={`translate(${left} 0)`}>{shares.map((share, i) => { const top = y; y += share * 2; const text = `${brands[i]} di ${segment}: ${share}%, atau ${Math.round((share * width) / 100)}% pasar`; return <g key={i} aria-label={text} {...hit(() => setInfo(text))} className="outline-none"><rect y={top} width={w - gap} height={share * 2 - gap} rx="3" fill={i === 2 ? 'var(--input)' : `var(--chart-${i + 3})`} className="hover:brightness-125" /><text x="9" y={top + 19} className={`pointer-events-none font-medium ${i === 2 ? 'fill-foreground' : 'fill-white'}`}>{share}%</text></g> })}<text x="2" y="218" className="fill-foreground">{segment} {width}%</text></g>
        })}
      </svg>
      <figcaption className="mt-2 flex gap-4 text-sm">{brands.map((b, i) => <span key={b} className="flex items-center gap-2"><span style={{ background: i === 2 ? 'var(--input)' : `var(--chart-${i + 3})` }} className="size-2.5 rounded-sm" />{b}</span>)}</figcaption>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Celah', min: 0, max: 10, step: 1, default: 3, unit: ' px' },
} satisfies Controls

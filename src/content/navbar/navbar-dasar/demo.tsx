import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const stop = (e: { preventDefault(): void }) => e.preventDefault()
/** Isi halaman contoh supaya ada yang digulir. */
const Page = () => (
  <div className="mx-auto max-w-2xl space-y-3 p-5" aria-hidden>
    <div className="h-36 rounded-2xl bg-chart-5/80" />
    <div className="grid grid-cols-3 gap-3">
      <div className="h-24 rounded-xl bg-chart-3/80" /><div className="h-24 rounded-xl bg-chart-4/80" /><div className="h-24 rounded-xl bg-chart-2/80" />
    </div>
    {[70, 90, 60, 80].map((w) => <div key={w} className="h-3 rounded bg-muted" style={{ width: `${w}%` }} />)}
    <div className="h-52 rounded-2xl bg-chart-1/80" />
    <div className="grid grid-cols-2 gap-3"><div className="h-40 rounded-xl bg-chart-6/80" /><div className="h-40 rounded-xl bg-chart-4/80" /></div>
    <div className="h-52 rounded-2xl bg-chart-3/80" />
  </div>
)

export default function Navbar({ align = 'tengah', height = 60, border = true }) {
  const [open, setOpen] = useState(false)
  const links = ['Produk', 'Harga', 'Cerita'].map((name, i) => (
    <a key={name} href={`#${name}`} onClick={stop} aria-current={i === 0 ? 'page' : undefined} className="rounded-lg px-3 py-2 hover:bg-muted aria-[current]:text-chart-4">{name}</a>
  ))
  return (
    <div className="@container h-full overflow-y-auto">
      <header className={`sticky top-0 z-10 bg-background ${border ? 'border-b' : ''}`}>
        <nav aria-label="Utama" style={{ height }} className="flex items-center gap-4 px-5 text-sm font-medium">
          <a href="#beranda" onClick={stop} className="flex items-center gap-2 text-base font-semibold"><span className="size-5 rounded-full bg-chart-4" />Laras</a>
          <div className={`hidden flex-1 @lg:flex ${align === 'tengah' ? 'justify-center' : align === 'kanan' ? 'justify-end' : ''}`}>{links}</div>
          <button className="hidden h-9 rounded-full bg-primary px-4 text-primary-foreground @lg:block">Coba gratis</button>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="ml-auto @lg:hidden">{open ? <X /> : <Menu />}</button>
        </nav>
        {open && <div className="grid border-t p-3 text-sm @lg:hidden">{links}</div>}
      </header>
      <Page />
    </div>
  )
}

export const controls = {
  align: { type: 'select', label: 'Posisi menu', options: ['kiri', 'tengah', 'kanan'], default: 'tengah' },
  height: { type: 'range', label: 'Tinggi', min: 44, max: 96, step: 4, default: 60, unit: ' px' },
  border: { type: 'toggle', label: 'Garis bawah', default: true },
} satisfies Controls

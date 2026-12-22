import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { ChartPie, House, Inbox, PanelLeft, Users } from 'lucide-react'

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

const items = [
  { name: 'Beranda', Icon: House, color: 'text-chart-1' },
  { name: 'Pesan', Icon: Inbox, color: 'text-chart-4' },
  { name: 'Laporan', Icon: ChartPie, color: 'text-chart-3' },
  { name: 'Tim', Icon: Users, color: 'text-chart-2' },
]

export default function Sidebar({ wide = 190, narrow = 60, duration = 250 }) {
  const [open, setOpen] = useState(true)
  const [active, setActive] = useState('Beranda')
  return (
    <div className="flex h-full">
      <aside style={{ width: open ? wide : narrow, transitionDuration: `${duration}ms` }} className="shrink-0 overflow-hidden border-r bg-card p-2.5 text-sm font-medium transition-[width] ease-out">
        <button aria-label="Ciutkan menu" aria-expanded={open} onClick={() => setOpen(!open)} className="mb-4 grid size-10 place-items-center rounded-lg hover:bg-muted"><PanelLeft className="size-5" /></button>
        <nav aria-label="Aplikasi" className="space-y-1">
          {items.map(({ name, Icon, color }) => (
            <button key={name} title={open ? undefined : name} aria-current={active === name ? 'page' : undefined} onClick={() => setActive(name)} className={`flex h-10 w-full items-center gap-3 rounded-lg px-2.5 whitespace-nowrap ${active === name ? 'bg-accent' : 'hover:bg-muted'}`}>
              <Icon className={`size-5 shrink-0 ${color}`} /><span className={`transition-opacity ${open ? '' : 'opacity-0'}`}>{name}</span>
            </button>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1 overflow-y-auto"><Page /></div>
    </div>
  )
}

export const controls = {
  wide: { type: 'range', label: 'Lebar terbuka', min: 150, max: 280, step: 10, default: 190, unit: ' px' },
  narrow: { type: 'range', label: 'Lebar ciut', min: 48, max: 80, step: 4, default: 60, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0, max: 800, step: 50, default: 250, unit: ' ms' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion } from 'motion/react'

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

const cards = [['Tentang', 'bg-[#1e3a8a]', 'Kisah kami'], ['Proyek', 'bg-[#9d174d]', 'Studi kasus'], ['Kontak', 'bg-[#115e59]', 'Kirim pesan']]

export default function CardNav({ height = 210, duration = 0.45 }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative h-full overflow-hidden">
      <motion.header initial={false} animate={{ height: open ? height : 56 }} transition={{ duration, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-x-3 top-3 z-10 mx-auto max-w-xl overflow-hidden rounded-2xl border bg-background p-2 shadow-xl">
        <div className="flex h-10 items-center justify-between px-2 font-semibold">
          Nusa
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        <nav aria-label="Utama" inert={!open} style={{ height: height - 66 }} className="mt-1 grid grid-cols-3 gap-2 text-white">
          {cards.map(([name, color, text], i) => (
            <motion.a key={name} href={`#${name}`} onClick={stop} initial={false} animate={{ y: open ? 0 : 40, opacity: open ? 1 : 0 }} transition={{ delay: open ? 0.1 + i * 0.06 : 0, duration: 0.35 }} className={`flex flex-col justify-between rounded-xl p-3 ${color}`}>
              <span className="font-medium">{name}</span>
              <span className="flex items-center gap-1 text-xs">{text}<ArrowUpRight className="size-3.5" /></span>
            </motion.a>
          ))}
        </nav>
      </motion.header>
      <div className="pt-16"><Page /></div>
    </div>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi terbuka', min: 160, max: 280, step: 10, default: 210, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.2, step: 0.05, default: 0.45, unit: ' detik' },
} satisfies Controls

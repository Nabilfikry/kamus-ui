import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Compass, Heart, House, User } from 'lucide-react'
import { motion } from 'motion/react'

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

const tabs = [
  { name: 'Beranda', Icon: House, color: 'text-chart-1', bg: 'bg-chart-1/25' },
  { name: 'Jelajah', Icon: Compass, color: 'text-chart-2', bg: 'bg-chart-2/25' },
  { name: 'Suka', Icon: Heart, color: 'text-chart-4', bg: 'bg-chart-4/25' },
  { name: 'Akun', Icon: User, color: 'text-chart-3', bg: 'bg-chart-3/25' },
]

export default function TabBar({ labels = true, bounce = 0.25 }) {
  const [active, setActive] = useState('Beranda')
  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto"><Page /></div>
      <nav aria-label="Utama" className="grid grid-cols-4 border-t bg-background pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-xs font-medium">
        {tabs.map(({ name, Icon, color, bg }) => (
          <button key={name} aria-label={name} aria-current={active === name ? 'page' : undefined} onClick={() => setActive(name)} className="flex flex-col items-center gap-1">
            <span className="relative grid h-8 w-14 place-items-center">
              {active === name && <motion.span layoutId="tab" transition={{ type: 'spring', duration: 0.45, bounce }} className={`absolute inset-0 rounded-full ${bg}`} />}
              <Icon className={`relative size-5 ${active === name ? color : ''}`} />
            </span>
            {labels && name}
          </button>
        ))}
      </nav>
    </div>
  )
}

export const controls = {
  labels: { type: 'toggle', label: 'Tampilkan label', default: true },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.6, step: 0.05, default: 0.25 },
} satisfies Controls

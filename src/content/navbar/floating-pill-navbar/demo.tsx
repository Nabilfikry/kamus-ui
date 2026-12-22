import type { Controls } from '@/lib/controls'
import { useState } from 'react'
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

const items = ['Karya', 'Jasa', 'Kontak']

export default function FloatingPill({ top = 16, bounce = 0.2, blur = 10 }) {
  const [active, setActive] = useState('Karya')
  const [hover, setHover] = useState<string | null>(null)
  return (
    <div className="h-full overflow-y-auto">
      <nav aria-label="Utama" onPointerLeave={() => setHover(null)} style={{ top, backdropFilter: `blur(${blur}px)` }} className="sticky z-10 mx-auto flex w-fit rounded-full border bg-background/80 p-1 text-sm font-medium shadow-lg">
        {items.map((name) => (
          <a key={name} href={`#${name}`} aria-current={active === name ? 'page' : undefined} onPointerEnter={() => setHover(name)} onClick={(e) => { stop(e); setActive(name) }} className="relative rounded-full px-4 py-2">
            {(hover ?? active) === name && <motion.span layoutId="kapsul" transition={{ type: 'spring', duration: 0.45, bounce }} className="absolute inset-0 rounded-full bg-chart-3/35" />}
            <span className="relative">{name}</span>
          </a>
        ))}
      </nav>
      <div className="-mt-8"><Page /></div>
    </div>
  )
}

export const controls = {
  top: { type: 'range', label: 'Jarak atas', min: 0, max: 48, step: 4, default: 16, unit: ' px' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.6, step: 0.05, default: 0.2 },
  blur: { type: 'range', label: 'Kabur latar', min: 0, max: 24, step: 2, default: 10, unit: ' px' },
} satisfies Controls

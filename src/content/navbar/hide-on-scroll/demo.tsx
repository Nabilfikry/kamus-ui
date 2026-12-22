import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'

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

export default function HideOnScroll({ threshold = 6, duration = 0.25 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll({ container: box })
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const change = y - (scrollY.getPrevious() ?? 0)
    if (Math.abs(change) > threshold) setHidden(change > 0 && y > 60)
  })
  return (
    <div ref={box} className="h-full overflow-y-auto">
      <motion.header
        animate={{ y: hidden ? '-100%' : 0 }}
        transition={{ duration, ease: 'easeOut' }}
        onFocus={() => setHidden(false)}
        className="sticky top-0 z-10 flex h-14 items-center justify-between bg-[#9d174d] px-5 text-sm font-medium text-white"
      >
        <a href="#beranda" onClick={stop} className="text-base font-semibold">Melati</a>
        <nav aria-label="Utama" className="flex gap-4"><a href="#menu" onClick={stop}>Menu</a><a href="#lokasi" onClick={stop}>Lokasi</a></nav>
      </motion.header>
      <Page />
    </div>
  )
}

export const controls = {
  threshold: { type: 'range', label: 'Ambang gerak', min: 0, max: 40, step: 2, default: 6, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0, max: 0.8, step: 0.05, default: 0.25, unit: ' detik' },
} satisfies Controls

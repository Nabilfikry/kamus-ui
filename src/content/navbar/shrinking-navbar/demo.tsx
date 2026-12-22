import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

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

export default function ShrinkingNavbar({ distance = 120, large = 92, small = 48 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll({ container: box })
  const range = [0, distance]
  const height = useTransform(scrollY, range, [large, small])
  const inset = useTransform(scrollY, range, [0, 28])
  const radius = useTransform(scrollY, range, [0, 28])
  const top = useTransform(scrollY, range, [0, 12])
  const scale = useTransform(scrollY, range, [1.35, 1])
  return (
    <div ref={box} className="h-full overflow-y-auto">
      <motion.header style={{ top, height, marginInline: inset, borderRadius: radius }} className="sticky z-10 flex items-center justify-between border bg-background px-5 text-sm font-medium">
        <motion.a href="#beranda" onClick={stop} style={{ scale }} className="origin-left text-base font-semibold text-chart-2">Rimba</motion.a>
        <nav aria-label="Utama" className="flex gap-4"><a href="#tur" onClick={stop}>Tur</a><a href="#pesan" onClick={stop}>Pesan</a></nav>
      </motion.header>
      <Page />
    </div>
  )
}

export const controls = {
  distance: { type: 'range', label: 'Jarak gulir', min: 40, max: 300, step: 10, default: 120, unit: ' px' },
  large: { type: 'range', label: 'Tinggi awal', min: 60, max: 140, step: 4, default: 92, unit: ' px' },
  small: { type: 'range', label: 'Tinggi akhir', min: 40, max: 72, step: 4, default: 48, unit: ' px' },
} satisfies Controls

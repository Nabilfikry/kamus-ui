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

export default function TransparentNavbar({ distance = 140 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll({ container: box })
  const opacity = useTransform(scrollY, [distance * 0.4, distance], [0, 1])
  const color = useTransform(scrollY, [distance * 0.4, distance], ['#ffffff', 'var(--foreground)'])
  return (
    <div ref={box} className="h-full overflow-y-auto">
      <motion.header style={{ color }} className="sticky top-0 z-10 -mb-14 flex h-14 items-center justify-between px-5 text-sm font-medium">
        <motion.span aria-hidden style={{ opacity }} className="absolute inset-0 border-b bg-background" />
        <a href="#beranda" onClick={stop} className="relative text-base font-semibold">Pesisir</a>
        <nav aria-label="Utama" className="relative flex gap-4"><a href="#kamar" onClick={stop}>Kamar</a><a href="#pesan" onClick={stop}>Pesan</a></nav>
      </motion.header>
      <div className="flex h-64 items-end bg-[linear-gradient(170deg,#0f766e,#0e7490_45%,#1e3a8a)] p-5 text-3xl font-semibold tracking-tight text-white">Bangun di tepi laut</div>
      <Page />
    </div>
  )
}

export const controls = {
  distance: { type: 'range', label: 'Jarak perubahan', min: 40, max: 300, step: 10, default: 140, unit: ' px' },
} satisfies Controls

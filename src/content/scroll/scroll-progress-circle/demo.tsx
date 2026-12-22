import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { motion, useScroll } from 'motion/react'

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

export default function ScrollProgress({ thickness = 4, bar = true }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  return (
    <div className="relative">
      {bar && <motion.div aria-hidden style={{ scaleX: scrollYProgress, height: thickness }} className="absolute inset-x-0 top-0 z-10 origin-left bg-chart-4" />}
      <div ref={box} tabIndex={0} className="size-full overflow-y-auto"><Page /></div>
      <button aria-label="Kembali ke atas" onClick={() => box.current!.scrollTo({ top: 0, behavior: 'smooth' })} className="absolute right-5 bottom-5 grid size-14 place-items-center rounded-full bg-background shadow-xl">
        <svg viewBox="0 0 56 56" aria-hidden className="absolute inset-0 -rotate-90" fill="none" strokeWidth={thickness}><circle cx="28" cy="28" r="25" stroke="var(--muted)" /><motion.circle cx="28" cy="28" r="25" stroke="var(--chart-4)" strokeLinecap="round" style={{ pathLength: scrollYProgress }} /></svg>
        <ArrowUp className="size-5" />
      </button>
    </div>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal', min: 1, max: 8, step: 1, default: 4, unit: ' px' },
  bar: { type: 'toggle', label: 'Garis atas', default: true },
} satisfies Controls

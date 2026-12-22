import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { PenLine } from 'lucide-react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'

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

export default function Fab({ radius = 18, margin = 20 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll({ container: box })
  const [wide, setWide] = useState(true)
  useMotionValueEvent(scrollY, 'change', (y) => setWide(y < (scrollY.getPrevious() ?? 0) || y < 10))
  return (
    <div className="relative h-full">
      <div ref={box} tabIndex={0} className="h-full overflow-y-auto"><Page /></div>
      <motion.button aria-label="Tulis catatan" initial={false} animate={{ width: wide ? 152 : 56 }} transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }} style={{ borderRadius: radius, right: margin, bottom: margin }} className="absolute flex h-14 items-center gap-3 overflow-hidden bg-[#115e59] pl-4 text-sm font-medium whitespace-nowrap text-white shadow-xl">
        <PenLine className="size-6 shrink-0" /> Tulis catatan
      </motion.button>
    </div>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Radius', min: 0, max: 28, step: 2, default: 18, unit: ' px' },
  margin: { type: 'range', label: 'Jarak tepi', min: 8, max: 40, step: 4, default: 20, unit: ' px' },
} satisfies Controls

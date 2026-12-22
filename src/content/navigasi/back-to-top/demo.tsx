import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'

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

export default function BackToTop({ after = 120 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollY, scrollYProgress } = useScroll({ container: box })
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > after))
  return (
    <div className="relative h-full">
      <div ref={box} tabIndex={0} className="h-full overflow-y-auto"><Page /></div>
      <AnimatePresence>
        {show && (
          <motion.button aria-label="Kembali ke atas" onClick={() => box.current!.scrollTo({ top: 0, behavior: 'smooth' })} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} className="absolute right-5 bottom-5 grid size-13 place-items-center rounded-full bg-background shadow-xl">
            <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90"><circle cx="26" cy="26" r="24" className="fill-none stroke-muted" strokeWidth="3" /><motion.circle cx="26" cy="26" r="24" style={{ pathLength: scrollYProgress }} className="fill-none stroke-chart-3" strokeWidth="3" /></svg>
            <ArrowUp className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export const controls = {
  after: { type: 'range', label: 'Muncul setelah', min: 0, max: 400, step: 20, default: 120, unit: ' px' },
} satisfies Controls

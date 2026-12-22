import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { animate, motion, useMotionValue } from 'motion/react'

export default function BottomSheet({ peek = 90, bounce = 0.15 }) {
  const box = useRef<HTMLDivElement>(null)
  const y = useMotionValue(0)
  const [open, setOpen] = useState(true)
  const height = () => box.current!.clientHeight * 0.65
  const go = (next: boolean) => { setOpen(next); animate(y, next ? 0 : height() - peek, { type: 'spring', duration: 0.5, bounce }) }
  return (
    <div ref={box} className="relative h-full overflow-hidden bg-chart-2/20">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full"><path d="M0 30Q50 10 100 40M20 0Q40 50 15 100M70 0Q60 60 90 100" className="fill-none stroke-background" strokeWidth="4" vectorEffect="non-scaling-stroke" /></svg>
      <span className="absolute top-[22%] left-1/2 size-5 rounded-full border-4 border-white bg-chart-4 shadow" />
      <motion.section
        aria-label="Detail tempat"
        drag="y"
        dragConstraints={{ top: 0, bottom: 600 }}
        dragElastic={{ top: 0.05, bottom: 0 }}
        style={{ y, height: '65%' }}
        onDragEnd={(_, info) => go(y.get() + info.velocity.y * 0.2 < height() / 2 - peek / 2)}
        className="absolute inset-x-0 bottom-0 touch-none rounded-t-3xl border-t bg-background px-5 text-sm shadow-2xl"
      >
        <button aria-label={open ? 'Kecilkan panel' : 'Besarkan panel'} onClick={() => go(!open)} className="mx-auto block px-6 py-3"><span className="block h-1.25 w-10 rounded-full bg-input" /></button>
        <h3 className="text-lg font-semibold">Kedai Senja</h3>
        <p className="text-muted-foreground">Buka sampai 22.00</p>
        <div className="mt-4 grid grid-cols-3 gap-2"><span className="h-20 rounded-xl bg-chart-3" /><span className="h-20 rounded-xl bg-chart-4" /><span className="h-20 rounded-xl bg-chart-5" /></div>
      </motion.section>
    </div>
  )
}

export const controls = {
  peek: { type: 'range', label: 'Tinggi mengintip', min: 60, max: 160, step: 10, default: 90, unit: ' px' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.5, step: 0.05, default: 0.15 },
} satisfies Controls

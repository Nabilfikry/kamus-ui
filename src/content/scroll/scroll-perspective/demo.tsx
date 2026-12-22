import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

export default function ScrollPerspective({ tilt = 55, perspective = 900 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const rotateX = useTransform(scrollYProgress, [0, 0.8], [tilt, 0])
  const scale = useTransform(scrollYProgress, [0, 0.8], [0.8, 1])
  const y = useTransform(scrollYProgress, [0, 0.8], [0, -70])
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto [container-type:size]">
      <div className="h-[260cqh]">
        <div style={{ perspective }} className="sticky top-0 flex h-[100cqh] flex-col items-center overflow-hidden px-6 pt-[12cqh]">
          <motion.h3 style={{ y }} className="text-center text-4xl font-semibold tracking-tight">Semua pesanan,<br />satu layar</motion.h3>
          <motion.div aria-hidden style={{ rotateX, scale, y }} className="mt-6 grid aspect-[16/10] w-full max-w-lg grid-cols-4 grid-rows-4 gap-2 rounded-2xl border-4 border-input bg-card p-3"><div className="row-span-4 rounded-lg bg-muted" /><div className="rounded-lg bg-chart-3" /><div className="rounded-lg bg-chart-2" /><div className="rounded-lg bg-chart-4" /><div className="col-span-2 row-span-3 rounded-lg bg-chart-5/50" /><div className="row-span-3 rounded-lg bg-muted" /></motion.div>
        </div>
      </div>
    </div>
  )
}

export const controls = {
  tilt: { type: 'range', label: 'Kemiringan awal', min: 10, max: 85, step: 5, default: 55, unit: ' derajat' },
  perspective: { type: 'range', label: 'Perspektif', min: 300, max: 2000, step: 100, default: 900, unit: ' px' },
} satisfies Controls

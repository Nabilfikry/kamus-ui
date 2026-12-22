import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

export default function ScrollZoom({ start = 0.35, around = 5 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const scale = useTransform(scrollYProgress, [0, 0.8], [start, 1])
  const radius = useTransform(scrollYProgress, [0, 0.8], [60, 0])
  const outer = useTransform(scrollYProgress, [0, 0.8], [1, around])
  const title = useTransform(scrollYProgress, [0.6, 0.85], [0, 1])
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto [container-type:size]">
      <div className="h-[350cqh]">
        <div className="sticky top-0 h-[100cqh] overflow-hidden">
          <motion.div aria-hidden style={{ scale: outer }} className="absolute inset-0"><div className="absolute top-[8%] left-[10%] h-[18%] w-[26%] rounded-xl bg-chart-3" /><div className="absolute top-[12%] right-[8%] h-[14%] w-[22%] rounded-xl bg-chart-4" /><div className="absolute bottom-[8%] left-[16%] h-[16%] w-[22%] rounded-xl bg-chart-5" /><div className="absolute right-[12%] bottom-[10%] h-[18%] w-[28%] rounded-xl bg-chart-6" /></motion.div>
          <motion.div style={{ scale, borderRadius: radius }} className="absolute inset-0 grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_70%_30%,#fde68a_0_12%,transparent_13%),radial-gradient(ellipse_90%_50%_at_30%_110%,#134e4a_70%,transparent_71%),linear-gradient(#0e7490,#fb923c)]"><motion.h3 style={{ opacity: title }} className="text-5xl font-semibold tracking-tight text-white">Teluk Biru</motion.h3></motion.div>
        </div>
      </div>
    </div>
  )
}

export const controls = {
  start: { type: 'range', label: 'Ukuran awal', min: 0.1, max: 0.8, step: 0.05, default: 0.35, unit: ' x' },
  around: { type: 'range', label: 'Laju benda sekitar', min: 1, max: 12, step: 0.5, default: 5, unit: ' x' },
} satisfies Controls

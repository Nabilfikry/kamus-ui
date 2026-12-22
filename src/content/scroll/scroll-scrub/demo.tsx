import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

export default function ScrollScrub({ smooth = 90, turns = 1 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const p = useSpring(scrollYProgress, { stiffness: smooth, damping: 24 })
  const rotate = useTransform(p, [0, 1], [0, turns * 360])
  const spread = useTransform(p, [0, 0.5, 1], [0, 74, 0])
  const back = useTransform(spread, (v) => -v)
  const radius = useTransform(p, [0, 0.5, 1], ['12%', '50%', '12%'])
  const cells = [['bg-chart-3', back, back], ['bg-chart-4', spread, back], ['bg-chart-2', back, spread], ['bg-chart-5', spread, spread]] as const
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto [container-type:size]">
      <div className="h-[350cqh]">
        <div className="sticky top-0 grid h-[100cqh] place-items-center overflow-hidden">
          <motion.div style={{ rotate }} className="grid grid-cols-2 gap-2">{cells.map(([color, x, y]) => <motion.div key={color} style={{ x, y, borderRadius: radius }} className={`size-20 ${color}`} />)}</motion.div>
          <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-foreground" />
        </div>
      </div>
    </div>
  )
}

export const controls = {
  smooth: { type: 'range', label: 'Kelincahan', min: 20, max: 400, step: 10, default: 90 },
  turns: { type: 'range', label: 'Putaran', min: 0, max: 4, step: 0.5, default: 1 },
} satisfies Controls

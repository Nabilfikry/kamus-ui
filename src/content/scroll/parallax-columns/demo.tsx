import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const tiles = [['bg-chart-3', 'bg-chart-5', 'bg-chart-2', 'bg-chart-4'], ['bg-chart-6', 'bg-chart-1', 'bg-chart-4', 'bg-chart-3'], ['bg-chart-4', 'bg-chart-2', 'bg-chart-3', 'bg-chart-5']]

export default function ParallaxColumns({ shift = 160, opposite = true }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const side = useTransform(scrollYProgress, [0, 1], [0, -shift])
  const middle = useTransform(scrollYProgress, [0, 1], opposite ? [-shift, 0] : [0, -shift * 2])
  return (
    <div ref={box} tabIndex={0} aria-label="Galeri" className="overflow-y-auto">
      <div className="grid h-[820px] grid-cols-3 gap-3 overflow-hidden p-3">
        {tiles.map((column, i) => <motion.div key={i} style={{ y: i === 1 ? middle : side }} className="space-y-3">{column.map((color, j) => <div key={j} style={{ height: 210 + ((i + j) % 3) * 46 }} className={`rounded-xl ${color}`} />)}</motion.div>)}
      </div>
    </div>
  )
}

export const controls = {
  shift: { type: 'range', label: 'Jarak geser', min: 0, max: 300, step: 10, default: 160, unit: ' px' },
  opposite: { type: 'toggle', label: 'Berlawanan arah', default: true },
} satisfies Controls

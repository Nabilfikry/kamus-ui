import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'

const cards = [['Tenda', '#0f766e'], ['Kompor', '#c2410c'], ['Ransel', '#6d28d9'], ['Lampu', '#a16207']]

function Card({ index, progress, shrink, gap }: { index: number; progress: MotionValue<number>; shrink: number; gap: number }) {
  const left = cards.length - 1 - index
  const scale = useTransform(progress, [index / cards.length, 1], [1, 1 - left * shrink])
  const [name, color] = cards[index]
  return (
    <div style={{ top: `calc(8cqh + ${index * gap}px)` }} className="sticky mb-[36cqh] px-5 last:mb-[16cqh]">
      <motion.article style={{ scale, background: color }} className="flex h-[56cqh] origin-top flex-col justify-between rounded-3xl p-6 text-white shadow-[0_-8px_30px_rgb(0_0_0/0.3)]"><h3 className="text-4xl font-semibold tracking-tight">{name}</h3><p>Disewa per malam, sudah dicuci dan diperiksa.</p></motion.article>
    </div>
  )
}

export default function StackingCards({ gap = 14, shrink = 0.05 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  return <div ref={box} tabIndex={0} className="overflow-y-auto [container-type:size]">{cards.map(([name], i) => <Card key={name} index={i} progress={scrollYProgress} shrink={shrink} gap={gap} />)}</div>
}

export const controls = {
  gap: { type: 'range', label: 'Jarak tumpukan', min: 0, max: 40, step: 2, default: 14, unit: ' px' },
  shrink: { type: 'range', label: 'Pengecilan', min: 0, max: 0.12, step: 0.01, default: 0.05 },
} satisfies Controls

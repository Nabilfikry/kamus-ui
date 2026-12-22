import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { motion } from 'motion/react'

const photos = [['Pantai', 'linear-gradient(#7dd3fc 55%,#fde68a 56%)', -10], ['Bukit', 'linear-gradient(#fdba74 45%,#4d7c0f 46%)', 7], ['Malam', 'radial-gradient(circle at 70% 25%,#fef9c3 9%,#1e1b4b 10%)', -3]] as const

export default function DraggableCards({ power = 0.3, elastic = 0.4 }) {
  const box = useRef<HTMLDivElement>(null)
  const [order, setOrder] = useState([0, 1, 2])
  return (
    <div ref={box} className="relative h-80 w-full max-w-md overflow-hidden rounded-2xl border bg-[radial-gradient(var(--border)_1.5px,transparent_2px)] bg-[length:20px_20px]">
      {photos.map(([name, background, rotate], i) => (
        <motion.figure key={name} drag dragConstraints={box} dragElastic={elastic} dragTransition={{ power, timeConstant: 220, bounceStiffness: 300, bounceDamping: 22 }} whileDrag={{ scale: 1.06, rotate: 0 }} onPointerDown={() => setOrder([...order.filter((n) => n !== i), i])} style={{ rotate, zIndex: order.indexOf(i), left: `${10 + i * 26}%`, top: 44 + (i % 2) * 46 }} className="absolute w-32 cursor-grab touch-none bg-white p-2 pb-1 shadow-xl select-none active:cursor-grabbing"><div style={{ background }} className="h-32" /><figcaption className="py-1.5 text-center text-sm font-medium text-black">{name}</figcaption></motion.figure>
      ))}
    </div>
  )
}

export const controls = {
  power: { type: 'range', label: 'Daya lempar', min: 0, max: 1, step: 0.05, default: 0.3 },
  elastic: { type: 'range', label: 'Kelenturan tepi', min: 0, max: 1, step: 0.05, default: 0.4 },
} satisfies Controls

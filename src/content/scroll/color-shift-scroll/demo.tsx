import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const parts = [['Hutan', '#14532d'], ['Gurun', '#b45309'], ['Laut', '#0e7490'], ['Langit', '#4c1d95']]

export default function ColorShift({ height = 100, hold = 0.5 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const n = parts.length - 1, edge = hold / n / 2
  const stops = parts.flatMap((_, i) => [Math.max(0, i / n - edge) + i * 1e-6, Math.min(1, i / n + edge) + i * 1e-6 + 1e-7])
  const backgroundColor = useTransform(scrollYProgress, stops, parts.flatMap(([, c]) => [c, c]))
  return (
    <motion.div ref={box} tabIndex={0} style={{ backgroundColor }} className="overflow-y-auto text-white [container-type:size]">
      {parts.map(([name], i) => <section key={name} style={{ height: `${height}cqh` }} className="flex flex-col justify-center px-8"><p className="font-mono text-sm">{i + 1}</p><h3 className="text-6xl font-semibold tracking-tight">{name}</h3></section>)}
    </motion.div>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi bagian', min: 60, max: 200, step: 10, default: 100, unit: ' %' },
  hold: { type: 'range', label: 'Lama warna bertahan', min: 0, max: 0.95, step: 0.05, default: 0.5 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

export default function LargeTitle({ size = 34 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll({ container: box })
  const opacity = useTransform(scrollY, [size * 0.7, size * 1.3], [0, 1])
  const scale = useTransform(scrollY, [-80, 0], [1.15, 1])
  return (
    <div ref={box} tabIndex={0} className="h-full overflow-y-auto">
      <div className="sticky top-0 z-10 h-12 bg-background"><motion.p aria-hidden style={{ opacity }} className="grid h-full place-items-center border-b font-semibold">Pesan</motion.p></div>
      <motion.h2 style={{ fontSize: size, scale }} className="origin-left px-5 pb-3 leading-tight font-bold tracking-tight">Pesan</motion.h2>
      <ul>{['Ayu', 'Bima', 'Citra', 'Dimas', 'Eka', 'Fajar', 'Gita', 'Hadi', 'Indah', 'Joko'].map((name, i) => <li key={name} className="flex items-center gap-3 border-t px-5 py-3 text-sm"><span style={{ background: `var(--chart-${(i % 6) + 1})` }} className="size-10 rounded-full" /><span className="font-medium">{name}</span></li>)}</ul>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran judul', min: 24, max: 56, step: 2, default: 34, unit: ' px' },
} satisfies Controls

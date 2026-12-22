import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const shapes: Record<string, (p: number) => string> = {
  lingkaran: (p) => `circle(${8 + p * 75}% at 50% 50%)`,
  kotak: (p) => `inset(${(1 - p) * 38}% ${(1 - p) * 34}% round ${(1 - p) * 28}px)`,
  wajik: (p) => { const r = 14 + p * 100; return `polygon(50% ${50 - r}%, ${50 + r}% 50%, 50% ${50 + r}%, ${50 - r}% 50%)` },
}

export default function ClipReveal({ shape = 'lingkaran', length = 300 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const clipPath = useTransform(scrollYProgress, (v) => shapes[shape](Math.min(1, v / 0.85)))
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto [container-type:size]">
      <div style={{ height: `${length}cqh` }}>
        <div className="sticky top-0 grid h-[100cqh] place-items-center overflow-hidden bg-[#5b21b6] text-6xl font-semibold tracking-tight">
          <p className="text-violet-200">Sebelum</p>
          <motion.div key={shape} style={{ clipPath }} className="absolute inset-0 grid place-items-center bg-chart-3 text-black"><p>Sesudah</p></motion.div>
        </div>
      </div>
    </div>
  )
}

export const controls = {
  shape: { type: 'select', label: 'Bentuk', options: ['lingkaran', 'kotak', 'wajik'], default: 'lingkaran' },
  length: { type: 'range', label: 'Panjang guliran', min: 150, max: 600, step: 50, default: 300, unit: ' %' },
} satisfies Controls

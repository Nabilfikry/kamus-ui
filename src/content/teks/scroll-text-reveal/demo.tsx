import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'

const words = 'Kopi terbaik kami tumbuh pelan di lereng yang dingin, dipetik tangan, lalu dijemur dua minggu.'.split(' ')

function Word({ children, at, progress, dim }: { children: string; at: number; progress: MotionValue<number>; dim: number }) {
  const opacity = useTransform(progress, [at, at + 1.5 / words.length], [dim, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

export default function ScrollTextReveal({ length = 250, dim = 0.15 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto">
      <div style={{ height: `${length}%` }}>
        <div className="sticky top-0 grid h-[calc(100%*100/var(--n))] place-items-center p-6" style={{ '--n': length } as React.CSSProperties}>
          <p className="max-w-md text-3xl leading-snug font-semibold tracking-tight">{words.map((word, i) => <Word key={i} at={(i / words.length) * 0.85} progress={scrollYProgress} dim={dim}>{word}</Word>)}</p>
        </div>
      </div>
    </div>
  )
}

export const controls = {
  length: { type: 'range', label: 'Panjang guliran', min: 150, max: 500, step: 25, default: 250, unit: ' %' },
  dim: { type: 'range', label: 'Terang awal', min: 0, max: 0.6, step: 0.05, default: 0.15 },
} satisfies Controls

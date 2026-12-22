import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function FlipText({ stagger = 0.04, stiffness = 170, perspective = 500 }) {
  const [turn, setTurn] = useState(0)
  return (
    <button onClick={() => setTurn(turn + 1)} onPointerEnter={() => setTurn(turn + 1)} aria-label="Balikkan" className="flex text-6xl font-bold tracking-tight" style={{ perspective }}>
      {[...'Balikkan'].map((char, i) => (
        <motion.span key={i} aria-hidden animate={{ rotateX: turn * 90 }} transition={{ type: 'spring', stiffness, damping: 17, delay: i * stagger }} className="relative h-[1.2em] transform-3d leading-[1.2]">
          <span className="invisible">{char}</span>
          {[0, 1, 2, 3].map((side) => <span key={side} style={{ transform: `rotateX(${-side * 90}deg) translateZ(0.6em)` }} className={`absolute inset-0 backface-hidden ${['text-foreground', 'text-chart-3', 'text-chart-2', 'text-chart-4'][side]}`}>{char}</span>)}
        </motion.span>
      ))}
    </button>
  )
}

export const controls = {
  stagger: { type: 'range', label: 'Jeda huruf', min: 0, max: 0.15, step: 0.01, default: 0.04, unit: ' detik' },
  stiffness: { type: 'range', label: 'Kekakuan', min: 40, max: 400, step: 10, default: 170 },
  perspective: { type: 'range', label: 'Perspektif', min: 150, max: 1500, step: 50, default: 500, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const layers = [['Data', '#6d28d9'], ['Server', '#0f766e'], ['Aplikasi', '#c2410c'], ['Pengguna', '#be185d']]

export default function Isometric({ spread = 74, thickness = 14 }) {
  const [active, setActive] = useState(2)
  return (
    <div className="grid h-96 w-full place-items-center overflow-hidden">
      <div className="relative size-44 translate-y-20 transform-3d [transform:rotateX(55deg)_rotateZ(45deg)]">
        {layers.map(([name, color], i) => (
          <motion.button key={name} aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} initial={false} animate={{ z: i * spread + (i === active ? 22 : 0) }} style={{ background: color }} className="absolute inset-0 grid place-items-end justify-center rounded-2xl pb-2 text-lg font-semibold text-white transform-3d">
            {Array.from({ length: thickness }, (_, k) => <span key={k} aria-hidden style={{ transform: `translateZ(${-k - 1}px)`, background: `color-mix(in oklab, ${color} 55%, black)` }} className="absolute inset-0 rounded-2xl" />)}<span className="relative">{name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export const controls = {
  spread: { type: 'range', label: 'Jarak lapisan', min: 10, max: 110, step: 2, default: 74, unit: ' px' },
  thickness: { type: 'range', label: 'Ketebalan', min: 0, max: 30, step: 1, default: 14, unit: ' px' },
} satisfies Controls

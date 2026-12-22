import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const faces: [number, string, number, number][] = [[1, 'rotateY(0deg)', 0, 0], [2, 'rotateY(90deg)', 0, -90], [3, 'rotateX(90deg)', -90, 0], [4, 'rotateX(-90deg)', 90, 0], [5, 'rotateY(-90deg)', 0, 90], [6, 'rotateY(180deg)', 0, 180]]
const pips: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }

export default function DiceRoll({ spins = 2, duration = 1.1, color = '#dc2626' }) {
  const [{ value, turns }, set] = useState({ value: 5, turns: 0 })
  const [, , x, y] = faces[value - 1]
  return (
    <button onClick={() => set({ value: Math.ceil(Math.random() * 6), turns: turns + spins })} className="grid justify-items-center gap-14 perspective-midrange">
      <motion.span aria-hidden initial={false} animate={{ rotateX: x + turns * 360 - 18, rotateY: y + turns * 360 + 24, y: turns ? [0, -70, 0, -18, 0] : 0 }} transition={{ duration, ease: [0.2, 0.7, 0.3, 1] }} className="relative mt-12 block size-28 transform-3d">
        {faces.map(([n, turn]) => <span key={n} style={{ transform: `${turn} translateZ(56px)`, background: color }} className="absolute inset-0 grid grid-cols-3 rounded-2xl border border-black/20 p-3.5">{Array.from({ length: 9 }, (_, i) => <span key={i} className={`m-auto size-5 rounded-full ${pips[n].includes(i) ? 'bg-white' : ''}`} />)}</span>)}
      </motion.span>
      <span aria-live="polite" className="text-xl font-semibold">Angka {value}. <span className="text-link">Lempar lagi</span></span>
    </button>
  )
}

export const controls = {
  spins: { type: 'range', label: 'Putaran', min: 1, max: 8, step: 1, default: 2 },
  duration: { type: 'range', label: 'Durasi', min: 0.4, max: 3, step: 0.1, default: 1.1, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#dc2626' },
} satisfies Controls

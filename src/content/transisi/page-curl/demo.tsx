import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const sheets = [['Bab satu', 'Hujan', '#fef3c7'], ['Bab dua', 'Perahu', '#ffe4e6'], ['Bab tiga', 'Lampu', '#d1fae5']]

export default function PageCurl({ duration = 0.9, perspective = 1400 }) {
  const [turned, setTurned] = useState(0)
  return (
    <div className="grid justify-items-center gap-5 text-stone-900">
      <div style={{ perspective }} className="relative h-56 w-80">
        <div className="absolute inset-0 grid grid-cols-2 overflow-hidden rounded-lg bg-stone-300"><span className="border-r border-stone-400" /><span className="grid place-items-center text-sm">Tamat</span></div>
        {sheets.map(([left, right, color], i) => {
          const done = i < turned
          return (
            <motion.div key={left} initial={false} animate={{ rotateY: done ? -180 : 0, zIndex: done ? i : sheets.length - i }} transition={{ duration, ease: [0.45, 0, 0.2, 1], zIndex: { delay: duration / 2, duration: 0 } }} className="absolute inset-y-0 left-1/2 w-1/2 origin-left transform-3d">
              <span style={{ background: `linear-gradient(90deg, #00000026, transparent 22%), ${color}` }} className="absolute inset-0 grid place-items-center rounded-r-lg text-2xl font-semibold backface-hidden">{left}</span>
              <span style={{ background: `linear-gradient(270deg, #00000026, transparent 22%), ${color}` }} className="absolute inset-0 grid rotate-y-180 place-items-center rounded-l-lg text-2xl font-semibold backface-hidden">{right}</span>
            </motion.div>
          )
        })}
      </div>
      <div className="flex gap-2 text-sm font-medium text-foreground"><button disabled={!turned} onClick={() => setTurned(turned - 1)} className="rounded-full border px-4 py-2 disabled:opacity-40">Sebelumnya</button><button disabled={turned === sheets.length} onClick={() => setTurned(turned + 1)} className="rounded-full border px-4 py-2 disabled:opacity-40">Berikutnya</button></div>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.3, max: 2.5, step: 0.1, default: 0.9, unit: ' detik' },
  perspective: { type: 'range', label: 'Perspektif', min: 500, max: 3000, step: 100, default: 1400, unit: ' px' },
} satisfies Controls

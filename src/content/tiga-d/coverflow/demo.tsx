import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const albums = [['Senja', '#f59e0b,#b91c1c'], ['Hujan', '#38bdf8,#1e3a8a'], ['Kebun', '#a3e635,#14532d'], ['Mimpi', '#f9a8d4,#6d28d9'], ['Pasir', '#fde68a,#b45309'], ['Kaca', '#5eead4,#134e4a'], ['Bara', '#fb7185,#450a0a']]

export default function Coverflow({ angle = 55, gap = 62, depth = 110 }) {
  const [active, setActive] = useState(3)
  const go = (n: number) => setActive(Math.max(0, Math.min(albums.length - 1, n)))
  return (
    <div role="group" aria-roledescription="korsel" aria-label="Album" tabIndex={0} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(active + 1); if (e.key === 'ArrowLeft') go(active - 1) }} className="w-full overflow-hidden py-6 text-center">
      <motion.div onPanEnd={(_, info) => go(active - Math.round(info.offset.x / 70))} className="relative mx-auto h-44 touch-pan-y perspective-midrange">
        {albums.map(([name, colors], i) => { const d = i - active, side = Math.sign(d); return <motion.button key={name} tabIndex={-1} aria-label={name} onClick={() => setActive(i)} initial={false} animate={{ x: d * gap + side * 46, z: d ? -depth : 0, rotateY: -side * angle }} transition={{ type: 'spring', stiffness: 220, damping: 28 }} style={{ background: `linear-gradient(145deg, ${colors})`, zIndex: 10 - Math.abs(d), left: 'calc(50% - 5rem)' }} className="absolute top-2 size-40 rounded-xl shadow-2xl" /> })}
      </motion.div>
      <p aria-live="polite" className="mt-5 text-xl font-semibold">{albums[active][0]}</p>
    </div>
  )
}

export const controls = {
  angle: { type: 'range', label: 'Sudut samping', min: 0, max: 85, step: 5, default: 55, unit: ' derajat' },
  gap: { type: 'range', label: 'Jarak', min: 20, max: 110, step: 2, default: 62, unit: ' px' },
  depth: { type: 'range', label: 'Kedalaman', min: 0, max: 350, step: 10, default: 110, unit: ' px' },
} satisfies Controls

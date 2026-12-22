import type { Controls } from '@/lib/controls'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function TapScale({ scale = 0.9, stiffness = 600 }) {
  const [playing, setPlaying] = useState(false)
  const press = { whileTap: { scale }, transition: { type: 'spring', stiffness, damping: 24 } } as const
  return (
    <div className="flex items-center gap-4">
      <motion.button {...press} aria-label="Sebelumnya" className="grid size-16 place-items-center rounded-full bg-muted"><SkipBack className="fill-current" /></motion.button>
      <motion.button {...press} aria-label={playing ? 'Jeda' : 'Putar'} onClick={() => setPlaying(!playing)} className="grid size-24 place-items-center rounded-full bg-chart-3 text-black">{playing ? <Pause className="size-10 fill-current" /> : <Play className="size-10 fill-current" />}</motion.button>
      <motion.button {...press} aria-label="Berikutnya" className="grid size-16 place-items-center rounded-full bg-muted"><SkipForward className="fill-current" /></motion.button>
    </div>
  )
}

export const controls = {
  scale: { type: 'range', label: 'Skala saat ditekan', min: 0.7, max: 1, step: 0.01, default: 0.9, unit: ' x' },
  stiffness: { type: 'range', label: 'Kekakuan', min: 100, max: 1200, step: 50, default: 600 },
} satisfies Controls

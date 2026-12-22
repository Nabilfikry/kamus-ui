import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Camera, Image, MapPin, Mic, Plus } from 'lucide-react'
import { motion } from 'motion/react'

const items = [
  { name: 'Foto', Icon: Camera, color: 'bg-chart-4' },
  { name: 'Galeri', Icon: Image, color: 'bg-chart-5' },
  { name: 'Lokasi', Icon: MapPin, color: 'bg-chart-2' },
  { name: 'Suara', Icon: Mic, color: 'bg-chart-3' },
]

export default function RadialMenu({ radius = 96, arc = 180, bounce = 0.35 }) {
  const [open, setOpen] = useState(false)
  return (
    <div onKeyDown={(e) => e.key === 'Escape' && setOpen(false)} className="relative mt-20 grid size-14 place-items-center text-white">
      {items.map(({ name, Icon, color }, i) => {
        const angle = ((-90 - arc / 2 + (arc / (items.length - 1)) * i) * Math.PI) / 180
        return (
          <motion.button
            key={name}
            aria-label={name}
            inert={!open}
            initial={false}
            animate={open ? { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, scale: 1, opacity: 1 } : { x: 0, y: 0, scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.5, bounce, delay: i * 0.035 }}
            onClick={() => setOpen(false)}
            className={`absolute grid size-12 place-items-center rounded-full ${color}`}
          >
            <Icon className="size-5" />
          </motion.button>
        )
      })}
      <button aria-label="Tambah" aria-expanded={open} onClick={() => setOpen(!open)} className="relative grid size-14 place-items-center rounded-full bg-primary shadow-lg"><motion.span animate={{ rotate: open ? 135 : 0 }}><Plus /></motion.span></button>
    </div>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Jarak', min: 70, max: 130, step: 5, default: 96, unit: ' px' },
  arc: { type: 'range', label: 'Busur', min: 90, max: 270, step: 10, default: 180, unit: ' °' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.6, step: 0.05, default: 0.35 },
} satisfies Controls

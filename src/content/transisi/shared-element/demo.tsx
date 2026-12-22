import type { Controls } from '@/lib/controls'
import { useId, useState } from 'react'
import { motion } from 'motion/react'

const photos = [
  { name: 'Pagi', color: '#93c5fd' },
  { name: 'Siang', color: '#be185d' },
  { name: 'Malam', color: '#c2410c' },
]

export default function SharedElement({ duration = 0.45, bounce = 0.1 }) {
  const id = useId()
  const [active, setActive] = useState<(typeof photos)[number] | null>(null)
  const transition = { type: 'spring', duration, bounce } as const
  return (
    <div className="grid h-60 w-full max-w-72 place-items-center">
      {active ? (
        <button onClick={() => setActive(null)} className="w-full text-left" autoFocus>
          <motion.div
            layoutId={id + active.name}
            transition={transition}
            style={{ background: active.color, borderRadius: 20 }}
            className="h-44 w-full"
          />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 text-sm">
            <span className="font-medium">{active.name}</span>
            <span className="text-muted-foreground"> · Klik untuk kembali</span>
          </motion.p>
        </button>
      ) : (
        <div className="grid w-full grid-cols-3 gap-3">
          {photos.map((photo) => (
            <button key={photo.name} onClick={() => setActive(photo)} aria-label={`Buka ${photo.name}`}>
              <motion.div
                layoutId={id + photo.name}
                transition={transition}
                style={{ background: photo.color, borderRadius: 12 }}
                className="aspect-square"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 2, step: 0.05, default: 0.45, unit: ' s' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.6, step: 0.05, default: 0.1 },
} satisfies Controls

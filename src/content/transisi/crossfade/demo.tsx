import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const quotes = ['Biji pilihan dari petani lokal.', 'Disangrai setiap Selasa pagi.', 'Dikirim di hari yang sama.']

export default function Crossfade({ duration = 0.35, blur = 4 }) {
  const [index, setIndex] = useState(0)
  const hidden = { opacity: 0, filter: `blur(${blur}px)` }
  return (
    <div className="w-full max-w-72 text-center">
      <div className="relative h-28">
        <AnimatePresence initial={false}>
          <motion.p
            key={index}
            initial={hidden}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={hidden}
            transition={{ duration }}
            className="absolute inset-0 grid place-items-center text-2xl font-semibold tracking-tight text-balance"
          >
            {quotes[index]}
          </motion.p>
        </AnimatePresence>
      </div>
      <button
        onClick={() => setIndex((index + 1) % quotes.length)}
        className="mt-4 h-9 rounded-full bg-[#be185d] px-4 text-sm font-medium text-white"
      >
        Ganti teks
      </button>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.05, max: 1.5, step: 0.05, default: 0.35, unit: ' s' },
  blur: { type: 'range', label: 'Blur', min: 0, max: 16, step: 1, default: 4, unit: ' px' },
} satisfies Controls

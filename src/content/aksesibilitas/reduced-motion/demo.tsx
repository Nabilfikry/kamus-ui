import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export default function ReducedMotion({ reduced = false }) {
  const [open, setOpen] = useState(true)
  const hidden = reduced ? { opacity: 0 } : { opacity: 0, y: 60, scale: 0.7, rotate: -8 }
  return (
    <div className="flex h-56 w-full max-w-64 flex-col items-center justify-between">
      <div className="grid flex-1 place-items-center">
        <AnimatePresence>
          {open && (
            <motion.div
              key={String(reduced)}
              initial={hidden}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={hidden}
              transition={{ duration: reduced ? 0.2 : 0.5 }}
              className="rounded-2xl bg-[#be185d] px-6 py-8 font-medium text-white"
            >
              {reduced ? 'Hanya memudar' : 'Bergerak penuh'}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button onClick={() => setOpen(!open)} className="h-9 rounded-full bg-muted px-4 text-sm font-medium">
        {open ? 'Sembunyikan' : 'Tampilkan'}
      </button>
    </div>
  )
}

export const controls = {
  reduced: { type: 'toggle', label: 'Kurangi gerakan', default: false },
} satisfies Controls

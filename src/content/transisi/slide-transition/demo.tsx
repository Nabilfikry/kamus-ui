import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const steps = ['Alamat', 'Pembayaran', 'Selesai']

export default function SlideTransition({ duration = 0.35, distance = 100 }) {
  const [[step, direction], setStep] = useState([0, 1])
  const go = (by: number) => setStep([step + by, by])
  return (
    <div className="w-full max-w-72">
      <div className="relative h-36 overflow-hidden rounded-2xl border bg-card" aria-live="polite">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={{
              enter: (d: number) => ({ x: `${d * distance}%`, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: `${d * -distance}%`, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 p-5"
          >
            <p className="text-sm text-muted-foreground">
              Langkah {step + 1} dari {steps.length}
            </p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{steps[step]}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-3 flex gap-2 text-sm font-medium">
        <button disabled={step === 0} onClick={() => go(-1)} className="h-9 flex-1 rounded-full bg-muted disabled:opacity-50">
          Kembali
        </button>
        <button
          disabled={step === steps.length - 1}
          onClick={() => go(1)}
          className="h-9 flex-1 rounded-full bg-[#6d28d9] text-white disabled:opacity-50"
        >
          Lanjut
        </button>
      </div>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.5, step: 0.05, default: 0.35, unit: ' s' },
  distance: { type: 'range', label: 'Jarak geser', min: 10, max: 100, step: 10, default: 100, unit: '%' },
} satisfies Controls

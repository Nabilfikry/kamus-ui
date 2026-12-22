import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'

const steps = [['Petik', 'Hanya buah merah yang diambil.', '#dc2626'], ['Jemur', 'Dua minggu di bawah matahari.', '#d97706'], ['Sangrai', 'Sebelas menit sampai cokelat.', '#7c4a21'], ['Seduh', 'Air 92 derajat, tiga menit.', '#0f766e']]

export default function ScrollPinning({ length = 90 }) {
  const box = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ container: box })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.min(steps.length - 1, Math.floor(v * steps.length))))
  const [title, text, color] = steps[step]
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto [container-type:size]">
      <div style={{ height: `${100 + length * steps.length}cqh` }}>
        <motion.div animate={{ backgroundColor: color }} className="sticky top-0 flex h-[100cqh] flex-col justify-end p-7 text-white">
          <AnimatePresence mode="wait"><motion.div key={step} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.18 }}><p className="font-mono text-sm">{step + 1}/{steps.length}</p><h3 className="mt-1 text-6xl font-semibold tracking-tight">{title}</h3><p className="mt-3 text-lg">{text}</p></motion.div></AnimatePresence>
          <div aria-hidden className="mt-7 flex gap-1.5">{steps.map((s, i) => <span key={s[0]} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-white' : 'bg-white/30'}`} />)}</div>
        </motion.div>
      </div>
    </div>
  )
}

export const controls = {
  length: { type: 'range', label: 'Guliran per langkah', min: 30, max: 200, step: 10, default: 90, unit: ' %' },
} satisfies Controls

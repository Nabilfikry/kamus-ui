import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'

const steps = [['Tahun 1990, sebatang pohon menaungi tiap orang.', 100], ['Sepuluh tahun kemudian, separuhnya menjadi jalan.', 52], ['Hari ini tinggal satu pohon untuk tujuh orang.', 14], ['Yang ditanam tahun ini baru terasa di 2045.', 44]] as const

export default function Scrollytelling({ size = 13, color = '#4d7c0f' }) {
  const box = useRef<HTMLDivElement>(null), [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ container: box })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.min(3, Math.floor(v * 4))))
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto bg-[#f7f5e9] text-[#1a2e05] [container-type:size]">
      <div className="relative">
        <div className="sticky top-0 grid h-[100cqh] place-items-center"><svg role="img" aria-label={`${steps[step][1]} dari 100 pohon tersisa`} viewBox="0 0 200 200" className="h-[88cqh] max-w-full">{Array.from({ length: 100 }, (_, i) => { const on = (i * 37) % 100 < steps[step][1]; return <motion.circle key={i} cx={(i % 10) * 20 + 10} cy={Math.floor(i / 10) * 20 + 10} initial={false} animate={{ r: on ? size * 0.72 : 1.5, fill: on ? color : '#a8a29e' }} transition={{ delay: (i % 10) * 0.02, type: 'spring', bounce: 0.3 }} /> })}</svg></div>
        <div className="relative -mt-[100cqh]">{steps.map(([t], i) => <div key={i} className="grid h-[100cqh] items-center px-6"><p className="max-w-60 rounded-xl bg-white p-4 text-lg leading-snug font-medium shadow-lg">{t}</p></div>)}</div>
      </div>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran pohon', min: 5, max: 18, step: 0.5, default: 13 },
  color: { type: 'color', label: 'Warna', default: '#4d7c0f' },
} satisfies Controls

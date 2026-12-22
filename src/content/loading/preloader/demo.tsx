import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export default function Preloader({ duration = 1.8, color = '#c2410c' }) {
  const [value, setValue] = useState(0)
  const [run, setRun] = useState(0)
  useEffect(() => {
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) { const p = Math.min(1, (now - start) / 1000 / duration); setValue(Math.round((1 - (1 - p) ** 2.5) * 100)); if (p < 1) frame = requestAnimationFrame(tick) })
    return () => cancelAnimationFrame(frame)
  }, [duration, run])
  const done = value === 100
  return (
    <div className="relative h-80 w-full max-w-sm overflow-hidden rounded-2xl bg-[#fef3c7] text-stone-900">
      <div className="grid h-full content-end gap-4 p-6"><span className="overflow-hidden"><motion.h3 animate={{ y: done ? 0 : '110%' }} transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }} className="text-5xl leading-[1.05] font-semibold tracking-tight">Rumah Tenun Lereng</motion.h3></span><button onClick={() => { setValue(0); setRun(run + 1) }} className="w-fit text-sm font-medium underline underline-offset-4">Putar lagi</button></div>
      <AnimatePresence>{!done && <motion.div key={run} exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} style={{ background: color }} role="progressbar" aria-label="Memuat situs" aria-valuenow={value} className="absolute inset-0 flex items-end justify-end p-5 text-[7rem] leading-[0.8] font-semibold tracking-tighter text-white tabular-nums">{value}</motion.div>}</AnimatePresence>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.5, max: 6, step: 0.1, default: 1.8, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#c2410c' },
} satisfies Controls

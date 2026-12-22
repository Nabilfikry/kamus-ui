import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'

const events = [['2019', 'Satu oven di dapur rumah'], ['2021', 'Kios pertama di pasar'], ['2023', 'Dua belas orang bekerja'], ['2026', 'Roti sampai ke tiga kota']]

export default function TracingBeam({ thickness = 4, curve = 26 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const pathLength = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const d = `M20 0C20 ${40 - curve} ${20 + curve} 60 ${20 + curve} 120S20 200 20 260S${20 + curve} 340 ${20 + curve} 400S20 480 20 540S${20 + curve} 640 20 760`
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto">
      <div className="relative h-[760px]">
        <svg viewBox="0 0 70 760" aria-hidden className="absolute left-2 h-[760px] w-[70px]" fill="none" strokeWidth={thickness} strokeLinecap="round">
          <defs><linearGradient id="berkas" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--chart-3)" /><stop offset="0.5" stopColor="var(--chart-4)" /><stop offset="1" stopColor="var(--chart-5)" /></linearGradient></defs>
          <path d={d} stroke="var(--muted)" /><motion.path d={d} stroke="url(#berkas)" style={{ pathLength }} />
        </svg>
        <ol className="flex h-full flex-col justify-around pr-5 pl-24">{events.map(([year, text]) => <li key={year}><h3 className="text-3xl font-semibold tracking-tight">{year}</h3><p className="mt-1 text-muted-foreground">{text}</p></li>)}</ol>
      </div>
    </div>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal garis', min: 1, max: 12, step: 1, default: 4, unit: ' px' },
  curve: { type: 'range', label: 'Lengkungan', min: 0, max: 40, step: 2, default: 26, unit: ' px' },
} satisfies Controls

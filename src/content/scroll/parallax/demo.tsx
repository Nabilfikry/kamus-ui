import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

export default function Parallax({ depth = 90 }) {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container })
  const amount = useReducedMotion() ? 0 : depth
  const far = useTransform(scrollYProgress, (p) => p * amount)
  const middle = useTransform(scrollYProgress, (p) => p * amount * 0.5)
  return (
    <div ref={container} tabIndex={0} aria-label="Contoh parallax, gulir ke bawah" className="relative h-64 w-full max-w-xs overflow-y-auto rounded-2xl border bg-card">
      <div className="relative h-64 overflow-hidden">
        <motion.div style={{ y: far }} className="absolute top-10 right-12 size-16 rounded-full bg-orange-300" />
        <motion.svg style={{ y: middle }} viewBox="0 0 320 160" className="absolute bottom-0 w-full fill-orange-600">
          <path d="M0 160V90l70-60 60 50 70-70 120 90v60z" />
        </motion.svg>
        <svg viewBox="0 0 320 90" className="absolute -bottom-px w-full fill-orange-950">
          <path d="M0 90V50l60-30 80 40 70-50 110 55v25z" />
        </svg>
      </div>
      <div className="relative bg-orange-950 px-5 pt-4 pb-28 text-sm text-orange-100">
        Matahari bergerak paling lambat, gunung sedikit lebih cepat, dan bukit depan mengikuti gulirannya.
      </div>
    </div>
  )
}

export const controls = {
  depth: { type: 'range', label: 'Kedalaman', min: 0, max: 200, step: 10, default: 90, unit: ' px' },
} satisfies Controls

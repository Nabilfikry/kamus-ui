import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'

export default function ScrollVelocity({ base = 3, boost = 6, skew = 12 }) {
  const box = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollY } = useScroll({ container: box })
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [-1500, 1500], [-1, 1], { clamp: true })
  const tilt = useTransform(factor, (v) => v * -skew)
  const at = useMotionValue(0)
  useAnimationFrame((_, delta) => { if (!reduced) at.set((((at.get() - (delta / 1000) * (base + factor.get() * boost * base)) % 25) - 25) % 25) })
  const left = useTransform(at, (v) => `${v}%`), right = useTransform(at, (v) => `${-25 - v}%`)
  return (
    <div ref={box} tabIndex={0} className="overflow-x-hidden overflow-y-auto [container-type:size]">
      <div className="h-[400cqh]">
        <div className="sticky top-0 grid h-[100cqh] content-center gap-3 text-6xl font-black tracking-tight whitespace-nowrap uppercase">
          <span className="sr-only">Gulir lebih cepat</span>
          {[['Gulir lebih cepat ', left, 'bg-chart-3 text-black'], ['Rasakan lajunya ', right, 'bg-[#6d28d9] text-white']].map(([text, x, color]) => <motion.p key={text as string} aria-hidden style={{ x: x as typeof left, skewX: tilt }} className={`w-max py-2 whitespace-pre ${color}`}>{(text as string).repeat(4)}</motion.p>)}
        </div>
      </div>
    </div>
  )
}

export const controls = {
  base: { type: 'range', label: 'Kecepatan dasar', min: 0, max: 15, step: 0.5, default: 3, unit: ' %/detik' },
  boost: { type: 'range', label: 'Dorongan guliran', min: 0, max: 20, step: 1, default: 6 },
  skew: { type: 'range', label: 'Kemiringan', min: 0, max: 40, step: 2, default: 12, unit: ' derajat' },
} satisfies Controls

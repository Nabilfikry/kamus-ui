import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { Volume, Volume2 } from 'lucide-react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'

export default function ElasticSlider({ stretch = 18, height = 14 }) {
  const track = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState(60)
  const over = useMotionValue(0)
  const scaleX = useTransform(over, (v) => 1 + Math.abs(v) / 260)
  const scaleY = useTransform(over, (v) => 1 - Math.abs(v) / 90)
  const left = useTransform(over, (v) => Math.min(0, v)), right = useTransform(over, (v) => Math.max(0, v))
  const set = (e: React.PointerEvent) => {
    const b = track.current!.getBoundingClientRect(), x = e.clientX - b.left, extra = x < 0 ? x : Math.max(0, x - b.width)
    setValue(Math.round(Math.max(0, Math.min(100, (x / b.width) * 100))))
    over.set(Math.sign(extra) * Math.log1p(Math.abs(extra) / 12) * stretch)
  }
  return (
    <div className="flex w-full max-w-xs items-center gap-4">
      <motion.span style={{ x: left }}><Volume /></motion.span>
      <div role="slider" tabIndex={0} aria-label="Volume" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} onKeyDown={(e) => { const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (step) { e.preventDefault(); setValue(Math.max(0, Math.min(100, value + step))) } }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); set(e) }} onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && set(e)} onLostPointerCapture={() => void animate(over, 0, { type: 'spring', stiffness: 500, damping: 14 })} className="flex-1 cursor-grab touch-none py-5">
        <motion.div ref={track} style={{ scaleX, scaleY, height }} className="overflow-hidden rounded-full bg-muted"><div style={{ width: `${value}%` }} className="h-full bg-chart-6" /></motion.div>
      </div>
      <motion.span style={{ x: right }}><Volume2 /></motion.span>
    </div>
  )
}

export const controls = {
  stretch: { type: 'range', label: 'Kelenturan', min: 0, max: 40, step: 1, default: 18 },
  height: { type: 'range', label: 'Tebal', min: 6, max: 40, step: 2, default: 14, unit: ' px' },
} satisfies Controls

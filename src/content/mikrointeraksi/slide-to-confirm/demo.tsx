import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { Check, ChevronsRight } from 'lucide-react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'

export default function SlideToConfirm({ threshold = 85, color = '#0f766e' }) {
  const track = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)
  const x = useMotionValue(0)
  const width = useTransform(x, (v) => v + 64)
  const fade = useTransform(x, [0, 160], [1, 0])
  const max = () => track.current!.clientWidth - 64
  const finish = (ok: boolean) => { setDone(ok); void animate(x, ok ? max() : 0, { type: 'spring', stiffness: 400, damping: 36 }) }
  return (
    <div className="grid w-full max-w-xs gap-4">
      <div ref={track} className="relative h-16 rounded-full bg-muted">
        <motion.span aria-hidden style={{ width, background: color }} className="absolute inset-y-0 left-0 rounded-full" />
        <motion.span aria-hidden style={{ opacity: done ? 1 : fade }} className={`absolute inset-0 grid place-items-center font-medium ${done ? 'text-white' : ''}`}>{done ? 'Terbayar' : 'Geser untuk bayar'}</motion.span>
        <motion.button aria-label={done ? 'Terbayar' : 'Bayar Rp48.000'} drag={done ? false : 'x'} dragConstraints={track} dragElastic={0} dragMomentum={false} style={{ x }} onDragEnd={() => finish(x.get() / max() >= threshold / 100)} onKeyDown={(e) => (e.key === 'Enter' || e.key === 'ArrowRight') && finish(true)} className="absolute top-1 left-1 grid size-14 cursor-grab touch-none place-items-center rounded-full bg-white text-black active:cursor-grabbing">{done ? <Check /> : <ChevronsRight />}</motion.button>
      </div>
      <button onClick={() => finish(false)} className={`text-sm text-link ${done ? '' : 'invisible'}`}>Ulangi</button>
    </div>
  )
}

export const controls = {
  threshold: { type: 'range', label: 'Batas geser', min: 40, max: 100, step: 5, default: 85, unit: ' %' },
  color: { type: 'color', label: 'Warna', default: '#0f766e' },
} satisfies Controls

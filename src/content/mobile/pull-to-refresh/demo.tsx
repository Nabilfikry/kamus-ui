import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { RotateCw } from 'lucide-react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'

const colors = ['bg-chart-4', 'bg-chart-2', 'bg-chart-5', 'bg-chart-3', 'bg-chart-1']

export default function PullToRefresh({ threshold = 70, elastic = 0.45 }) {
  const y = useMotionValue(0)
  const rotate = useTransform(y, [0, threshold], [0, 300])
  const opacity = useTransform(y, [10, threshold], [0, 1])
  const [loading, setLoading] = useState(false)
  const [count, setCount] = useState(0)
  const refresh = async () => {
    setLoading(true)
    await animate(y, 56)
    setTimeout(() => { setLoading(false); setCount((n) => n + 1); animate(y, 0) }, 900)
  }
  return (
    <div className="relative h-full overflow-hidden p-5 text-sm">
      <motion.span style={{ opacity, rotate: loading ? undefined : rotate }} animate={loading ? { rotate: 360 } : undefined} transition={loading ? { repeat: Infinity, duration: 0.7, ease: 'linear' } : undefined} className="absolute top-5 left-1/2 -ml-3 text-chart-4"><RotateCw /></motion.span>
      <motion.div
        drag={loading ? false : 'y'}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: elastic }}
        style={{ y }}
        onDragEnd={() => { if (y.get() > threshold) void refresh() }}
        className="mx-auto h-full max-w-sm cursor-grab touch-none space-y-2.5 bg-background select-none"
      >
        <div className="flex justify-between"><p aria-live="polite" className="text-muted-foreground">{count ? `Diperbarui ${count} kali` : 'Tarik ke bawah'}</p><button onClick={refresh} disabled={loading} className="text-link">Muat ulang</button></div>
        {colors.map((_, i) => <div key={i} className="flex items-center gap-3 rounded-xl border bg-card p-3"><span className={`size-9 rounded-full ${colors[(i + count) % 5]}`} /><span className="h-2.5 w-1/2 rounded bg-muted" /></div>)}
      </motion.div>
    </div>
  )
}

export const controls = {
  threshold: { type: 'range', label: 'Ambang tarik', min: 30, max: 120, step: 10, default: 70, unit: ' px' },
  elastic: { type: 'range', label: 'Kelenturan', min: 0.1, max: 0.9, step: 0.05, default: 0.45 },
} satisfies Controls

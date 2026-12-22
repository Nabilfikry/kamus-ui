import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

/** Isi halaman contoh supaya ada yang digulir. */
const Page = () => (
  <div className="mx-auto max-w-2xl space-y-3 p-5" aria-hidden>
    <div className="h-36 rounded-2xl bg-chart-5/80" />
    <div className="grid grid-cols-3 gap-3">
      <div className="h-24 rounded-xl bg-chart-3/80" /><div className="h-24 rounded-xl bg-chart-4/80" /><div className="h-24 rounded-xl bg-chart-2/80" />
    </div>
    {[70, 90, 60, 80].map((w) => <div key={w} className="h-3 rounded bg-muted" style={{ width: `${w}%` }} />)}
    <div className="h-52 rounded-2xl bg-chart-1/80" />
    <div className="grid grid-cols-2 gap-3"><div className="h-40 rounded-xl bg-chart-6/80" /><div className="h-40 rounded-xl bg-chart-4/80" /></div>
    <div className="h-52 rounded-2xl bg-chart-3/80" />
  </div>
)

export default function SmoothScroll({ lerp = 0.08, step = 1.4 }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let target = el.scrollTop, now = target, frame = 0
    const tick = () => {
      now += (target - now) * lerp
      el.scrollTop = now
      frame = Math.abs(target - now) > 0.5 ? requestAnimationFrame(tick) : 0
    }
    const wheel = (e: WheelEvent) => {
      const max = el.scrollHeight - el.clientHeight
      if ((e.deltaY < 0 && el.scrollTop <= 0) || (e.deltaY > 0 && el.scrollTop >= max - 1)) return
      e.preventDefault()
      if (!frame) now = target = el.scrollTop
      target = Math.max(0, Math.min(max, target + e.deltaY * step))
      frame ||= requestAnimationFrame(tick)
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => { el.removeEventListener('wheel', wheel); cancelAnimationFrame(frame) }
  }, [lerp, step])
  return <div ref={ref} tabIndex={0} className="overflow-y-auto"><p className="px-5 pt-5 text-lg font-medium">Putar roda mouse di sini.</p><Page /></div>
}

export const controls = {
  lerp: { type: 'range', label: 'Kelembutan', min: 0.02, max: 0.4, step: 0.01, default: 0.08 },
  step: { type: 'range', label: 'Jarak per putaran', min: 0.5, max: 4, step: 0.1, default: 1.4, unit: ' x' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const words = ['Hujan', 'Awan', 'Laut', 'Uap']

export default function TextMorph({ duration = 1.4, pause = 0.8, goo = 140 }) {
  const a = useRef<HTMLSpanElement>(null)
  const b = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const first = a.current!, second = b.current!, start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = (now - start) / 1000 / (duration + pause), index = Math.floor(t)
      const p = Math.min(1, ((t - index) * (duration + pause)) / duration)
      const show = (el: HTMLSpanElement, word: string, amount: number) => { el.textContent = word; el.style.filter = `blur(${Math.min(8 / Math.max(amount, 0.001) - 8, 100)}px)`; el.style.opacity = `${amount ** 0.4}` }
      show(first, words[index % words.length], 1 - p)
      show(second, words[(index + 1) % words.length], p)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [duration, pause])
  return (
    <h2 className="relative h-28 w-full text-center text-7xl font-bold tracking-tight text-chart-1">
      <svg className="absolute size-0" aria-hidden><filter id="lebur"><feColorMatrix values={`1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ${goo} ${-goo * 0.44}`} /></filter></svg>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden className="absolute inset-0 [filter:url(#lebur)]"><span ref={a} className="absolute inset-0 grid place-items-center" /><span ref={b} className="absolute inset-0 grid place-items-center" /></span>
    </h2>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi lebur', min: 0.4, max: 4, step: 0.1, default: 1.4, unit: ' detik' },
  pause: { type: 'range', label: 'Jeda', min: 0, max: 3, step: 0.1, default: 0.8, unit: ' detik' },
  goo: { type: 'range', label: 'Kepekatan', min: 20, max: 255, step: 5, default: 140 },
} satisfies Controls

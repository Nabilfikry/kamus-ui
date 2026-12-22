import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

export default function Confetti({ count = 120, power = 13, gravity = 0.32 }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  const burst = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = canvas.current!, ctx = el.getContext('2d')!, w = (el.width = el.clientWidth * 2), h = (el.height = el.clientHeight * 2)
    const colors = [1, 2, 3, 4, 5, 6].map((n) => getComputedStyle(el).getPropertyValue(`--chart-${n}`))
    const bits = Array.from({ length: count }, (_, i) => { const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.5, v = power * (0.6 + Math.random() * 1.2); return { x: w / 2, y: h * 0.72, vx: Math.cos(a) * v * 1.5, vy: Math.sin(a) * v * 1.7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: colors[i % 6], s: 8 + Math.random() * 10 } })
    cancelAnimationFrame(frame.current)
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      let alive = false
      for (const b of bits) {
        b.vy += gravity; b.vx *= 0.985; b.x += b.vx; b.y += b.vy; b.r += b.vr
        if (b.y < h + 20) alive = true
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.scale(1, Math.cos(b.r * 2)); ctx.fillStyle = b.c; ctx.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * 0.66); ctx.restore()
      }
      if (alive) frame.current = requestAnimationFrame(tick)
    }
    tick()
  }
  return (
    <div className="relative grid h-80 w-full max-w-md place-items-center">
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
      <button onClick={burst} className="mt-32 rounded-full bg-chart-3 px-6 py-3 font-semibold text-black active:scale-95">Rayakan</button>
    </div>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah', min: 20, max: 400, step: 10, default: 120 },
  power: { type: 'range', label: 'Kekuatan', min: 4, max: 28, step: 1, default: 13 },
  gravity: { type: 'range', label: 'Gravitasi', min: 0.05, max: 1, step: 0.05, default: 0.32 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const seed = Array.from({ length: 160 }, (_, i) => ({ x: (i * 0.618) % 1, y: (i * 0.367) % 1, vx: Math.sin(i * 5) * 0.03, vy: Math.cos(i * 3) * 0.03 }))

/** Canvas yang mengikuti ukuran wadahnya dan memanggil draw di setiap frame. */
function useCanvas(draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, mouse: { x: number; y: number }) => void) {
  const ref = useRef<HTMLCanvasElement>(null)
  const latest = useRef(draw)
  useEffect(() => { latest.current = draw })
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext('2d')!, mouse = { x: -9999, y: -9999 }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    canvas.onpointermove = (e) => { mouse.x = e.offsetX; mouse.y = e.offsetY }
    canvas.onpointerleave = () => { mouse.x = mouse.y = -9999 }
    let frame = requestAnimationFrame(function loop(now) {
      const w = canvas.clientWidth, h = canvas.clientHeight, k = Math.min(devicePixelRatio, 2)
      if (canvas.width !== Math.round(w * k) || canvas.height !== Math.round(h * k)) { canvas.width = Math.round(w * k); canvas.height = Math.round(h * k) }
      ctx.setTransform(k, 0, 0, k, 0, 0)
      latest.current(ctx, w, h, still ? 6 : now / 1000, mouse)
      frame = requestAnimationFrame(loop)
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  return ref
}

export default function ParticleNetwork({ count = 60, reach = 95, speed = 1 }) {
  const ref = useCanvas((ctx, w, h, t, mouse) => {
    const color = getComputedStyle(ctx.canvas).color
    ctx.clearRect(0, 0, w, h)
    const wrap = (v: number) => Math.abs((((v % 2) + 2) % 2) - 1)
    const dots = seed.slice(0, count).map((d) => ({ x: wrap(d.x + d.vx * t * speed) * w, y: wrap(d.y + d.vy * t * speed) * h }))
    dots.push(mouse)
    ctx.strokeStyle = ctx.fillStyle = color
    dots.forEach((a, i) => {
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(a.x, a.y, 2.2, 0, 7); ctx.fill()
      for (let j = i + 1; j < dots.length; j++) { const b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < reach) { ctx.globalAlpha = 1 - d / reach; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke() } }
    })
    ctx.globalAlpha = 1
  })
  return <canvas ref={ref} aria-hidden className="text-chart-2" />
}

export const controls = {
  count: { type: 'range', label: 'Jumlah titik', min: 10, max: 160, step: 10, default: 60 },
  reach: { type: 'range', label: 'Jarak hubung', min: 30, max: 200, step: 5, default: 95, unit: ' px' },
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 5, step: 0.1, default: 1, unit: ' x' },
} satisfies Controls

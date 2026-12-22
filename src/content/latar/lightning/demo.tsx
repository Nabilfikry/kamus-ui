import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const random = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5) % 1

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

export default function Lightning({ every = 2.4, branches = 4, color = '#c4b5fd' }) {
  const ref = useCanvas((ctx, w, h, t) => {
    ctx.fillStyle = '#0f0a1f'; ctx.fillRect(0, 0, w, h)
    const strike = Math.floor(t / every), age = (t % every) / every, seed = strike * 91
    const power = Math.max(0, 1 - age * 2.2)
    if (power <= 0) return
    ctx.fillStyle = `rgb(167 139 250 / ${power * 0.12})`; ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 22; ctx.lineCap = 'round'
    const bolt = (x: number, y: number, x2: number, y2: number, width: number, id: number) => {
      let pts = [[x, y], [x2, y2]], bend = Math.hypot(x2 - x, y2 - y) * 0.22
      for (let k = 0; k < 6; k++) { pts = pts.flatMap((p, i) => { const q = pts[i + 1]; return q ? [p, [(p[0] + q[0]) / 2 + (random(id + i * 7 + k * 31) - 0.5) * bend, (p[1] + q[1]) / 2 + (random(id + i * 13 + k * 17) - 0.5) * bend * 0.4]] : [p] }); bend /= 1.9 }
      ctx.lineWidth = width; ctx.globalAlpha = power; ctx.beginPath(); pts.forEach(([a, b]) => ctx.lineTo(a, b)); ctx.stroke()
      if (width > 1.2) for (let b = 0; b < branches; b++) { const [a, c] = pts[Math.floor(random(id + b * 5) * pts.length * 0.8)]; bolt(a, c, a + (random(id + b) - 0.5) * w * 0.5, c + h * 0.3, width * 0.35, id + b * 77 + 1) }
    }
    bolt(w * (0.3 + random(seed) * 0.4), -10, w * (0.25 + random(seed + 1) * 0.5), h * 0.95, 3.4, seed)
    ctx.globalAlpha = 1; ctx.shadowBlur = 0
  })
  return <canvas ref={ref} aria-hidden className="" />
}

export const controls = {
  every: { type: 'range', label: 'Jarak sambaran', min: 0.8, max: 8, step: 0.2, default: 2.4, unit: ' detik' },
  branches: { type: 'range', label: 'Cabang', min: 0, max: 8, step: 1, default: 4 },
  color: { type: 'color', label: 'Warna', default: '#c4b5fd' },
} satisfies Controls

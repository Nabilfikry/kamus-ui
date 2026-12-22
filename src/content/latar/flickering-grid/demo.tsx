import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const colors = ['#f59e0b', '#84cc16', '#14b8a6']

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

export default function FlickeringGrid({ size = 7, gap = 5, speed = 1 }) {
  const ref = useCanvas((ctx, w, h, t, mouse) => {
    ctx.fillStyle = '#0c0a09'; ctx.fillRect(0, 0, w, h)
    const step = size + gap
    for (let y = 0; y * step < h; y++) for (let x = 0; x * step < w; x++) {
      const r = Math.abs(Math.sin(x * 127.1 + y * 311.7) * 43758.5) % 1, near = Math.exp(-((x * step - mouse.x) ** 2 + (y * step - mouse.y) ** 2) / 3500)
      ctx.globalAlpha = Math.min(1, 0.06 + Math.max(0, Math.sin(t * speed * (0.5 + r) + r * 40)) ** 4 * 0.8 + near)
      ctx.fillStyle = colors[Math.floor((x / (w / step)) * 3)] ?? colors[2]
      ctx.fillRect(x * step, y * step, size, size)
    }
    ctx.globalAlpha = 1
  })
  return <canvas ref={ref} aria-hidden className="" />
}

export const controls = {
  size: { type: 'range', label: 'Ukuran kotak', min: 2, max: 24, step: 1, default: 7, unit: ' px' },
  gap: { type: 'range', label: 'Jarak', min: 0, max: 16, step: 1, default: 5, unit: ' px' },
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 4, step: 0.1, default: 1, unit: ' x' },
} satisfies Controls

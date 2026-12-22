import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const ramp = ' .:-=+*#%@'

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

export default function AsciiBackground({ size = 13, speed = 1, hue = 20 }) {
  const ref = useCanvas((ctx, w, h, t) => {
    ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, w, h)
    ctx.font = `${size}px monospace`; ctx.textBaseline = 'top'
    const cw = size * 0.6
    for (let y = 0; y < h; y += size) for (let x = 0; x < w; x += cw) {
      const u = (x - w / 2) / h, v = (y - h / 2) / h, r = Math.hypot(u, v)
      const shade = Math.sin(r * 14 - t * speed * 2) * 0.5 + 0.5, spin = Math.sin(Math.atan2(v, u) * 3 + t * speed) * 0.5 + 0.5
      const level = Math.max(0, shade * spin * 1.3 - r * 0.45)
      ctx.fillStyle = `hsl(${hue + r * 90} 85% ${45 + level * 35}%)`
      ctx.fillText(ramp[Math.min(9, Math.floor(level * 10))], x, y)
    }
  })
  return <canvas ref={ref} aria-hidden className="" />
}

export const controls = {
  size: { type: 'range', label: 'Ukuran huruf', min: 7, max: 28, step: 1, default: 13, unit: ' px' },
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 4, step: 0.1, default: 1, unit: ' x' },
  hue: { type: 'range', label: 'Rona awal', min: 0, max: 360, step: 10, default: 20, unit: ' derajat' },
} satisfies Controls

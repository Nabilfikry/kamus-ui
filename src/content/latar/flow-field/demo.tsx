import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const colors = ['#f59e0b', '#ec4899', '#14b8a6', '#8b5cf6', '#f97316']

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

export default function FlowField({ count = 320, length = 12, swirl = 1 }) {
  const ref = useCanvas((ctx, w, h, t) => {
    ctx.fillStyle = '#18181b'; ctx.fillRect(0, 0, w, h)
    ctx.lineWidth = 1.6; ctx.lineCap = 'round'
    for (let i = 0; i < count; i++) {
      let x = ((i * 0.618) % 1) * w, y = ((i * 0.2741) % 1) * h
      ctx.strokeStyle = colors[i % 5]; ctx.beginPath(); ctx.moveTo(x, y)
      for (let s = 0; s < length; s++) { const a = Math.sin(x * 0.006 * swirl + t * 0.25) * 2 + Math.cos(y * 0.008 * swirl - t * 0.2) * 2; x += Math.cos(a) * 5; y += Math.sin(a) * 5; ctx.lineTo(x, y) }
      ctx.stroke()
    }
  })
  return <canvas ref={ref} aria-hidden className="" />
}

export const controls = {
  count: { type: 'range', label: 'Jumlah garis', min: 50, max: 800, step: 50, default: 320 },
  length: { type: 'range', label: 'Panjang', min: 3, max: 40, step: 1, default: 12 },
  swirl: { type: 'range', label: 'Pusaran', min: 0.2, max: 4, step: 0.1, default: 1 },
} satisfies Controls

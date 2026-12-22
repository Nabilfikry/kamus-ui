import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const bump = (x: number) => Math.exp(-x * x * 9)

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

export default function WaveLines({ lines = 26, amplitude = 22, color = '#fafaf9', ground = '#1c1917' }) {
  const ref = useCanvas((ctx, w, h, t, mouse) => {
    ctx.fillStyle = ground; ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = color; ctx.lineWidth = 1.8
    for (let i = 0; i < lines; i++) {
      const base = h * 0.22 + (i / lines) * h * 0.7
      ctx.beginPath()
      for (let x = 0; x <= w; x += 4) {
        const u = x / w - 0.5, near = Math.exp(-((x - mouse.x) ** 2 + (base - mouse.y) ** 2) / 5000)
        const n = Math.sin(x * 0.06 + i * 1.7 + t * 1.3) + Math.sin(x * 0.031 - i * 2.3 - t) + Math.sin(x * 0.11 + i * 5 + t * 0.7) * 0.6
        ctx.lineTo(x, base - (Math.abs(n) * bump(u) + near * 1.4) * amplitude)
      }
      ctx.fill(); ctx.stroke()
    }
  })
  return <canvas ref={ref} aria-hidden className="" />
}

export const controls = {
  lines: { type: 'range', label: 'Jumlah garis', min: 6, max: 60, step: 1, default: 26 },
  amplitude: { type: 'range', label: 'Tinggi', min: 0, max: 60, step: 2, default: 22, unit: ' px' },
  color: { type: 'color', label: 'Warna garis', default: '#fafaf9' },
  ground: { type: 'color', label: 'Warna latar', default: '#1c1917' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const chars = 'アイウエオカキクケコサシスセソ0123456789'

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

export default function MatrixRain({ speed = 1, size = 16, tail = 16, color = '#22c55e' }) {
  const ref = useCanvas((ctx, w, h, t) => {
    ctx.fillStyle = '#03120a'; ctx.fillRect(0, 0, w, h)
    ctx.font = `${size}px monospace`
    const rows = Math.ceil(h / size)
    for (let c = 0; c * size < w; c++) {
      const pace = 4 + ((c * 7.3) % 9), head = Math.floor((t * speed * pace + c * 13) % (rows + tail))
      for (let i = 0; i < tail; i++) { const y = head - i; if (y < 0 || y > rows) continue; ctx.globalAlpha = 1 - i / tail; ctx.fillStyle = i === 0 ? '#ecfccb' : color; ctx.fillText(chars[(c * 31 + y * 17 + Math.floor(t * 3 + c)) % chars.length], c * size, y * size) }
    }
    ctx.globalAlpha = 1
  })
  return <canvas ref={ref} aria-hidden className="" />
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 4, step: 0.1, default: 1, unit: ' x' },
  size: { type: 'range', label: 'Ukuran huruf', min: 8, max: 32, step: 1, default: 16, unit: ' px' },
  tail: { type: 'range', label: 'Panjang ekor', min: 4, max: 40, step: 1, default: 16 },
  color: { type: 'color', label: 'Warna', default: '#22c55e' },
} satisfies Controls

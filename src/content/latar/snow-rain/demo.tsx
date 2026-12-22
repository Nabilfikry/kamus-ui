import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const drops = Array.from({ length: 300 }, (_, i) => ({ x: (i * 0.618) % 1, y: (i * 0.271) % 1, z: 0.3 + ((i * 0.77) % 1) * 0.7 }))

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

export default function SnowRain({ kind = 'salju', count = 160, wind = 1 }) {
  const ref = useCanvas((ctx, w, h, t) => {
    const rain = kind === 'hujan', sky = ctx.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, rain ? '#1e293b' : '#1e3a5f'); sky.addColorStop(1, rain ? '#475569' : '#94a3b8')
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'white'; ctx.strokeStyle = '#cbd5e1'
    for (const { x, y, z } of drops.slice(0, count)) {
      const fall = ((y + t * z * (rain ? 1.5 : 0.12)) % 1.1) * h, side = (((x + t * wind * 0.05 * z + (rain ? 0 : Math.sin(t + x * 30) * 0.01)) % 1.1) + 1.1) % 1.1 * w
      ctx.globalAlpha = z * 0.9
      ctx.beginPath()
      if (rain) { ctx.lineWidth = z * 1.6; ctx.moveTo(side, fall); ctx.lineTo(side - wind * 5 * z, fall - 22 * z); ctx.stroke() } else { ctx.arc(side, fall, z * 4, 0, 7); ctx.fill() }
    }
    ctx.globalAlpha = 1
  })
  return <canvas ref={ref} aria-hidden className="" />
}

export const controls = {
  kind: { type: 'select', label: 'Jenis', options: ['salju', 'hujan'], default: 'salju' },
  count: { type: 'range', label: 'Jumlah', min: 20, max: 300, step: 20, default: 160 },
  wind: { type: 'range', label: 'Angin', min: -5, max: 5, step: 0.5, default: 1 },
} satisfies Controls

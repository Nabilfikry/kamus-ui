import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

export default function ParticleText({ gap = 4, push = 60 }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!, ctx = el.getContext('2d')!
    const w = el.width, h = el.height
    ctx.font = '900 210px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText('PASIR', w / 2, h / 2, w - 40)
    const data = ctx.getImageData(0, 0, w, h).data
    const colors = ['--chart-3', '--chart-4', '--chart-5'].map((name) => getComputedStyle(el).getPropertyValue(name))
    const dots: { x: number; y: number; tx: number; ty: number; vx: number; vy: number; c: string }[] = []
    for (let y = 0; y < h; y += gap * 2) for (let x = 0; x < w; x += gap * 2) if (data[(y * w + x) * 4 + 3] > 128) dots.push({ x: Math.random() * w, y: Math.random() * h, tx: x, ty: y, vx: 0, vy: 0, c: colors[Math.floor((x / w) * 3)] })
    const mouse = { x: -999, y: -999 }
    const move = (e: PointerEvent) => { const box = el.getBoundingClientRect(); mouse.x = ((e.clientX - box.left) / box.width) * w; mouse.y = ((e.clientY - box.top) / box.height) * h }
    const leave = () => { mouse.x = mouse.y = -999 }
    let frame = requestAnimationFrame(function tick() {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy) || 1, force = Math.max(0, 1 - dist / (push * 2)) * 5
        d.vx = (d.vx + (d.tx - d.x) * 0.012 + (dx / dist) * force) * 0.88
        d.vy = (d.vy + (d.ty - d.y) * 0.012 + (dy / dist) * force) * 0.88
        d.x += d.vx; d.y += d.vy
        ctx.fillStyle = d.c; ctx.fillRect(d.x, d.y, gap * 1.2, gap * 1.2)
      }
      frame = requestAnimationFrame(tick)
    })
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [gap, push])
  return <canvas ref={canvas} width={1000} height={420} role="img" aria-label="Pasir" className="w-full max-w-lg touch-none" />
}

export const controls = {
  gap: { type: 'range', label: 'Kerapatan titik', min: 2, max: 10, step: 1, default: 4, unit: ' px' },
  push: { type: 'range', label: 'Jangkauan dorong', min: 10, max: 150, step: 10, default: 60, unit: ' px' },
} satisfies Controls

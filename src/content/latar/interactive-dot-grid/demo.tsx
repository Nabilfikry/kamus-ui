import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

export default function InteractiveDotGrid({ gap = 26, radius = 170, push = 16, color = '#3b82f6', paused = false }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const stopped = useRef(paused)
  useEffect(() => { stopped.current = paused }, [paused])

  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: 0, y: 0, on: false }, eased = { x: 0, y: 0, power: 0 }
    let frame = 0, last = performance.now(), time = 0

    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight, k = Math.min(2, devicePixelRatio)
      if (canvas.width !== Math.round(w * k) || canvas.height !== Math.round(h * k)) { canvas.width = Math.round(w * k); canvas.height = Math.round(h * k) }
      ctx.setTransform(k, 0, 0, k, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const base = getComputedStyle(canvas).color
      for (let gy = gap / 2; gy < h + gap; gy += gap)
        for (let gx = gap / 2; gx < w + gap; gx += gap) {
          const wave = Math.sin(gx * 0.008 + time * 0.5) + Math.cos(gy * 0.01 - time * 0.4)
          let x = gx + Math.cos(gy * 0.02 + time * 0.6) * 2.5, y = gy + Math.sin(gx * 0.02 + time * 0.5) * 2.5
          const dx = x - eased.x, dy = y - eased.y, distance = Math.hypot(dx, dy) || 1
          const near = eased.power * Math.max(0, 1 - distance / radius) ** 2
          x += (dx / distance) * near * push * 2
          y += (dy / distance) * near * push * 2
          const size = 1.5 + near * 1.8
          ctx.globalAlpha = 0.17 + wave * 0.05 + near * 0.7
          ctx.fillStyle = near > 0.03 ? color : base
          ctx.fillRect(x - size / 2, y - size / 2, size, size)
        }
    }
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      if (stopped.current) return
      time += delta
      const follow = 1 - Math.exp(-delta * 7)
      eased.x += (mouse.x - eased.x) * follow
      eased.y += (mouse.y - eased.y) * follow
      eased.power += ((mouse.on ? 1 : 0) - eased.power) * follow * 0.6
      draw()
    }
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      mouse.x = e.clientX - box.left
      mouse.y = e.clientY - box.top
      if (eased.power < 0.02) { eased.x = mouse.x; eased.y = mouse.y }
      mouse.on = mouse.x > 0 && mouse.y > 0 && mouse.x < box.width && mouse.y < box.height
    }
    const leave = () => { mouse.on = false }

    const resize = new ResizeObserver(draw)
    resize.observe(canvas)
    if (still) return () => resize.disconnect()
    frame = requestAnimationFrame(tick)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); resize.disconnect(); window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave) }
  }, [gap, radius, push, color])

  return <canvas ref={ref} aria-hidden className="pointer-events-none block size-full text-foreground" />
}

export const controls = {
  gap: { type: 'range', label: 'Jarak titik', min: 14, max: 60, step: 1, default: 26, unit: ' px' },
  radius: { type: 'range', label: 'Radius kursor', min: 60, max: 360, step: 10, default: 170, unit: ' px' },
  push: { type: 'range', label: 'Kuat dorongan', min: 0, max: 40, step: 1, default: 16 },
  color: { type: 'color', label: 'Warna', default: '#3b82f6' },
} satisfies Controls

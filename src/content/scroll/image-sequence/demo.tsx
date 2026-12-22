import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'

function draw(canvas: HTMLCanvasElement, frame: number, frames: number) {
  const ctx = canvas.getContext('2d')!, t = (frame / frames) * Math.PI * 2, c = Math.cos(t)
  ctx.clearRect(0, 0, 600, 600)
  ctx.fillStyle = '#00000055'; ctx.beginPath(); ctx.ellipse(300, 515, 150, 20, 0, 0, Math.PI * 2); ctx.fill()
  const handle = 300 + Math.sin(t) * 165
  const grip = () => { ctx.lineWidth = 34; ctx.strokeStyle = '#c2410c'; ctx.beginPath(); ctx.ellipse(handle, 330, Math.abs(Math.sin(t)) * 62 + 4, 82, 0, 0, Math.PI * 2); ctx.stroke() }
  if (c < 0) grip()
  const body = ctx.createLinearGradient(150, 0, 450, 0), light = 0.5 + Math.sin(t + 0.6) * 0.3
  body.addColorStop(0, '#9a3412'); body.addColorStop(light, '#fdba74'); body.addColorStop(1, '#9a3412')
  ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(150, 170); ctx.lineTo(172, 480); ctx.ellipse(300, 480, 128, 34, 0, Math.PI, 0, true); ctx.lineTo(450, 170); ctx.fill()
  for (let i = 0; i < 3; i++) { const a = t + i * 2.09, z = Math.cos(a); if (z > 0) { ctx.fillStyle = '#fff7ed'; ctx.beginPath(); ctx.ellipse(300 + Math.sin(a) * 138, 325, 34 * z, 34, 0, 0, Math.PI * 2); ctx.fill() } }
  ctx.fillStyle = '#7c2d12'; ctx.beginPath(); ctx.ellipse(300, 170, 150, 40, 0, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#431407'; ctx.beginPath(); ctx.ellipse(300, 178, 130, 30, 0, 0, Math.PI * 2); ctx.fill()
  if (c >= 0) grip()
}

export default function ImageSequence({ frames = 60, length = 400 }) {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const show = (v: number) => draw(canvas.current!, Math.round(v * frames), frames)
  useEffect(() => show(scrollYProgress.get()))
  useMotionValueEvent(scrollYProgress, 'change', show)
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto [container-type:size]">
      <div style={{ height: `${length}cqh` }}><div className="sticky top-0 grid h-[100cqh] place-items-center bg-amber-100"><canvas ref={canvas} width={600} height={600} role="img" aria-label="Cangkir yang berputar" className="h-[80cqh] max-w-full object-contain" /></div></div>
    </div>
  )
}

export const controls = {
  frames: { type: 'range', label: 'Jumlah gambar', min: 8, max: 120, step: 4, default: 60 },
  length: { type: 'range', label: 'Panjang guliran', min: 200, max: 800, step: 50, default: 400, unit: ' %' },
} satisfies Controls

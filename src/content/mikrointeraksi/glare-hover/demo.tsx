import type { Controls } from '@/lib/controls'
import { useRef } from 'react'

export default function GlareHover({ tilt = 14, strength = 0.7 }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current!, box = el.getBoundingClientRect(), x = (e.clientX - box.left) / box.width, y = (e.clientY - box.top) / box.height
    el.style.setProperty('--x', `${x * 100}%`); el.style.setProperty('--y', `${y * 100}%`)
    el.style.transform = `rotateX(${(0.5 - y) * tilt * 2}deg) rotateY(${(x - 0.5) * tilt * 2}deg)`
  }
  return (
    <div className="perspective-midrange">
      <div ref={ref} onPointerMove={move} onPointerLeave={() => { ref.current!.style.transform = '' }} className="relative isolate h-80 w-56 touch-none overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#1e3a8a,#6d28d9_50%,#be185d)] p-5 text-white transition-transform duration-150 select-none">
        <p className="text-sm">Anggota sejak 2021</p><p className="absolute bottom-5 text-2xl leading-tight font-semibold">Perpustakaan<br />Kota Lama</p>
        <div aria-hidden style={{ opacity: strength, backgroundPosition: 'var(--x, 30%) var(--y, 20%)' }} className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_8%,#fde04755_12%,#67e8f955_18%,#f9a8d455_24%,transparent_32%)] bg-[length:250%_250%] mix-blend-color-dodge" />
        <div aria-hidden style={{ background: `radial-gradient(circle at var(--x, 30%) var(--y, 20%), rgb(255 255 255 / ${strength * 0.75}), transparent 45%)` }} className="absolute inset-0 mix-blend-overlay" />
      </div>
    </div>
  )
}

export const controls = {
  tilt: { type: 'range', label: 'Kemiringan', min: 0, max: 30, step: 1, default: 14, unit: ' derajat' },
  strength: { type: 'range', label: 'Kekuatan kilau', min: 0, max: 1, step: 0.05, default: 0.7 },
} satisfies Controls

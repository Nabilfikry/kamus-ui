import type { Controls } from '@/lib/controls'
import { useRef } from 'react'

const min = 200

export default function TextPressure({ radius = 160, max = 900 }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const press = (x: number | null) => {
    for (const el of ref.current!.querySelectorAll<HTMLElement>('[data-char]')) {
      const box = el.getBoundingClientRect()
      const near = x === null ? 0 : Math.max(0, 1 - Math.abs(x - box.left - box.width / 2) / radius)
      el.style.fontWeight = `${min + near * (max - min)}`
      el.style.scale = `1 ${1 + near * 0.35}`
    }
  }
  return (
    <h2 ref={ref} aria-label="Tekanan" onPointerMove={(e) => press(e.clientX)} onPointerLeave={() => press(null)} className="flex w-full max-w-lg touch-none justify-between py-10 text-6xl sm:text-7xl">
      {[...'Tekanan'].map((char, i) => <span key={i} data-char aria-hidden style={{ fontWeight: min + i * 95 }} className="origin-bottom transition-[font-weight,scale] duration-150 select-none">{char}</span>)}
    </h2>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Jangkauan', min: 40, max: 400, step: 20, default: 160, unit: ' px' },
  max: { type: 'range', label: 'Ketebalan maksimum', min: 400, max: 900, step: 50, default: 900 },
} satisfies Controls

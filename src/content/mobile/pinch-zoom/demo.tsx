import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { Minus, Plus } from 'lucide-react'

export default function PinchZoom({ max = 4 }) {
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const [view, setView] = useState({ scale: 1.4, x: 0, y: 0 })
  const zoom = (by: number) => setView((v) => ({ ...v, scale: Math.min(max, Math.max(1, v.scale * by)) }))
  const distance = () => { const [a, b] = [...pointers.current.values()]; return Math.hypot(a.x - b.x, a.y - b.y) }
  return (
    <div
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY }) }}
      onPointerUp={(e) => pointers.current.delete(e.pointerId)}
      onPointerCancel={(e) => pointers.current.delete(e.pointerId)}
      onPointerMove={(e) => {
        const last = pointers.current.get(e.pointerId)
        if (!last) return
        const two = pointers.current.size === 2
        const before = two ? distance() : 1
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
        if (two) zoom(distance() / before)
        else setView((v) => ({ ...v, x: v.x + e.clientX - last.x, y: v.y + e.clientY - last.y }))
      }}
      className="relative h-64 w-full max-w-sm cursor-grab touch-none overflow-hidden rounded-2xl border bg-[#fde8c8]"
    >
      <svg viewBox="0 0 200 140" aria-label="Peta contoh" role="img" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }} className="size-full">
        <path d="M0 90Q60 60 110 95T200 80v60H0z" fill="#5eead4" /><path d="M20 20h40v30H20zM75 15h30v40H75zM130 25h50v35h-50z" fill="#f9a8d4" /><path d="M0 62h200M68 0v80M118 0v85" stroke="#fff" strokeWidth="5" /><circle cx="118" cy="62" r="5" fill="#be185d" />
      </svg>
      <div className="absolute right-3 bottom-3 grid overflow-hidden rounded-xl border bg-background"><button aria-label="Perbesar" onClick={() => zoom(1.3)} className="p-2.5"><Plus className="size-4" /></button><button aria-label="Perkecil" onClick={() => zoom(1 / 1.3)} className="border-t p-2.5"><Minus className="size-4" /></button></div>
    </div>
  )
}

export const controls = {
  max: { type: 'range', label: 'Skala maksimum', min: 2, max: 10, step: 0.5, default: 4, unit: ' x' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'

export default function ResizablePanels({ min = 25 }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState(40)
  const set = (value: number) => setSize(Math.min(100 - min, Math.max(min, value)))
  return (
    <div ref={box} className="flex h-52 w-full max-w-md overflow-hidden rounded-2xl border text-sm">
      <div style={{ width: `${size}%` }} className="overflow-hidden bg-card p-4">
        {['bg-chart-4', 'bg-chart-3', 'bg-chart-2'].map((color, i) => (
          <p key={color} className="flex items-center gap-2 py-1.5 whitespace-nowrap"><span className={`size-2.5 rounded-sm ${color}`} />Bab {i + 1}</p>
        ))}
      </div>
      <div
        role="separator"
        tabIndex={0}
        aria-label="Lebar daftar bab"
        aria-orientation="vertical"
        aria-valuenow={Math.round(size)}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const rect = box.current!.getBoundingClientRect()
          set(((e.clientX - rect.left) / rect.width) * 100)
        }}
        onKeyDown={(e) => set(size + (e.key === 'ArrowRight' ? 5 : e.key === 'ArrowLeft' ? -5 : 0))}
        className="group relative w-px cursor-col-resize touch-none bg-border after:absolute after:inset-y-0 after:-inset-x-2"
      >
        <span className="absolute top-1/2 left-1/2 z-1 h-10 w-1.5 -translate-1/2 rounded-full bg-input group-hover:bg-primary group-focus-visible:bg-primary" />
      </div>
      <p className="flex-1 overflow-hidden p-4 leading-6 text-muted-foreground">Seret garis di tengah, atau fokuskan lalu tekan panah kiri dan kanan.</p>
    </div>
  )
}

export const controls = {
  min: { type: 'range', label: 'Lebar minimum', min: 10, max: 45, step: 5, default: 25, unit: ' %' },
} satisfies Controls

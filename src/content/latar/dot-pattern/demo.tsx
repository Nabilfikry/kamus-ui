import type { Controls } from '@/lib/controls'
export default function DotPattern({ gap = 22, size = 1.6, fade = true, color = '#f59e0b' }) {
  return (
    <div className="grid place-items-center">
      <div aria-hidden style={{ backgroundImage: `radial-gradient(${color} ${size}px, transparent ${size + 0.5}px)`, backgroundSize: `${gap}px ${gap}px`, maskImage: fade ? 'radial-gradient(ellipse 60% 60% at center, black 20%, transparent)' : undefined }} className="size-full" />
    </div>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak', min: 8, max: 60, step: 1, default: 22, unit: ' px' },
  size: { type: 'range', label: 'Ukuran titik', min: 0.5, max: 8, step: 0.1, default: 1.6, unit: ' px' },
  fade: { type: 'toggle', label: 'Pudar di tepi', default: true },
  color: { type: 'color', label: 'Warna', default: '#f59e0b' },
} satisfies Controls

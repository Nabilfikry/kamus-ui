import type { Controls } from '@/lib/controls'
export default function SpotlightText({ radius = 110, softness = 60 }) {
  const mask = `radial-gradient(circle ${radius}px at var(--x, 40%) var(--y, 45%), black ${100 - softness}%, transparent)`
  const move = (e: React.PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
  }
  const text = 'Malam menyimpan banyak hal yang siang tidak sempat ceritakan.'
  return (
    <blockquote onPointerMove={move} className="relative max-w-md touch-none text-4xl leading-tight font-semibold tracking-tight">
      <p className="text-muted-foreground/40">{text}</p>
      <p aria-hidden style={{ maskImage: mask, WebkitMaskImage: mask }} className="absolute inset-0 bg-linear-to-br from-chart-3 to-chart-4 bg-clip-text text-transparent">{text}</p>
    </blockquote>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Jari-jari sorot', min: 40, max: 260, step: 10, default: 110, unit: ' px' },
  softness: { type: 'range', label: 'Kelembutan tepi', min: 0, max: 100, step: 5, default: 60, unit: ' %' },
} satisfies Controls

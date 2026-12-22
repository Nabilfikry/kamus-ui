import type { Controls } from '@/lib/controls'
import { ArrowDown } from 'lucide-react'

const text = 'gulir untuk melihat karya • '

export default function CircularText({ duration = 14, radius = 74 }) {
  return (
    <a href="#karya" onClick={(e) => e.preventDefault()} aria-label="Gulir untuk melihat karya" className="group relative grid size-52 place-items-center rounded-full bg-chart-3 text-black">
      <span aria-hidden style={{ animationDuration: `${duration}s` }} className="absolute inset-0 animate-spin font-mono text-sm font-semibold uppercase group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[...text].map((char, i) => <span key={i} style={{ transform: `rotate(${(i / text.length) * 360}deg) translateY(${-radius}px)` }} className="absolute inset-0 grid place-items-center">{char}</span>)}
      </span>
      <ArrowDown className="size-9 transition-transform group-hover:translate-y-1.5" />
    </a>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Satu putaran', min: 3, max: 40, step: 1, default: 14, unit: ' detik' },
  radius: { type: 'range', label: 'Jari-jari', min: 50, max: 92, step: 2, default: 74, unit: ' px' },
} satisfies Controls

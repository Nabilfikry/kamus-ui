import type { Controls } from '@/lib/controls'
import { ArrowUpRight } from 'lucide-react'

export default function ArrowHover({ duration = 0.35, distance = 120 }) {
  const move = { transitionDuration: `${duration}s` }
  return (
    <div style={{ '--p': `${distance}%`, '--m': `${-distance}%` } as React.CSSProperties} className="grid gap-4">
      {[['Baca kisahnya', 'bg-chart-4 text-black'], ['Buka peta', 'bg-chart-6 text-black'], ['Ikut kelas', 'bg-[#6d28d9] text-white']].map(([label, color]) => (
        <a key={label} href="#tujuan" onClick={(e) => e.preventDefault()} className={`group flex items-center justify-between gap-8 rounded-full py-2 pr-2 pl-6 text-lg font-semibold ${color}`}>{label}
          <span aria-hidden className="relative grid size-11 place-items-center overflow-hidden rounded-full bg-black/20"><ArrowUpRight style={move} className="transition-transform ease-out group-hover:[transform:translate(var(--p),var(--m))]" /><ArrowUpRight style={move} className="absolute [transform:translate(var(--m),var(--p))] transition-transform ease-out group-hover:[transform:none]" /></span>
        </a>
      ))}
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1, step: 0.05, default: 0.35, unit: ' detik' },
  distance: { type: 'range', label: 'Jarak', min: 50, max: 250, step: 10, default: 120, unit: ' %' },
} satisfies Controls

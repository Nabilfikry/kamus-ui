import type { Controls } from '@/lib/controls'
const items = [['Musik', '--chart-4'], ['Panggung', '--chart-3'], ['Tiket', '--chart-2']]

export default function OutlineFill({ stroke = 1.5, duration = 0.5 }) {
  return (
    <ul className="grid text-6xl leading-[1.15] font-black tracking-tight">
      {items.map(([label, color], i) => (
        <li key={label}>
          <a href="#contoh" onClick={(e) => e.preventDefault()} className="group relative inline-block outline-none">
            <span style={{ WebkitTextStroke: `${stroke}px var(--muted-foreground)` }} className="text-transparent">{label}</span>
            <span aria-hidden style={{ color: `var(${color})`, transitionDuration: `${duration}s` }} className={`absolute inset-0 transition-[clip-path] ease-out group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)] ${i === 0 ? '[clip-path:inset(0_45%_0_0)]' : '[clip-path:inset(0_100%_0_0)]'}`}>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export const controls = {
  stroke: { type: 'range', label: 'Tebal garis', min: 0.5, max: 5, step: 0.5, default: 1.5, unit: ' px' },
  duration: { type: 'range', label: 'Durasi isi', min: 0.1, max: 2, step: 0.1, default: 0.5, unit: ' detik' },
} satisfies Controls

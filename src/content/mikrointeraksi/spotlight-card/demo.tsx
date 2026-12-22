import type { Controls } from '@/lib/controls'
import { CloudRain, Leaf, Sun, Wind } from 'lucide-react'

const items = [[Sun, 'Cerah', '#f59e0b'], [CloudRain, 'Hujan', '#38bdf8'], [Wind, 'Angin', '#a78bfa'], [Leaf, 'Musim', '#84cc16']] as const

export default function SpotlightCard({ radius = 170, strength = 28 }) {
  const move = (e: React.PointerEvent<HTMLUListElement>) => {
    for (const card of e.currentTarget.children as HTMLCollectionOf<HTMLElement>) { const b = card.getBoundingClientRect(); card.style.setProperty('--x', `${e.clientX - b.left}px`); card.style.setProperty('--y', `${e.clientY - b.top}px`) }
  }
  return (
    <ul onPointerMove={move} className="grid w-full max-w-sm grid-cols-2 gap-2.5">
      {items.map(([Icon, label, color], i) => (
        <li key={label} style={{ background: `radial-gradient(${radius}px circle at var(--x, ${i % 2 ? '-20px' : '120px'}) var(--y, ${i > 1 ? '-20px' : '110px'}), ${color}, var(--border))` }} className="rounded-2xl p-px">
          <div style={{ background: `radial-gradient(${radius}px circle at var(--x, ${i % 2 ? '-20px' : '120px'}) var(--y, ${i > 1 ? '-20px' : '110px'}), color-mix(in oklab, ${color} ${strength}%, var(--card)), var(--card))` }} className="h-36 rounded-[calc(1rem-1px)] p-4"><Icon style={{ color }} className="size-6" /><p className="mt-14 font-medium">{label}</p></div>
        </li>
      ))}
    </ul>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Jari-jari', min: 60, max: 360, step: 10, default: 170, unit: ' px' },
  strength: { type: 'range', label: 'Kekuatan', min: 5, max: 80, step: 1, default: 28, unit: ' %' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { Bell, Camera, Coffee, Leaf, Music, Star, Sun } from 'lucide-react'

const rings = [{ icons: [Music, Camera, Coffee], colors: ['bg-chart-4', 'bg-chart-3', 'bg-chart-6'], r: 62 }, { icons: [Leaf, Bell, Star, Sun], colors: ['bg-chart-2', 'bg-chart-5', 'bg-chart-3', 'bg-chart-1'], r: 122 }]

export default function Orbit({ duration = 16, scale = 1 }) {
  return (
    <div role="img" aria-label="Tujuh layanan mengelilingi satu pusat" className="group relative grid size-80 place-items-center">
      <style>{'@keyframes edar { to { rotate: 360deg } } @keyframes balik { to { rotate: -360deg } }'}</style>
      <span className="grid size-16 place-items-center rounded-2xl bg-foreground text-2xl font-bold text-background">K</span>
      {rings.map(({ icons, colors, r }, n) => {
        const spin = (name: string) => ({ animation: `${name} ${duration * (n + 1)}s linear infinite`, animationDirection: n ? 'reverse' : 'normal' }) as const
        const pause = 'group-hover:[animation-play-state:paused]! motion-reduce:[animation:none]!'
        return (
          <div key={r} style={{ width: r * 2 * scale, height: r * 2 * scale, ...spin('edar') }} className={`absolute rounded-full border border-input ${pause}`}>
            {icons.map((Icon, i) => { const a = (i / icons.length) * Math.PI * 2; return <span key={i} style={{ left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%` }} className="absolute -translate-1/2"><span style={spin('balik')} className={`grid size-11 place-items-center rounded-full text-black ${colors[i]} ${pause}`}><Icon className="size-5" /></span></span> })}
          </div>
        )
      })}
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Satu putaran', min: 3, max: 60, step: 1, default: 16, unit: ' detik' },
  scale: { type: 'range', label: 'Skala', min: 0.6, max: 1.1, step: 0.05, default: 1, unit: ' x' },
} satisfies Controls

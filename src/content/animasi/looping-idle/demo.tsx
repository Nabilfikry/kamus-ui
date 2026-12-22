import type { Controls } from '@/lib/controls'
import { Cloud, Moon, Sprout } from 'lucide-react'

export default function IdleAnimation({ distance = 12, duration = 4 }) {
  return (
    <div className="flex gap-5" style={{ '--d': `${-distance}px` } as React.CSSProperties}>
      <style>{'@keyframes apung { 50% { translate: 0 var(--d) } } @keyframes napas { 50% { scale: 1.08 } } @keyframes ayun { 0%, 100% { rotate: -5deg } 50% { rotate: 5deg } }'}</style>
      {([['Apung', Cloud, 'bg-chart-1', 'apung'], ['Napas', Moon, 'bg-chart-5', 'napas'], ['Ayun', Sprout, 'bg-chart-6', 'ayun']] as const).map(([name, Icon, color, animation]) => <figure key={name} className="text-center text-sm"><div style={{ animation: `${animation} ${duration}s ease-in-out infinite` }} className={`mb-6 grid size-24 origin-bottom place-items-center rounded-3xl text-black motion-reduce:[animation:none]! ${color}`}><Icon className="size-10" /></div><figcaption className="text-muted-foreground">{name}</figcaption></figure>)}
    </div>
  )
}

export const controls = {
  distance: { type: 'range', label: 'Jarak apung', min: 2, max: 40, step: 1, default: 12, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 1, max: 10, step: 0.5, default: 4, unit: ' detik' },
} satisfies Controls

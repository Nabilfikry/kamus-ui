import type { Controls } from '@/lib/controls'
const stamps = [['Komodo', '#c2410c'], ['Rinjani', '#0f766e'], ['Derawan', '#0369a1']]

export default function HoverLift({ lift = 8, rotate = 2, duration = 0.25 }) {
  return (
    <div style={{ '--l': `${-lift}px`, '--r': `${rotate}deg`, '--b': `0 ${lift * 2.5}px ${lift * 4}px -${lift}px rgb(0 0 0 / 0.55)` } as React.CSSProperties} className="flex gap-4">
      {stamps.map(([name, color]) => <a key={name} href="#kartu" onClick={(e) => e.preventDefault()} style={{ transitionDuration: `${duration}s` }} className="grid w-28 gap-3 rounded-2xl border bg-card p-3 text-center text-sm font-medium transition-[translate,rotate,box-shadow] ease-out first:[translate:0_var(--l)] first:[rotate:var(--r)] first:[box-shadow:var(--b)] hover:[translate:0_var(--l)] hover:[rotate:var(--r)] hover:[box-shadow:var(--b)] focus-visible:[translate:0_var(--l)]"><span style={{ background: color }} className="h-28 rounded-lg" />{name}</a>)}
    </div>
  )
}

export const controls = {
  lift: { type: 'range', label: 'Tinggi angkat', min: 0, max: 24, step: 1, default: 8, unit: ' px' },
  rotate: { type: 'range', label: 'Kemiringan', min: 0, max: 8, step: 0.5, default: 2, unit: ' derajat' },
  duration: { type: 'range', label: 'Durasi', min: 0.05, max: 1, step: 0.05, default: 0.25, unit: ' detik' },
} satisfies Controls

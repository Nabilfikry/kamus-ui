import type { Controls } from '@/lib/controls'
const sets: Record<string, number[]> = { komplementer: [0, 180], analogus: [-30, 0, 30], triadik: [0, 120, 240], 'split komplementer': [0, 150, 210], tetradik: [0, 90, 180, 270] }

export default function ColorHarmony({ scheme = 'triadik', hue = 30, chroma = 0.16 }) {
  const color = (h: number) => `oklch(0.7 ${chroma} ${h})`, picks = sets[scheme].map((d) => (hue + d + 360) % 360)
  const at = (h: number, r: number) => `${Math.cos((h * Math.PI) / 180) * r},${Math.sin((h * Math.PI) / 180) * r}`
  return (
    <div className="grid w-full max-w-xs gap-4">
      <svg role="img" aria-label={`Roda warna, skema ${scheme}`} viewBox="-110 -110 220 220" className="mx-auto h-60">{Array.from({ length: 36 }, (_, i) => <path key={i} d={`M${at(i * 10 - 5, 62)}L${at(i * 10 - 5, 100)}A100 100 0 0 1 ${at(i * 10 + 5.4, 100)}L${at(i * 10 + 5.4, 62)}Z`} fill={color(i * 10)} />)}<polygon points={picks.map((h) => at(h, 81)).join(' ')} fill="none" stroke="currentColor" strokeWidth="2" />{picks.map((h) => <circle key={h} r="12" cx={+at(h, 81).split(',')[0]} cy={+at(h, 81).split(',')[1]} fill={color(h)} stroke="currentColor" strokeWidth="4" />)}</svg>
      <div className="flex h-12 overflow-hidden rounded-xl">{picks.map((h) => <span key={h} style={{ background: color(h) }} className="grow" />)}</div>
    </div>
  )
}

export const controls = {
  scheme: { type: 'select', label: 'Skema', options: ['komplementer', 'analogus', 'triadik', 'split komplementer', 'tetradik'], default: 'triadik' },
  hue: { type: 'range', label: 'Rona', min: 0, max: 355, step: 5, default: 30, unit: ' derajat' },
  chroma: { type: 'range', label: 'Kepekatan', min: 0, max: 0.25, step: 0.01, default: 0.16 },
} satisfies Controls

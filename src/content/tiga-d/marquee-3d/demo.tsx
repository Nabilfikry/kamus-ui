import type { Controls } from '@/lib/controls'
const colors = ['#f59e0b,#b91c1c', '#38bdf8,#1e3a8a', '#a3e635,#14532d', '#f9a8d4,#6d28d9', '#5eead4,#134e4a', '#fde68a,#b45309']

export default function Marquee3D({ duration = 18, angle = 50, turn = -40 }) {
  return (
    <div aria-hidden className="relative grid place-items-center overflow-hidden perspective-distant">
      <style>{'@keyframes naik { to { translate: 0 -50% } }'}</style>
      <div style={{ transform: `rotateX(${angle}deg) rotateZ(${turn}deg)` }} className="grid h-[620px] w-[680px] shrink-0 grid-cols-4 gap-4 transform-3d">
        {[0, 1, 2, 3].map((c) => <div key={c} className="h-[1240px]"><div style={{ animation: `naik ${duration + c * 3}s linear infinite`, animationDirection: c % 2 ? 'reverse' : 'normal' }} className="motion-reduce:[animation:none]!">{Array.from({ length: 12 }, (_, i) => <div key={i} style={{ background: `linear-gradient(145deg, ${colors[(i + c * 2) % 6]})` }} className="mb-4 h-32 rounded-xl" />)}</div></div>)}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(transparent_40%,var(--background))]" />
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 4, max: 60, step: 1, default: 18, unit: ' detik' },
  angle: { type: 'range', label: 'Rebah', min: 0, max: 75, step: 5, default: 50, unit: ' derajat' },
  turn: { type: 'range', label: 'Putaran', min: -90, max: 90, step: 5, default: -40, unit: ' derajat' },
} satisfies Controls

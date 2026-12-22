import type { Controls } from '@/lib/controls'
const pose = [0, 25, 50, 75, 100]

export default function Keyframes({ duration = 3.2, rotate = 180, play = true }) {
  const animation = (name: string) => ({ animation: `${name} ${duration}s ease-in-out infinite`, animationPlayState: play ? 'running' : 'paused' })
  return (
    <div className="w-full max-w-sm">
      <style>{`@keyframes jalur { 0%, 100% { translate: -120px 40px; rotate: 0deg; border-radius: 14px; background: var(--chart-3) } 25% { translate: -60px -50px; rotate: ${rotate / 2}deg; border-radius: 50%; background: var(--chart-4) }
        50% { translate: 0 40px; rotate: ${rotate}deg; border-radius: 14px; background: var(--chart-5) } 75% { translate: 110px -40px; rotate: ${rotate * 1.5}deg; border-radius: 50% 0; background: var(--chart-2) } }
        @keyframes jarum { from { left: 0 } to { left: 100% } }`}</style>
      <div className="grid h-52 place-items-center"><div style={animation('jalur')} className="size-16" /></div>
      <div className="relative mx-2 h-px bg-input">
        {pose.map((p) => <span key={p} style={{ left: `${p}%` }} className="absolute -translate-x-1/2 -translate-y-1/2"><span className="mx-auto block size-3 rounded-full bg-muted-foreground" /><span className="absolute top-4 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">{p}%</span></span>)}
        <span style={{ ...animation('jarum'), animationTimingFunction: 'linear' }} className="absolute -mt-2.5 h-5 w-0.5 bg-foreground" />
      </div>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.8, max: 8, step: 0.2, default: 3.2, unit: ' detik' },
  rotate: { type: 'range', label: 'Putaran', min: 0, max: 360, step: 15, default: 180, unit: ' derajat' },
  play: { type: 'toggle', label: 'Berjalan', default: true },
} satisfies Controls

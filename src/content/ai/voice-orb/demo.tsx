import type { Controls } from '@/lib/controls'
import { useEffect, useRef, useState } from 'react'

const states = { Diam: 0.12, Mendengarkan: 0.5, Berbicara: 1 }

export default function VoiceOrb({ size = 170, speed = 1, blur = 14 }) {
  const orb = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<keyof typeof states>('Berbicara')
  useEffect(() => {
    let frame = 0
    const draw = (now: number) => {
      const t = (now / 1000) * speed
      const volume = states[state] * (0.5 + 0.3 * Math.sin(t * 7) + 0.2 * Math.sin(t * 13.7))
      orb.current?.style.setProperty('--v', String(1 + volume * 0.16))
      orb.current?.style.setProperty('--r', `${t * 40}deg`)
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [state, speed])
  const layer = 'absolute inset-[8%] rounded-[45%_55%_60%_40%]'
  return (
    <div className="flex flex-col items-center gap-8 text-sm">
      <div ref={orb} aria-hidden style={{ width: size, height: size, scale: 'var(--v)' }} className="relative overflow-hidden rounded-full bg-[#2e1065] shadow-[0_0_60px_-10px_#db2777]">
        <div style={{ filter: `blur(${blur}px)` }} className="absolute inset-0">
          <span style={{ rotate: 'var(--r)', transformOrigin: '40% 60%' }} className={`${layer} bg-[#db2777]`} />
          <span style={{ rotate: 'calc(var(--r) * -1.4)', transformOrigin: '65% 40%' }} className={`${layer} bg-[#f59e0b] mix-blend-screen`} />
          <span style={{ rotate: 'calc(var(--r) * .7)', transformOrigin: '30% 30%' }} className={`${layer} scale-75 bg-[#2dd4bf] mix-blend-screen`} />
        </div>
      </div>
      <div role="group" aria-label="Status" className="flex gap-1.5">{(Object.keys(states) as (keyof typeof states)[]).map((name) => <button key={name} aria-pressed={state === name} onClick={() => setState(name)} className={`h-9 rounded-full px-3.5 ${state === name ? 'bg-accent' : 'bg-muted'}`}>{name}</button>)}</div>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran', min: 90, max: 210, step: 10, default: 170, unit: ' px' },
  speed: { type: 'range', label: 'Kecepatan', min: 0.2, max: 3, step: 0.1, default: 1, unit: ' x' },
  blur: { type: 'range', label: 'Kabur', min: 0, max: 30, step: 1, default: 14, unit: ' px' },
} satisfies Controls

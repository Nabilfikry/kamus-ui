import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

const scene = 'radial-gradient(circle at 72% 26%, #fef08a 0 7%, transparent 7.5%), radial-gradient(ellipse 70% 40% at 20% 100%, #134e4a 70%, transparent 71%), radial-gradient(ellipse 80% 50% at 80% 105%, #0f766e 70%, transparent 71%), linear-gradient(#0369a1, #fb923c 75%)'

export default function BlurUpImage({ blur = 24, wait = 900, duration = 0.6 }) {
  const [ready, setReady] = useState(false)
  useEffect(() => { if (ready) return; const id = setTimeout(() => setReady(true), wait); return () => clearTimeout(id) }, [ready, wait])
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-4">
      <div role="img" aria-label="Danau saat matahari terbenam" className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
        <span style={{ background: scene, filter: `blur(${blur}px)` }} className="absolute -inset-8" />
        <span style={{ background: scene, opacity: ready ? 1 : 0, transition: ready ? `opacity ${duration}s` : 'none' }} className="absolute inset-0" />
      </div>
      <button onClick={() => setReady(false)} className="rounded-full border px-4 py-1.5 text-sm font-medium">Muat ulang</button>
    </div>
  )
}

export const controls = {
  blur: { type: 'range', label: 'Kabur', min: 4, max: 60, step: 2, default: 24, unit: ' px' },
  wait: { type: 'range', label: 'Waktu unduh', min: 200, max: 4000, step: 100, default: 900, unit: ' ms' },
  duration: { type: 'range', label: 'Durasi peralihan', min: 0, max: 2, step: 0.1, default: 0.6, unit: ' detik' },
} satisfies Controls

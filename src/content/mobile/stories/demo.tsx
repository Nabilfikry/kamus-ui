import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const stories = [
  { text: 'Pagi di pasar', color: 'linear-gradient(160deg,#f59e0b,#be185d)' },
  { text: 'Siang di kebun', color: 'linear-gradient(160deg,#84cc16,#0f766e)' },
  { text: 'Malam di atap', color: 'linear-gradient(160deg,#6366f1,#1e1b4b)' },
]

export default function Stories({ seconds = 4 }) {
  const [at, setAt] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (by: number) => setAt((i) => (i + by + stories.length) % stories.length)
  return (
    <section aria-roledescription="cerita" aria-label={stories[at].text} style={{ background: stories[at].color }} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} onPointerLeave={() => setPaused(false)} className="relative size-full text-white select-none">
      <style>{'@keyframes isi{from{transform:scaleX(0)}}'}</style>
      <div className="absolute inset-x-3 top-3 flex gap-1.5">
        {stories.map((story, i) => (
          <span key={story.text} className="h-1 flex-1 overflow-hidden rounded-full bg-white/35">
            {i <= at && <span onAnimationEnd={() => go(1)} style={i === at ? { animation: `isi ${seconds}s linear`, animationPlayState: paused ? 'paused' : 'running' } : undefined} className="block h-full origin-left bg-white" />}
          </span>
        ))}
      </div>
      <button aria-label="Cerita sebelumnya" onClick={() => go(-1)} className="absolute inset-y-8 left-0 w-1/3" />
      <button aria-label="Cerita berikutnya" onClick={() => go(1)} className="absolute inset-y-8 right-0 w-2/3" />
      <p className="pointer-events-none absolute bottom-10 left-6 max-w-48 text-4xl leading-tight font-semibold tracking-tight">{stories[at].text}</p>
    </section>
  )
}

export const controls = {
  seconds: { type: 'range', label: 'Lama per cerita', min: 1, max: 12, step: 1, default: 4, unit: ' detik' },
} satisfies Controls

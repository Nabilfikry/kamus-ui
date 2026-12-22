import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

const words = ['Aceh', 'Toraja', 'Kintamani', 'Flores', 'Bajawa']

export default function Marquee({ seconds = 14, gap = 32, reverse = false }) {
  const [paused, setPaused] = useState(false)
  return (
    <div className="w-full">
      <style>{`@keyframes marquee { to { transform: translateX(-50%) } }`}</style>
      <div className="overflow-hidden mask-x-from-85%">
        <div
          className="flex w-max hover:[animation-play-state:paused]"
          style={{
            animation: `marquee ${seconds}s linear infinite ${reverse ? 'reverse' : 'normal'}`,
            animationPlayState: paused ? 'paused' : undefined,
          }}
        >
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex" style={{ gap, paddingRight: gap }}>
              {words.map((word) => (
                <li key={word} className="text-3xl font-semibold tracking-tight">
                  {word}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Jalankan' : 'Jeda'}
        className="mx-auto mt-6 grid size-9 place-items-center rounded-full bg-muted"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  )
}

export const controls = {
  seconds: { type: 'range', label: 'Lama satu putaran', min: 3, max: 40, step: 1, default: 14, unit: ' s' },
  gap: { type: 'range', label: 'Jarak antaritem', min: 8, max: 96, step: 4, default: 32, unit: ' px' },
  reverse: { type: 'toggle', label: 'Balik arah', default: false },
} satisfies Controls

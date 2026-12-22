import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'

export default function FittsLaw({ size = 56, distance = 180 }) {
  const [side, setSide] = useState(0)
  const [times, setTimes] = useState<number[]>([])
  const last = useRef(0)
  const average = times.length ? Math.round(times.reduce((a, b) => a + b) / times.length) : null

  const hit = (now: number) => {
    const elapsed = now - last.current
    if (last.current) setTimes((list) => [...list, elapsed].slice(-8))
    last.current = now
    setSide(1 - side)
  }
  return (
    <div className="w-full max-w-xs text-center">
      <p className="text-3xl font-semibold tracking-tight tabular-nums">{average ? `${average} ms` : 'Klik target'}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {average ? `Rata-rata ${times.length} klik terakhir` : 'Target berpindah setiap kali diklik'}
      </p>
      <div className="relative mt-6 h-28">
        <button
          aria-label="Target"
          onClick={(e) => hit(e.timeStamp)}
          className="absolute top-1/2 rounded-full bg-[#c2410c]"
          style={{
            width: size,
            height: size,
            marginTop: -size / 2,
            left: `calc(50% - ${size / 2}px + ${((side ? 1 : -1) * distance) / 2}px)`,
          }}
        />
      </div>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran target', min: 12, max: 100, step: 2, default: 56, unit: ' px' },
  distance: { type: 'range', label: 'Jarak', min: 60, max: 220, step: 10, default: 180, unit: ' px' },
} satisfies Controls

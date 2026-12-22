import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

export default function Neumorphism({ distance = 8, blur = 18, radius = 32 }) {
  const [on, setOn] = useState(false)
  const inset = on ? 'inset ' : ''
  return (
    <div className="grid h-60 w-full max-w-xs place-items-center rounded-3xl bg-[#dfe6f2]">
      <button
        aria-label={on ? 'Jeda' : 'Putar'}
        onClick={() => setOn(!on)}
        className="grid size-28 place-items-center bg-[#dfe6f2] text-blue-700 transition-shadow duration-200"
        style={{
          borderRadius: radius,
          boxShadow: `${inset}${distance}px ${distance}px ${blur}px #b5c0d3, ${inset}-${distance}px -${distance}px ${blur}px #ffffff`,
        }}
      >
        {on ? <Pause className="size-8" /> : <Play className="size-8" />}
      </button>
    </div>
  )
}

export const controls = {
  distance: { type: 'range', label: 'Jarak bayangan', min: 2, max: 20, step: 1, default: 8, unit: ' px' },
  blur: { type: 'range', label: 'Blur', min: 4, max: 48, step: 2, default: 18, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 56, step: 2, default: 32, unit: ' px' },
} satisfies Controls

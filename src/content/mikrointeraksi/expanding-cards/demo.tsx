import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const places = [['Kawah', 'linear-gradient(#fdba74,#9a3412)'], ['Laguna', 'linear-gradient(#67e8f9,#155e75)'], ['Hutan', 'linear-gradient(#bef264,#14532d)'], ['Senja', 'linear-gradient(#f9a8d4,#701a75)']]

export default function ExpandingCards({ grow = 5, duration = 0.5 }) {
  const [active, setActive] = useState(1)
  return (
    <div className="flex h-72 w-full max-w-md gap-2">
      {places.map(([name, background], i) => (
        <button key={name} aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)} style={{ background, flexGrow: i === active ? grow : 1, transitionDuration: `${duration}s` }} className="relative min-w-0 basis-0 overflow-hidden rounded-2xl transition-[flex-grow] ease-out">
          <span className={`absolute bottom-5 left-5 text-2xl font-semibold whitespace-nowrap text-white transition-opacity duration-300 ${i === active ? '' : 'opacity-0'}`}>{name}</span>
        </button>
      ))}
    </div>
  )
}

export const controls = {
  grow: { type: 'range', label: 'Lebar aktif', min: 1, max: 12, step: 1, default: 5, unit: ' x' },
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.5, step: 0.05, default: 0.5, unit: ' detik' },
} satisfies Controls

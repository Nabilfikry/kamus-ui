import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function Skeuomorphism({ depth = 1, lamp = '#22c55e' }) {
  const [on, setOn] = useState(true)
  return (
    <div className="grid w-64 justify-items-center gap-6 rounded-3xl bg-[linear-gradient(145deg,#d6d3d1,#a8a29e)] p-8 text-[#292524] [box-shadow:inset_0_2px_1px_#fff8,0_12px_24px_#0005]">
      <span aria-hidden style={{ background: on ? lamp : '#44403c', boxShadow: `inset 0 ${2 * depth}px ${3 * depth}px #0006, 0 1px 1px #fff8${on ? `, 0 0 ${18 * depth}px ${lamp}` : ''}` }} className="size-4 rounded-full" />
      <button role="switch" aria-checked={on} aria-label="Daya" onClick={() => setOn(!on)} style={{ boxShadow: `inset 0 ${4 * depth}px ${8 * depth}px #000a, 0 1px 1px #fff9` }} className="h-36 w-20 rounded-2xl bg-[#1c1917] p-2">
        <span style={{ background: on ? 'linear-gradient(#57534e 0 50%, #292524)' : 'linear-gradient(#1c1917, #44403c 50% 100%)', boxShadow: `${on ? '' : 'inset '}0 ${on ? -3 * depth : 6 * depth}px ${6 * depth}px #0008` }} className="grid size-full grid-rows-2 place-items-center rounded-lg text-white"><b>I</b><b>O</b></span>
      </button>
      <p className="font-semibold [text-shadow:0_1px_0_#fff9]">Pompa {on ? 'menyala' : 'mati'}</p>
    </div>
  )
}

export const controls = {
  depth: { type: 'range', label: 'Kedalaman', min: 0, max: 2.5, step: 0.1, default: 1, unit: ' x' },
  lamp: { type: 'color', label: 'Warna lampu', default: '#22c55e' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

const abc = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:'
const boards = [['BANDUNG', '07:40'], ['SOLO', '09:15'], ['MALANG', '11:05']]

function Flap({ target, speed }: { target: string; speed: number }) {
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (abc[at] === target) return
    const id = setTimeout(() => setAt((at + 1) % abc.length), speed)
    return () => clearTimeout(id)
  }, [at, target, speed])
  return (
    <span className="relative grid h-12 w-8 place-items-center overflow-hidden rounded-md bg-neutral-800 font-mono text-2xl font-semibold text-amber-300 perspective-midrange">
      <span key={at} className="[animation:flap_90ms_ease-out]">{abc[at]}</span>
      <span className="absolute inset-x-0 top-1/2 h-px bg-black" />
    </span>
  )
}

export default function SplitFlap({ speed = 45, pause = 5000 }) {
  const [index, setIndex] = useState(0)
  useEffect(() => { const id = setInterval(() => setIndex((i) => (i + 1) % boards.length), pause); return () => clearInterval(id) }, [pause])
  const [city, time] = boards[index]
  return (
    <button onClick={() => setIndex((index + 1) % boards.length)} aria-label={`${city} pukul ${time}. Tampilkan jadwal berikutnya`} className="grid gap-2 rounded-xl bg-neutral-950 p-4">
      <style>{'@keyframes flap { from { rotate: x -80deg } }'}</style>
      {[city, time].map((row, r) => <span key={r} aria-hidden className="flex gap-1">{[...row.padEnd(7)].map((char, i) => <Flap key={i} target={char} speed={speed} />)}</span>)}
    </button>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan balik', min: 15, max: 150, step: 5, default: 45, unit: ' ms' },
  pause: { type: 'range', label: 'Ganti jadwal', min: 2500, max: 10000, step: 500, default: 5000, unit: ' ms' },
} satisfies Controls

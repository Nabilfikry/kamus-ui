import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function GoalGradient({ gift = 2, need = 8, color = '#b45309' }) {
  const [more, setMore] = useState(3), total = gift + need, done = Math.min(total, gift + more)
  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#fef3c7] p-6 text-[#451a03]"><p className="text-xl font-semibold">{done === total ? 'Kopi berikutnya gratis' : `${total - done} lagi untuk kopi gratis`}</p>
      <div className="my-5 grid grid-cols-6 gap-2.5">{Array.from({ length: total }, (_, i) => <span key={i} style={i < done ? { background: color } : { boxShadow: `inset 0 0 0 2px ${color}` }} className="grid aspect-square place-items-center rounded-full text-white transition-colors">{i < done && '✓'}</span>)}</div>
      <button onClick={() => setMore(done === total ? 0 : more + 1)} style={{ background: color }} className="w-full rounded-lg py-2.5 font-semibold text-white">{done === total ? 'Mulai kartu baru' : 'Beli satu kopi'}</button></div>
  )
}

export const controls = {
  gift: { type: 'range', label: 'Stempel awal', min: 0, max: 4, step: 1, default: 2 },
  need: { type: 'range', label: 'Yang harus dibeli', min: 4, max: 12, step: 1, default: 8 },
  color: { type: 'color', label: 'Warna', default: '#b45309' },
} satisfies Controls

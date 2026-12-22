import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function Affordance({ cue = 3, color = '#a16207' }) {
  const [n, setN] = useState(0)
  return (
    <div className="grid justify-items-center gap-5">
      <button onClick={() => setN(n + 1)} style={{ color: cue >= 1 ? (cue >= 2 ? 'white' : color) : undefined, background: cue >= 2 ? color : undefined, textDecoration: cue === 1 ? 'underline' : undefined, boxShadow: cue >= 3 ? `0 5px 0 color-mix(in oklab, ${color} 60%, black)` : undefined }} className="rounded-xl px-7 py-3.5 text-lg font-semibold active:translate-y-1">Buka kotaknya{cue >= 4 && <span aria-hidden> →</span>}</button>
      <p role="status" className="text-muted-foreground">{['Tidak ada tanda', 'Garis bawah', 'Bidang warna', 'Tampak timbul', 'Timbul dan berpanah'][cue]}{n > 0 && `, ditekan ${n} kali`}</p>
    </div>
  )
}

export const controls = {
  cue: { type: 'range', label: 'Banyak tanda', min: 0, max: 4, step: 1, default: 3 },
  color: { type: 'color', label: 'Warna', default: '#a16207' },
} satisfies Controls

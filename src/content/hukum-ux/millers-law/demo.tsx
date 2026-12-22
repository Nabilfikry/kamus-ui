import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function MillersLaw({ digits = 12, chunk = 4 }) {
  const [hide, setHide] = useState(false)
  const text = '831509274618302957'.slice(0, digits), parts = chunk ? text.match(new RegExp(`.{1,${chunk}}`, 'g'))! : [text]
  return (
    <div className="grid justify-items-center gap-6"><p aria-label={text} className="flex flex-wrap justify-center gap-3 font-mono text-3xl font-semibold">{parts.map((p, i) => <span key={i} style={{ background: ['#fde68a', '#a7f3d0', '#fbcfe8', '#ddd6fe', '#fed7aa', '#a5f3fc'][i % 6] }} className="rounded-lg px-2.5 py-1 text-black">{hide ? '•'.repeat(p.length) : p}</span>)}</p><button onClick={() => setHide(!hide)} className="rounded-lg border px-4 py-2 font-medium">{hide ? 'Periksa ingatanmu' : 'Sembunyikan angkanya'}</button></div>
  )
}

export const controls = {
  digits: { type: 'range', label: 'Panjang angka', min: 4, max: 18, step: 1, default: 12 },
  chunk: { type: 'range', label: 'Isi kelompok', min: 0, max: 6, step: 1, default: 4 },
} satisfies Controls

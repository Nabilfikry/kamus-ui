import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function LiveRegion({ level = 'polite' }) {
  const [items, setItems] = useState(['Jeruk']), [said, setSaid] = useState('')
  const change = (next: string[], text: string) => { setItems(next); setSaid(level === 'off' ? '' : text) }
  return (
    <div className="grid w-full max-w-sm gap-4"><div className="flex gap-2">{['Apel', 'Mangga', 'Salak'].map((f) => <button key={f} onClick={() => change([...items, f], `${f} ditambahkan, ${items.length + 1} buah di keranjang`)} className="grow rounded-lg bg-[#4d7c0f] py-2.5 font-semibold text-white">{f}</button>)}</div>
      <p className="min-h-12 rounded-lg border p-3">{items.join(', ') || 'Kosong'} <button onClick={() => change([], 'Keranjang dikosongkan')} className="underline">Kosongkan</button></p>
      <p aria-live={level as 'polite'} className="min-h-14 rounded-xl bg-[#fde68a] p-4 text-black">{said || <span aria-hidden className="opacity-70">Pembaca layar diam</span>}</p></div>
  )
}

export const controls = {
  level: { type: 'select', label: 'Tingkat', options: ['polite', 'assertive', 'off'], default: 'polite' },
} satisfies Controls

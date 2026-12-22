import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const colors: [string, string][] = [['Bata', '#c2410c'], ['Lumut', '#4d7c0f'], ['Plum', '#86198f']]

export default function ProductPage({ ratio = 1, soldOut = true }) {
  const [color, setColor] = useState(0), [size, setSize] = useState('M'), [cart, setCart] = useState(0)
  return (
    <section className="grid auto-rows-max items-center content-center-safe gap-6 overflow-y-auto p-6 sm:grid-cols-2">
      <svg role="img" aria-label={`Kaus warna ${colors[color][0]}`} viewBox="0 0 200 200" style={{ aspectRatio: ratio }} className="w-full rounded-2xl bg-[#e7e5e4]"><path d="M70 40L38 58L24 94L48 104L54 90V168H146V90L152 104L176 94L162 58L130 40Q100 62 70 40Z" fill={colors[color][1]} className="transition-[fill] duration-300" /></svg>
      <div><h2 className="text-3xl font-semibold tracking-tight">Kaus Rami Tebal</h2><p className="mt-1 text-xl">Rp189.000</p>
        <fieldset className="mt-5"><legend className="mb-2 text-sm font-medium">Warna: {colors[color][0]}</legend><div className="flex gap-3">{colors.map(([n, c], i) => <label key={n} style={{ background: c }} className="size-10 cursor-pointer rounded-full ring-foreground ring-offset-3 ring-offset-background has-checked:ring-2 has-focus-visible:ring-3 has-focus-visible:ring-ring"><input type="radio" name="warna" checked={i === color} onChange={() => setColor(i)} className="sr-only" /><span className="sr-only">{n}</span></label>)}</div></fieldset>
        <fieldset className="mt-5"><legend className="mb-2 text-sm font-medium">Ukuran</legend><div className="flex gap-2">{['S', 'M', 'L', 'XL'].map((s) => { const out = soldOut && s === 'L'; return <label key={s} className="grid h-11 grow cursor-pointer place-items-center rounded-lg border font-medium has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-disabled:cursor-not-allowed has-disabled:text-muted-foreground has-disabled:line-through has-focus-visible:ring-2 has-focus-visible:ring-ring"><input type="radio" name="ukuran" checked={size === s} disabled={out} onChange={() => setSize(s)} className="sr-only" />{s}{out && <span className="sr-only">, habis</span>}</label> })}</div></fieldset>
        <button onClick={() => setCart(cart + 1)} className="mt-6 w-full rounded-xl bg-[#c2410c] py-3.5 font-semibold text-white">Masukkan keranjang</button><p role="status" className="mt-2 h-5 text-sm">{cart > 0 && `${cart} barang di keranjang`}</p>
      </div>
    </section>
  )
}

export const controls = {
  ratio: { type: 'range', label: 'Rasio foto', min: 0.8, max: 1.6, step: 0.1, default: 1 },
  soldOut: { type: 'toggle', label: 'Ukuran L habis', default: true },
} satisfies Controls

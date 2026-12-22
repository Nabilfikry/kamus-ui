import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function LoginPage({ side = 'kanan', social = true, color = '#6d28d9' }) {
  const [show, setShow] = useState(false)
  return (
    <section className="grid overflow-y-auto sm:grid-cols-2">
      <form onSubmit={(e) => e.preventDefault()} className="m-auto grid w-full max-w-xs gap-4 p-6"><h1 className="text-2xl font-semibold tracking-tight">Lanjutkan belajar</h1>
        {social && <button type="button" className="rounded-lg border py-2.5 font-medium">Masuk dengan akun sekolah</button>}
        <label className="grid gap-1.5 text-sm font-medium">Email<input type="email" autoComplete="username" className="rounded-lg border border-input bg-transparent px-3 py-2.5 text-base" /></label>
        <label className="grid gap-1.5 text-sm font-medium">Kata sandi<span className="flex rounded-lg border border-input"><input type={show ? 'text' : 'password'} autoComplete="current-password" className="min-w-0 grow rounded-lg bg-transparent px-3 py-2.5 text-base" /><button type="button" aria-pressed={show} onClick={() => setShow(!show)} className="px-3">{show ? 'Tutup' : 'Lihat'}</button></span></label>
        <button style={{ background: color }} className="rounded-lg py-2.5 font-semibold text-white">Masuk</button><a href="#lupa" className="text-sm underline">Lupa kata sandi</a>
      </form>
      <svg aria-hidden viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice" style={{ background: color }} className={`hidden size-full sm:block ${side === 'kiri' ? '-order-1' : ''}`}>{Array.from({ length: 24 }, (_, i) => { const x = (i % 4) * 50, y = Math.floor(i / 4) * 50 - 20; return <path key={i} d={['M0 0H50V50Z', 'M0 50A50 50 0 0 1 50 0V50Z', 'M25 5A20 20 0 1 0 25.1 5Z', 'M0 0H25V50H0Z'][(i * 7 + (i >> 2)) % 4]} transform={`translate(${x} ${y})`} fill={['#fbbf24', '#f9a8d4', '#fafaf9', '#fb923c'][(i * 5) % 4]} opacity="0.92" /> })}</svg>
    </section>
  )
}

export const controls = {
  side: { type: 'select', label: 'Letak gambar', options: ['kanan', 'kiri'], default: 'kanan' },
  social: { type: 'toggle', label: 'Masuk dengan akun lain', default: true },
  color: { type: 'color', label: 'Warna', default: '#6d28d9' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function NotFoundPage({ follow = true, color = '#fde047' }) {
  const [eye, setEye] = useState({ x: 0, y: 0 })
  return (
    <section style={{ background: color }} onPointerMove={(e) => { if (!follow) return; const b = e.currentTarget.getBoundingClientRect(); setEye({ x: ((e.clientX - b.left) / b.width - 0.5) * 22, y: ((e.clientY - b.top) / b.height - 0.5) * 22 }) }} className="grid place-items-center p-6 text-center text-black">
      <div><svg aria-hidden viewBox="0 0 320 130" className="mx-auto w-80 max-w-full"><text x="0" y="118" fontSize="150" fontWeight="800" fill="black">4</text><text x="228" y="118" fontSize="150" fontWeight="800" fill="black">4</text><circle cx="160" cy="65" r="56" fill="white" stroke="black" strokeWidth="9" /><circle cx={160 + eye.x} cy={65 + eye.y} r="22" fill="black" /></svg>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">Halaman ini sudah pindah atau tidak pernah ada</h1><div className="mt-6 flex flex-wrap justify-center gap-3"><a href="#beranda" className="rounded-lg bg-black px-5 py-3 font-semibold text-white">Ke halaman utama</a><a href="#cari" className="rounded-lg px-5 py-3 font-semibold ring-2 ring-black ring-inset">Cari sesuatu</a></div></div>
    </section>
  )
}

export const controls = {
  follow: { type: 'toggle', label: 'Mata mengikuti kursor', default: true },
  color: { type: 'color', label: 'Warna', default: '#fde047' },
} satisfies Controls

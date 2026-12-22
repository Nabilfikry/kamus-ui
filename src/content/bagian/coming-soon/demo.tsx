import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

export default function ComingSoon({ days = 12, color = '#be123c' }) {
  const [left, setLeft] = useState(days * 86400 - 1)
  useEffect(() => { const end = Date.now() + days * 86400e3, id = setInterval(() => setLeft(Math.max(0, Math.floor((end - Date.now()) / 1000))), 1000); return () => clearInterval(id) }, [days])
  const parts: [string, number][] = [['hari', Math.floor(left / 86400)], ['jam', Math.floor(left / 3600) % 24], ['menit', Math.floor(left / 60) % 60], ['detik', left % 60]]
  return (
    <section style={{ background: color }} className="relative flex flex-col justify-between overflow-hidden p-6 text-white sm:p-10">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute top-[22%] sm:-top-10 -right-16 w-72 sm:w-96 fill-[#fb923c]"><path d="M100 0L118 70L190 60L130 100L190 140L118 130L100 200L82 130L10 140L70 100L10 60L82 70Z" /></svg>
      <h1 className="relative max-w-lg text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Pasar malam kembali ke kota</h1>
      <div className="relative"><p className="sr-only">Dibuka dalam {parts[0][1]} hari</p><div aria-hidden className="flex gap-6">{parts.map(([l, v]) => <div key={l}><p className="text-4xl font-semibold tabular-nums sm:text-6xl">{String(v).padStart(2, '0')}</p><p>{l}</p></div>)}</div><button className="mt-6 rounded-full bg-white px-6 py-3 font-semibold text-black">Ingatkan saya</button></div>
    </section>
  )
}

export const controls = {
  days: { type: 'range', label: 'Hari tersisa', min: 1, max: 90, step: 1, default: 12 },
  color: { type: 'color', label: 'Warna', default: '#be123c' },
} satisfies Controls

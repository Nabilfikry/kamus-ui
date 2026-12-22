import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function NewsletterSignup({ layout = 'terbelah', color = '#fbbf24' }) {
  const [sent, setSent] = useState(false)
  return (
    <section style={{ background: color }} className="grid content-center p-6 text-black sm:p-12">
      <div className={layout === 'terbelah' ? 'grid items-end gap-6 sm:grid-cols-2' : 'mx-auto max-w-md text-center'}>
        <div><h2 className="text-3xl font-semibold tracking-tight text-balance">Satu resep pasar, setiap Jumat pagi</h2><p className="mt-2">Bahannya murah, masaknya di bawah 30 menit.</p></div>
        <div className={layout === 'terbelah' ? '' : 'mt-6'}>
          {sent ? <p role="status" className="py-3 text-lg font-semibold">Terima kasih. Resep pertama tiba hari Jumat.</p> : <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="flex rounded-xl border-2 border-black bg-white p-1"><label className="min-w-0 grow"><span className="sr-only">Alamat email</span><input type="email" required placeholder="nama@contoh.id" className="w-full px-3 py-2.5 outline-none placeholder:text-neutral-600" /></label><button className="shrink-0 rounded-lg bg-black px-4 font-semibold text-white">Kirimi saya</button></form>}
          <p className="mt-2 text-sm">Bisa berhenti dengan satu klik.</p>
        </div>
      </div>
    </section>
  )
}

export const controls = {
  layout: { type: 'select', label: 'Susunan', options: ['terbelah', 'tengah'], default: 'terbelah' },
  color: { type: 'color', label: 'Warna', default: '#fbbf24' },
} satisfies Controls

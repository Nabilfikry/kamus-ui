import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function ContactSection({ side = true, color = '#0f766e' }) {
  const [sent, setSent] = useState(false)
  return (
    <section className="overflow-y-auto p-6">
      <div className={`mx-auto grid max-w-4xl overflow-hidden rounded-3xl border ${side ? 'sm:grid-cols-[1fr_1.4fr]' : ''}`}>
        {side && <div style={{ background: color }} className="flex flex-col justify-between gap-8 p-7 text-white"><h2 className="text-3xl font-semibold tracking-tight">Cerita soal rumahmu</h2><dl className="space-y-3"><div><dt className="text-sm opacity-80">Telepon</dt><dd>021 000 000</dd></div><div><dt className="text-sm opacity-80">Bengkel</dt><dd>Jalan Melati 8, Depok</dd></div><div><dt className="text-sm opacity-80">Balasan</dt><dd>Paling lama satu hari kerja</dd></div></dl></div>}
        {sent ? <p role="status" className="grid min-h-72 place-items-center p-7 text-lg font-semibold">Pesan terkirim. Sampai besok.</p> : <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="grid gap-4 p-7">{[['Nama', 'text', 'name'], ['Email', 'email', 'email']].map(([l, t, a]) => <label key={l} className="grid gap-1.5 text-sm font-medium">{l}<input required type={t} autoComplete={a} className="rounded-lg border border-input bg-transparent px-3 py-2.5 text-base" /></label>)}<label className="grid gap-1.5 text-sm font-medium">Apa yang rusak?<textarea required rows={3} className="rounded-lg border border-input bg-transparent px-3 py-2.5 text-base" /></label><button style={{ background: color }} className="justify-self-start rounded-lg px-5 py-2.5 font-semibold text-white">Kirim pesan</button></form>}
      </div>
    </section>
  )
}

export const controls = {
  side: { type: 'toggle', label: 'Panel samping', default: true },
  color: { type: 'color', label: 'Warna', default: '#0f766e' },
} satisfies Controls

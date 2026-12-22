import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const plans = [['Sendiri', 'Untuk proyek pribadi', 49, ['3 proyek', 'Riwayat 7 hari', 'Bantuan email']], ['Tim', 'Untuk 2 sampai 15 orang', 129, ['Proyek tanpa batas', 'Riwayat 1 tahun', 'Izin per anggota', 'Bantuan 4 jam']], ['Perusahaan', 'Untuk aturan khusus', 390, ['Semua isi paket Tim', 'Masuk dengan SSO', 'Catatan audit', 'Bantuan langsung']]] as const

export default function PricingTable({ discount = 20, highlight = true, color = '#6d28d9' }) {
  const [yearly, setYearly] = useState(true)
  return (
    <section className="overflow-y-auto p-6">
      <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="text-3xl font-semibold tracking-tight">Bayar sesuai ukuran tim</h2>
        <div role="group" aria-label="Periode bayar" className="flex rounded-full bg-muted p-1 text-sm">{[false, true].map((y) => <button key={String(y)} aria-pressed={yearly === y} onClick={() => setYearly(y)} className="rounded-full px-4 py-2 aria-pressed:bg-background aria-pressed:shadow-sm">{y ? `Tahunan, hemat ${discount}%` : 'Bulanan'}</button>)}</div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {plans.map(([name, who, price, items], i) => { const main = highlight && i === 1, cost = Math.round(price * (yearly ? 1 - discount / 100 : 1)); return (
          <article key={name} style={main ? { background: color, color: 'white' } : undefined} className={`flex flex-col rounded-2xl p-6 ${main ? '' : 'border'}`}>
            <h3 className="text-lg font-semibold">{name}</h3><p className="text-sm opacity-80">{who}</p>
            <p className="mt-5 text-4xl font-semibold tracking-tight tabular-nums">Rp{cost}rb<span className="text-base font-normal"> / bulan</span></p>
            <p className="mt-1 text-sm opacity-80">{yearly ? `Rp${(cost * 12).toLocaleString('id-ID')}rb ditagih setahun` : 'Bisa berhenti kapan saja'}</p>
            <ul className="mt-5 mb-6 space-y-2 text-sm">{items.map((t) => <li key={t} className="flex gap-2"><span aria-hidden>✓</span>{t}</li>)}</ul>
            <button className={`mt-auto rounded-lg py-2.5 font-semibold ${main ? 'bg-white text-black' : 'border'}`}>{i === 2 ? 'Bicara dengan kami' : `Pilih ${name}`}</button>
          </article>) })}
      </div>
    </section>
  )
}

export const controls = {
  discount: { type: 'range', label: 'Potongan tahunan', min: 0, max: 50, step: 5, default: 20, unit: '%' },
  highlight: { type: 'toggle', label: 'Tonjolkan paket tengah', default: true },
  color: { type: 'color', label: 'Warna', default: '#6d28d9' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function DarkSaas({ glow = 55, color = '#f97316' }) {
  return (
    <section className="relative overflow-hidden bg-[#0b0a09] p-6 text-[#fafaf9] sm:p-10">
      <span aria-hidden style={{ background: `radial-gradient(closest-side, ${color}, transparent)`, opacity: glow / 100 }} className="absolute top-1/3 left-1/2 h-72 w-[130%] -translate-x-1/2 blur-2xl" />
      <h1 className="relative max-w-xl text-4xl font-medium tracking-tight text-balance sm:text-5xl">Lihat galat sebelum pengguna mengeluh</h1>
      <p className="relative mt-3 text-[#a8a29e]">Satu baris perintah. Data tetap di server Anda.</p>
      <div className="relative mt-8 overflow-hidden rounded-xl border border-white/15 bg-[#141210] font-mono text-sm">
        {[['12:04:11', 'pembayaran', 'waktu habis setelah 8 dtk', true], ['12:04:09', 'masuk', '200 dalam 41 md', false], ['12:04:02', 'keranjang', '200 dalam 63 md', false], ['12:03:58', 'pencarian', '200 dalam 112 md', false]].map(([t, s, m, bad]) => <p key={String(t)} className="grid grid-cols-[5rem_7rem_1fr] gap-3 border-b border-white/10 px-4 py-3 last:border-0 hover:bg-white/5"><span className="text-[#a8a29e]">{t}</span><span>{s}</span><span style={bad ? { color } : undefined} className="truncate text-[#a8a29e]">{m}</span></p>)}
      </div>
    </section>
  )
}

export const controls = {
  glow: { type: 'range', label: 'Cahaya', min: 0, max: 100, step: 5, default: 55, unit: '%' },
  color: { type: 'color', label: 'Warna', default: '#f97316' },
} satisfies Controls

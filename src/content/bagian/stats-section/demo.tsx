import type { Controls } from '@/lib/controls'
const stats = [['1.240 ton', 'sampah plastik diangkut sepanjang 2026', '#0e7490'], ['86', 'desa pesisir ikut memilah', '#c2410c'], ['3 dari 4', 'relawan kembali di bulan berikutnya', '#6d28d9'], ['Rp12', 'biaya mengangkut satu botol', '#4d7c0f']]

export default function StatsSection({ count = 4, size = 60, filled = false }) {
  return (
    <section className="grid content-center-safe overflow-y-auto p-6">
      <h2 className="mb-7 max-w-md text-xl font-semibold text-balance">Yang berubah di pesisir utara dalam satu tahun</h2>
      <dl className={`grid sm:grid-cols-2 ${filled ? 'gap-3' : 'gap-x-8 gap-y-7'}`}>{stats.slice(0, count).map(([n, t, c]) => <div key={n} style={filled ? { background: c, color: 'white' } : undefined} className={`flex flex-col-reverse ${filled ? 'rounded-2xl p-5' : 'border-t pt-4'}`}><dt className="mt-1">{t}</dt><dd style={{ fontSize: `min(${size}px, 13cqw)`, color: filled ? undefined : `color-mix(in oklab, ${c} 75%, var(--foreground))` }} className="leading-none font-semibold tracking-tighter">{n}</dd></div>)}</dl>
    </section>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah angka', min: 1, max: 4, step: 1, default: 4 },
  size: { type: 'range', label: 'Ukuran angka', min: 28, max: 96, step: 2, default: 60, unit: ' px' },
  filled: { type: 'toggle', label: 'Kotak berwarna', default: false },
} satisfies Controls

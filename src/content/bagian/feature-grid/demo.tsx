import type { Controls } from '@/lib/controls'
const items = [['Tulis bersama', 'Beberapa orang mengedit tanpa saling menimpa.', '#be185d', 'M4 20l4-1L20 7l-3-3L5 16z'], ['Cari isi foto', 'Teks di dalam gambar ikut ditemukan.', '#0f766e', 'M10 4a6 6 0 104 10.5L19 20l1-1-5-5A6 6 0 0010 4z'], ['Bekerja luring', 'Perubahan dikirim saat jaringan kembali.', '#b45309', 'M4 14a8 8 0 0116 0zM11 17h2v3h-2z'], ['Kunci halaman', 'Sandi hanya diketahui pemiliknya.', '#6d28d9', 'M6 11V8a6 6 0 0112 0v3h1v9H5v-9zm3 0h6V8a3 3 0 00-6 0z'], ['Pulihkan versi', 'Kembali ke isi 90 hari terakhir.', '#4d7c0f', 'M12 4a8 8 0 108 8h-3a5 5 0 11-5-5v3l5-4-5-4z'], ['Ekspor bebas', 'PDF, Markdown, atau salinan penuh.', '#0369a1', 'M11 4h2v8l3-3 1 1-5 5-5-5 1-1 3 3zM5 18h14v2H5z']]

export default function FeatureGrid({ count = 6, icons = true, style = 'polos' }) {
  return (
    <section className="overflow-y-auto p-6">
      <h2 className="max-w-lg text-3xl font-semibold tracking-tight text-balance">Catatan yang ikut ke mana pun Anda bekerja</h2>
      <div className={`mt-7 grid sm:grid-cols-2 lg:grid-cols-3 ${style === 'polos' ? 'gap-x-8 gap-y-7' : 'gap-3'}`}>
        {items.slice(0, count).map(([t, d, c, path]) => <div key={t} style={style === 'berwarna' ? { background: c, color: 'white' } : undefined} className={style === 'berwarna' ? 'rounded-2xl p-5' : style === 'bergaris' ? 'rounded-2xl border p-5' : ''}>{icons && <svg aria-hidden viewBox="0 0 24 24" fill={style === 'berwarna' ? 'white' : c} className="mb-3 size-7"><path d={path} /></svg>}<h3 className="font-semibold">{t}</h3><p className={`mt-1 text-sm ${style === 'berwarna' ? '' : 'text-muted-foreground'}`}>{d}</p></div>)}
      </div>
    </section>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah fitur', min: 1, max: 6, step: 1, default: 6 },
  icons: { type: 'toggle', label: 'Ikon', default: true },
  style: { type: 'select', label: 'Gaya', options: ['polos', 'bergaris', 'berwarna'], default: 'polos' },
} satisfies Controls

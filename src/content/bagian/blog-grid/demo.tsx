import type { Controls } from '@/lib/controls'
const posts = [['Mengapa jembatan bernapas', 'Beton memuai setiap siang. Celah kecil di ujung jembatan membuatnya tetap utuh.', '12 Okt', '#fdba74', 'M0 70Q50 20 100 70V80H0ZM20 58V80M50 45V80M80 58V80', '#7c2d12'], ['Kota tanpa klakson', '', '4 Okt', '#a7f3d0', 'M10 80V40H30V80M36 80V20H58V80M64 80V50H88V80', '#065f46'], ['Peta di kepala sopir', '', '28 Sep', '#f9a8d4', 'M10 80L35 30L60 65L90 20', '#831843'], ['Aspal yang meminum hujan', '', '15 Sep', '#c4b5fd', 'M50 15Q75 50 75 62A25 22 0 0 1 25 62Q25 50 50 15Z', '#4c1d95']]

export default function BlogGrid({ featured = true, ratio = 1.6 }) {
  return (
    <section className="overflow-y-auto p-6">
      <h2 className="mb-5 text-3xl font-semibold tracking-tight">Catatan kota</h2>
      <div className={`grid gap-6 ${featured ? 'sm:grid-cols-3' : 'grid-cols-2'}`}>{posts.map(([t, d, date, back, path, ink], i) => { const big = featured && i === 0; return <article key={t} className={`group relative ${big ? 'sm:col-span-3 sm:grid sm:grid-cols-2 sm:items-center sm:gap-6' : ''}`}><svg aria-hidden viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice" style={{ background: back, aspectRatio: ratio }} className="w-full rounded-xl"><path d={path} fill="none" stroke={ink} strokeWidth="4" strokeLinejoin="round" /></svg><div className="pt-3"><time className="text-sm text-muted-foreground">{date}</time><h3 className={`mt-1 font-semibold ${big ? 'text-3xl tracking-tight' : 'text-lg leading-snug'}`}><a href={`#${i}`} className="group-hover:underline after:absolute after:inset-0">{t}</a></h3>{big && <p className="mt-2 text-muted-foreground">{d}</p>}</div></article> })}</div>
    </section>
  )
}

export const controls = {
  featured: { type: 'toggle', label: 'Artikel utama', default: true },
  ratio: { type: 'range', label: 'Rasio gambar', min: 1, max: 2.4, step: 0.1, default: 1.6 },
} satisfies Controls

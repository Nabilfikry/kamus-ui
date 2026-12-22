import type { Controls } from '@/lib/controls'
export default function CtaSection({ align = 'tengah', color = '#c2410c', note = true }) {
  const mid = align === 'tengah'
  return (
    <section className="grid place-items-center p-6">
      <div style={{ background: color }} className={`relative w-full max-w-4xl overflow-hidden rounded-3xl p-8 text-white sm:p-14 ${mid ? 'text-center' : ''}`}>
        <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-16 -bottom-24 w-80 fill-none stroke-white/25 stroke-6">{[30, 50, 70, 90].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}</svg>
        <h2 className={`relative max-w-xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl ${mid ? 'mx-auto' : ''}`}>Mulai kelas gitar pertamamu malam ini</h2>
        <a href="#kelas" className="relative mt-7 inline-block rounded-full bg-white px-7 py-3.5 font-semibold text-black">Pilih jadwal</a>
        {note && <p className="relative mt-4 text-sm">Kelas pertama gratis. Gitar kami pinjamkan.</p>}
      </div>
    </section>
  )
}

export const controls = {
  align: { type: 'select', label: 'Rata', options: ['tengah', 'kiri'], default: 'tengah' },
  color: { type: 'color', label: 'Warna', default: '#c2410c' },
  note: { type: 'toggle', label: 'Catatan kecil', default: true },
} satisfies Controls

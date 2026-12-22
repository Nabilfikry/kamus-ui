import type { Controls } from '@/lib/controls'
export default function HeroSection({ layout = 'terbelah', color = '#0f766e', photo = true }) {
  const text = (
    <div className={layout === 'terbelah' ? '' : 'mx-auto max-w-2xl text-center'}>
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Kopi segar dari kebun, sampai di meja dalam tiga hari.</h1>
      <p className="mt-4 text-lg opacity-80">Dipanggang setelah Anda memesan. Tanpa gudang, tanpa perantara.</p>
      <div className={`mt-7 flex flex-wrap gap-3 ${layout === 'terbelah' ? '' : 'justify-center'}`}><a href="#pesan" className="rounded-lg bg-white px-5 py-3 font-semibold text-black">Pilih kopi</a><a href="#kebun" className="rounded-lg px-5 py-3 font-semibold ring-1 ring-current ring-inset">Lihat kebunnya</a></div>
    </div>
  )
  const art = (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kebun kopi di lereng gunung" className="size-full"><path fill="#fdba74" d="M0 0h400v300H0z" /><circle cx="290" cy="90" r="38" fill="#fef3c7" /><path fill="#c2410c" d="M0 190L90 90l70 80 60-50 180 120v60H0z" /><path fill="#166534" d="M0 230q100-60 200-15t200-20v105H0z" />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={(i % 8) * 54 + (i % 3) * 14} cy={240 + Math.floor(i / 8) * 24} r="13" fill={i % 4 ? '#14532d' : '#dc2626'} />)}</svg>
  )
  return (
    <section style={{ background: color }} className="relative overflow-y-auto text-white">
      {layout === 'terbelah' && <div className="grid min-h-full items-center gap-8 p-6 sm:grid-cols-2 sm:p-10">{text}{photo && <div className="aspect-4/3 overflow-hidden rounded-2xl">{art}</div>}</div>}
      {layout === 'tengah' && <div className="flex min-h-full flex-col justify-center gap-8 p-6 sm:p-10">{text}{photo && <div className="mx-auto h-52 w-full max-w-3xl overflow-hidden rounded-2xl">{art}</div>}</div>}
      {layout === 'gambar penuh' && <div className="relative grid min-h-full place-items-center p-6">{photo && <div className="absolute inset-0">{art}<div className="absolute inset-0 bg-black/65" /></div>}<div className="relative">{text}</div></div>}
    </section>
  )
}

export const controls = {
  layout: { type: 'select', label: 'Susunan', options: ['terbelah', 'tengah', 'gambar penuh'], default: 'terbelah' },
  color: { type: 'color', label: 'Warna', default: '#0f766e' },
  photo: { type: 'toggle', label: 'Gambar', default: true },
} satisfies Controls

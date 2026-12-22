import type { Controls } from '@/lib/controls'
const groups = [['Belanja', ['Meja', 'Kursi', 'Lampu', 'Rak']], ['Bantuan', ['Lacak kiriman', 'Garansi', 'Pengembalian']], ['Tentang', ['Bengkel', 'Kayu kami', 'Karier']]] as const

export default function SiteFooter({ size = 'lengkap', bigName = true, color = '#14532d' }) {
  return (
    <div className="flex flex-col justify-end">
      <footer style={{ background: color }} className="overflow-hidden px-6 pt-10 text-white sm:px-10">
        {size === 'lengkap' && <div className="grid gap-8 pb-10 sm:grid-cols-[1.4fr_2fr]"><address className="not-italic"><p className="text-xl font-semibold">Jalan Jati 12, Jepara</p><p className="mt-2">Senin sampai Sabtu, 08.00 sampai 17.00</p><a href="tel:+62291000000" className="mt-2 inline-block underline">0291 000 000</a></address><div className="grid grid-cols-2 gap-6 sm:grid-cols-3">{groups.map(([g, links]) => <nav key={g} aria-label={g}><h3 className="mb-3 font-semibold">{g}</h3><ul className="space-y-2 text-sm">{links.map((l) => <li key={l}><a href={`#${l}`} className="hover:underline">{l}</a></li>)}</ul></nav>)}</div></div>}
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/30 py-5 text-sm"><p>© 2026 Kayu Kita</p><p className="flex gap-5"><a href="#privasi" className="hover:underline">Privasi</a><a href="#syarat" className="hover:underline">Syarat</a></p></div>
        {bigName && <p aria-hidden className="-mb-[0.24em] text-center text-[19cqw] leading-none font-bold tracking-tighter whitespace-nowrap text-white/20 [container-type:normal] sm:text-[17vw]">Kayu Kita</p>}
      </footer>
    </div>
  )
}

export const controls = {
  size: { type: 'select', label: 'Isi', options: ['lengkap', 'ringkas'], default: 'lengkap' },
  bigName: { type: 'toggle', label: 'Nama besar', default: true },
  color: { type: 'color', label: 'Warna', default: '#14532d' },
} satisfies Controls

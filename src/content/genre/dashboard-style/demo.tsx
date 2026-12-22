import type { Controls } from '@/lib/controls'
const bars = [32, 45, 38, 61, 54, 78, 70]

export default function DashboardStyle({ density = 16, sidebar = true, color = '#d97706' }) {
  return (
    <section className="flex overflow-hidden">
      {sidebar && <nav aria-label="Menu" className="hidden w-40 shrink-0 space-y-1 border-r p-3 text-sm sm:block">{['Hari ini', 'Pesanan', 'Stok', 'Pelanggan'].map((n, i) => <a key={n} href={`#${n}`} aria-current={i === 0 ? 'page' : undefined} className="block rounded-md px-3 py-2 aria-[current=page]:bg-muted aria-[current=page]:font-medium">{n}</a>)}</nav>}
      <div style={{ gap: density, padding: density }} className="grid min-w-0 grow auto-rows-min grid-cols-2 content-start overflow-y-auto lg:grid-cols-4">
        <div style={{ background: color }} className="col-span-full flex flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-3 text-black"><b>3 pesanan belum dikirim sejak kemarin</b><button className="rounded-md bg-black px-3 py-1.5 text-sm font-medium text-white">Proses sekarang</button></div>
        {[['Penjualan', 'Rp4,8 jt', 'naik 12%'], ['Pesanan', '38', 'naik 5'], ['Rata-rata', 'Rp126 rb', 'turun 3%'], ['Dibatalkan', '2', 'sama']].map(([l, v, d]) => <div key={l} className="rounded-xl border p-3"><p className="text-sm text-muted-foreground">{l}</p><p className="text-2xl font-semibold tracking-tight">{v}</p><p className="text-sm">{d}</p></div>)}
        <figure className="col-span-2 rounded-xl border p-3"><figcaption className="font-medium">Penjualan minggu ini</figcaption><div role="img" aria-label="Tertinggi hari Sabtu" className="mt-3 flex h-32 items-end gap-2">{bars.map((b, i) => <span key={i} style={{ height: `${b}%`, background: i === 5 ? color : 'var(--muted-foreground)', opacity: i === 5 ? 1 : 0.4 }} className="grow rounded-t" />)}</div></figure>
        <div className="col-span-2 rounded-xl border p-3"><p className="font-medium">Stok menipis</p><ul className="mt-2 divide-y text-sm">{[['Kopi Gayo 250 g', 4], ['Teh melati', 7], ['Gula aren', 9]].map(([n, q]) => <li key={n} className="flex justify-between py-2.5"><span>{n}</span><b>{q} sisa</b></li>)}</ul></div>
      </div>
    </section>
  )
}

export const controls = {
  density: { type: 'range', label: 'Jarak', min: 6, max: 32, step: 2, default: 16, unit: ' px' },
  sidebar: { type: 'toggle', label: 'Menu samping', default: true },
  color: { type: 'color', label: 'Warna', default: '#d97706' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function Minimalism({ space = 56, items = 1, accent = '#ea580c' }) {
  return (
    <section style={{ padding: space }} className="flex flex-col justify-between overflow-hidden bg-[#fafaf9] text-[#1c1917]">
      <h1 className="max-w-[16ch] text-3xl tracking-tight">Sebuah lampu yang menunggu gelap</h1>
      <span aria-hidden style={{ background: accent }} className="size-20 self-end rounded-full" />
      <div className="flex gap-8">{['Lihat', 'Bahan', 'Harga', 'Tentang'].slice(0, items).map((t) => <a key={t} href={`#${t}`} className="underline underline-offset-4">{t}</a>)}</div>
    </section>
  )
}

export const controls = {
  space: { type: 'range', label: 'Ruang kosong', min: 12, max: 96, step: 4, default: 56, unit: ' px' },
  items: { type: 'range', label: 'Jumlah tautan', min: 1, max: 4, step: 1, default: 1 },
  accent: { type: 'color', label: 'Warna aksen', default: '#ea580c' },
} satisfies Controls

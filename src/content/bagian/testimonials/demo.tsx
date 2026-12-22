import type { Controls } from '@/lib/controls'
const quotes = [['Laporan bulanan yang dulu dua hari, kini selesai sebelum makan siang.', 'Ratna', 'Keuangan', '#fde68a'], ['Tim lapangan langsung paham tanpa pelatihan.', 'Yoga', 'Operasional', '#a7f3d0'], ['Saya berhenti membuat salinan file "final-2". Semua orang melihat versi yang sama.', 'Mei', 'Desain', '#fbcfe8'], ['Stok yang salah turun dari belasan menjadi satu dalam sebulan.', 'Hasan', 'Gudang', '#ddd6fe'], ['Pertanyaan pelanggan terjawab di hari yang sama.', 'Lina', 'Layanan', '#fed7aa']]

export default function Testimonials({ layout = 'mozaik', columns = 3 }) {
  return (
    <section className="overflow-y-auto p-6">
      <h2 className="mb-6 text-3xl font-semibold tracking-tight">Cerita dari yang memakainya</h2>
      {layout === 'mozaik'
        ? <div style={{ columnWidth: 180, columnCount: columns }} className="gap-4">{quotes.map(([q, n, job, c]) => <figure key={n} style={{ background: c }} className="mb-4 break-inside-avoid rounded-2xl p-5 text-black"><blockquote className="text-lg leading-snug">{q}</blockquote><figcaption className="mt-4 text-sm"><b>{n}</b>, {job}</figcaption></figure>)}</div>
        : <figure style={{ background: quotes[0][3] }} className="rounded-3xl p-8 text-black sm:p-12"><blockquote className="max-w-3xl text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl">{quotes[0][0]}</blockquote><figcaption className="mt-8"><b>{quotes[0][1]}</b>, {quotes[0][2]}</figcaption></figure>}
    </section>
  )
}

export const controls = {
  layout: { type: 'select', label: 'Susunan', options: ['mozaik', 'satu besar'], default: 'mozaik' },
  columns: { type: 'range', label: 'Kolom', min: 1, max: 4, step: 1, default: 3 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
const list = [['Apakah bunganya bisa sampai hari ini?', 'Bisa, bila dipesan sebelum pukul 13.00 dan alamatnya di dalam kota.'], ['Bagaimana bila penerima tidak di rumah?', 'Kurir menelepon lebih dulu, lalu menitipkannya ke tetangga atau satpam.'], ['Bolehkah mengganti isi buket?', 'Boleh. Tulis permintaan di catatan pesanan, dan perangkai kami akan menghubungi Anda.'], ['Berapa lama bunganya segar?', 'Lima sampai tujuh hari bila batangnya dipotong dan airnya diganti tiap dua hari.']]

export default function FaqSection({ single = true, layout = 'terbelah', color = '#9d174d' }) {
  return (
    <section className="overflow-y-auto bg-[#fdf2f8] p-6 text-[#500724] sm:p-10">
      <div className={layout === 'terbelah' ? 'grid gap-6 sm:grid-cols-[1fr_1.6fr]' : 'mx-auto max-w-xl'}>
        <div className={layout === 'terbelah' ? '' : 'mb-6'}><h2 className="text-3xl font-semibold tracking-tight">Sebelum memesan bunga</h2><p className="mt-3 text-sm">Belum terjawab? <a href="#wa" style={{ color }} className="font-semibold underline">Kirim pesan</a></p></div>
        <div>{list.map(([q, a], i) => <details key={q} name={single ? 'tanya' : undefined} open={i === 0} className="group border-b border-current/20 py-4"><summary className="flex cursor-pointer list-none justify-between gap-4 font-semibold">{q}<span aria-hidden style={{ color }} className="text-xl leading-none transition-transform group-open:rotate-45">+</span></summary><p className="mt-2 pr-8">{a}</p></details>)}</div>
      </div>
    </section>
  )
}

export const controls = {
  single: { type: 'toggle', label: 'Buka satu saja', default: true },
  layout: { type: 'select', label: 'Susunan', options: ['terbelah', 'tengah'], default: 'terbelah' },
  color: { type: 'color', label: 'Warna', default: '#9d174d' },
} satisfies Controls

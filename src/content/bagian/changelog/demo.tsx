import type { Controls } from '@/lib/controls'
const log = [['18 Des', 'Ekspor ke kalender', [['Baru', 'Jadwal bisa dibuka di aplikasi kalender mana pun.'], ['Diperbaiki', 'Zona waktu tidak lagi bergeser satu jam.']]], ['2 Des', 'Pencarian dua kali lebih cepat', [['Berubah', 'Hasil muncul saat Anda mengetik huruf kedua.']]], ['20 Nov', 'Mode gelap', [['Baru', 'Mengikuti pengaturan perangkat.'], ['Diperbaiki', 'Grafik kini terbaca di layar redup.']]]] as const
const colors: Record<string, string> = { Baru: '#15803d', Berubah: '#a16207', Diperbaiki: '#be185d' }

export default function Changelog({ sticky = true, labels = true }) {
  return (
    <section className="overflow-y-auto p-6">
      <h2 className="mb-6 text-3xl font-semibold tracking-tight">Yang berubah</h2>
      <ol className="max-w-2xl">{log.map(([date, title, items]) => <li key={date} className="grid gap-2 border-t py-6 sm:grid-cols-[7rem_1fr]"><time className={`h-fit text-muted-foreground ${sticky ? 'sm:sticky sm:top-0' : ''}`}>{date}</time><div><h3 className="text-xl font-semibold">{title}</h3><ul className="mt-3 space-y-2.5">{items.map(([type, text]) => <li key={text} className="flex items-baseline gap-3">{labels && <span style={{ background: colors[type] }} className="shrink-0 rounded px-2 py-0.5 text-xs font-medium text-white">{type}</span>}{text}</li>)}</ul></div></li>)}</ol>
    </section>
  )
}

export const controls = {
  sticky: { type: 'toggle', label: 'Tanggal menempel', default: true },
  labels: { type: 'toggle', label: 'Jenis perubahan', default: true },
} satisfies Controls

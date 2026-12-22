import type { Controls } from '@/lib/controls'
export default function Whitespace({ inner = 6, outer = 26, padding = 28 }) {
  return (
    <article style={{ padding }} className="w-full max-w-xs rounded-2xl bg-[#fef3c7] text-[#451a03]">
      <h3 className="text-2xl leading-tight font-semibold">Kelas tembikar</h3><p style={{ marginTop: inner }}>Bawa pulang dua mangkuk buatan sendiri.</p>
      <dl style={{ marginTop: outer, gap: inner }} className="grid text-sm"><div className="flex justify-between"><dt>Waktu</dt><dd>Sabtu, 09.00</dd></div><div className="flex justify-between"><dt>Lama</dt><dd>3 jam</dd></div></dl>
      <button style={{ marginTop: outer }} className="w-full rounded-lg bg-[#9a3412] py-3 font-semibold text-white">Pesan tempat</button>
    </article>
  )
}

export const controls = {
  inner: { type: 'range', label: 'Dalam kelompok', min: 0, max: 32, step: 1, default: 6, unit: ' px' },
  outer: { type: 'range', label: 'Antar kelompok', min: 0, max: 60, step: 2, default: 26, unit: ' px' },
  padding: { type: 'range', label: 'Tepi kartu', min: 8, max: 56, step: 2, default: 28, unit: ' px' },
} satisfies Controls

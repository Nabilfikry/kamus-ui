import type { Controls } from '@/lib/controls'
export default function WebBrutalism({ scale = 1, invert = false, border = 1 }) {
  return (
    <section style={{ filter: invert ? 'invert(1)' : undefined }} className="overflow-auto bg-white p-3 font-[Times,serif] text-black">
      <h1 style={{ fontSize: `clamp(2.5rem, ${19 * scale}cqw, 14rem)` }} className="-ml-1 leading-[0.8] tracking-[-0.06em]">STUDIO TANPA NAMA</h1>
      <table style={{ borderWidth: border }} className="mt-4 w-full border-black text-left text-lg"><tbody>{[['2026', 'Kursi yang tidak nyaman', 'Kayu, paku'], ['2025', 'Buku tanpa halaman 12', 'Kertas'], ['2024', 'Radio sunyi', 'Seng, kabel']].map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={c} style={{ borderWidth: border }} className="border-black p-2">{i === 1 ? <a href={`#${r[0]}`} className="text-[#0000ee] underline hover:bg-[#ff0]">{c}</a> : c}</td>)}</tr>)}</tbody></table>
      <p className="mt-4 text-xl">Kami membuat barang. Hubungi: <a href="#surat" className="text-[#0000ee] underline">surat@tanpanama.id</a> <span className="bg-[#ff0]">Kantor tutup hari Selasa.</span></p>
    </section>
  )
}

export const controls = {
  scale: { type: 'range', label: 'Ukuran judul', min: 0.4, max: 1.6, step: 0.1, default: 1, unit: ' x' },
  invert: { type: 'toggle', label: 'Balik warna', default: false },
  border: { type: 'range', label: 'Tebal garis', min: 0, max: 8, step: 1, default: 1, unit: ' px' },
} satisfies Controls

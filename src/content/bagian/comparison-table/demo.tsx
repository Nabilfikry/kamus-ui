import type { Controls } from '@/lib/controls'
const rows = [['Jarak tempuh', '45 km', '80 km', '120 km'], ['Waktu isi', '3 jam', '4 jam', '2 jam'], ['Baterai bisa dilepas', 'ya', 'ya', 'tidak'], ['Lampu belakang', 'tidak', 'ya', 'ya'], ['Rem cakram', 'tidak', 'ya', 'ya'], ['Bobot', '18 kg', '21 kg', '24 kg']]

export default function ComparisonTable({ highlight = 2, zebra = true, color = '#65a30d' }) {
  return (
    <section className="overflow-auto p-6">
      <table className="w-full min-w-md text-left">
        <caption className="mb-4 text-left text-3xl font-semibold tracking-tight">Pilih sepeda listrikmu</caption>
        <thead><tr><td />{['Kota', 'Jelajah', 'Jauh'].map((n, i) => <th key={n} scope="col" style={i + 1 === highlight ? { background: color } : undefined} className={`rounded-t-xl px-4 py-3 text-lg ${i + 1 === highlight ? 'text-black' : ''}`}>{n}</th>)}</tr></thead>
        <tbody>{rows.map(([name, ...cells], r) => <tr key={name} className={zebra && r % 2 === 0 ? 'bg-muted' : ''}><th scope="row" className="rounded-l-lg px-4 py-3 font-normal">{name}</th>{cells.map((c, i) => <td key={i} style={i + 1 === highlight ? { background: `color-mix(in oklab, ${color} 22%, transparent)` } : undefined} className="px-4 py-3 font-medium">{c === 'ya' ? <span role="img" aria-label="Ada">✓</span> : c === 'tidak' ? <span role="img" aria-label="Tidak ada" className="text-muted-foreground">–</span> : c}</td>)}</tr>)}</tbody>
      </table>
    </section>
  )
}

export const controls = {
  highlight: { type: 'range', label: 'Kolom utama', min: 0, max: 3, step: 1, default: 2 },
  zebra: { type: 'toggle', label: 'Baris belang', default: true },
  color: { type: 'color', label: 'Warna', default: '#65a30d' },
} satisfies Controls

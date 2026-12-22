import type { Controls } from '@/lib/controls'
const details = [
  ['Nomor pesanan', 'KS-2048'],
  ['Pengiriman', 'Reguler, 2-3 hari'],
  ['Alamat', 'Jl. Melati 12, Bandung'],
  ['Total', 'Rp184.000'],
]

export default function DescriptionList({ striped = false, columns = true }) {
  return (
    <dl className="w-full max-w-sm overflow-hidden rounded-xl border text-sm">
      {details.map(([name, value], i) => (
        <div key={name} className={`px-4 py-3 ${columns ? 'flex justify-between gap-6' : ''} ${i ? 'border-t' : ''} ${striped && i % 2 === 0 ? 'bg-card' : ''}`}>
          <dt className="text-muted-foreground">{name}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export const controls = {
  columns: { type: 'toggle', label: 'Dua kolom', default: true },
  striped: { type: 'toggle', label: 'Baris belang', default: false },
} satisfies Controls

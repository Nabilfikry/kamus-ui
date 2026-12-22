import { useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'

const rows = [
  { name: 'Kopi Senja', status: 'Aktif', total: 4250 },
  { name: 'Batik Laras', status: 'Aktif', total: 9180 },
  { name: 'Roti Pagi', status: 'Jeda', total: 1320 },
  { name: 'Kebun Atap', status: 'Aktif', total: 6740 },
]
type Key = 'name' | 'total'

export default function DataTable() {
  const [sort, setSort] = useState<{ key: Key; up: boolean }>({ key: 'total', up: false })
  const [picked, setPicked] = useState<string[]>([])
  const sorted = [...rows].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * (sort.up ? 1 : -1))
  const head = (key: Key, label: string, align = '') => (
    <th aria-sort={sort.key === key ? (sort.up ? 'ascending' : 'descending') : 'none'} className={`px-3 py-2 font-medium ${align}`}>
      <button onClick={() => setSort({ key, up: sort.key === key ? !sort.up : true })} className="inline-flex items-center gap-1">
        {label}
        {sort.key === key && (sort.up ? <ArrowUp className="size-3.5" /> : <ArrowDown className="size-3.5" />)}
      </button>
    </th>
  )
  return (
    <div className="w-full max-w-md overflow-x-auto rounded-xl border text-sm">
      <table className="w-full">
        <thead className="bg-card text-left text-muted-foreground">
          <tr>
            <th className="w-10 pl-3"><span className="sr-only">Pilih</span></th>
            {head('name', 'Toko')}
            <th className="px-3 py-2 font-medium">Status</th>
            {head('total', 'Pesanan', 'text-right')}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row.name} className={`border-t ${picked.includes(row.name) ? 'bg-accent' : ''}`}>
              <td className="pl-3">
                <input
                  type="checkbox"
                  aria-label={`Pilih ${row.name}`}
                  checked={picked.includes(row.name)}
                  onChange={(e) => setPicked(e.target.checked ? [...picked, row.name] : picked.filter((name) => name !== row.name))}
                  className="size-4 accent-primary"
                />
              </td>
              <td className="px-3 py-2.5 font-medium">{row.name}</td>
              <td className="px-3">
                <span className={`mr-1.5 inline-block size-2 rounded-full ${row.status === 'Aktif' ? 'bg-chart-2' : 'bg-chart-3'}`} />
                {row.status}
              </td>
              <td className="px-3 text-right tabular-nums">{row.total.toLocaleString('id-ID')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p aria-live="polite" className="border-t px-3 py-2 text-muted-foreground">{picked.length} dari {rows.length} dipilih</p>
    </div>
  )
}

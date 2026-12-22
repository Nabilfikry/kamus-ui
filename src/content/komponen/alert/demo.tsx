import type { Controls } from '@/lib/controls'
import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react'

const kinds = {
  info: { Icon: Info, color: 'text-chart-1', box: 'border-chart-1/40 bg-chart-1/10', title: 'Versi baru tersedia', text: 'Muat ulang halaman untuk memakainya.' },
  sukses: { Icon: CircleCheck, color: 'text-chart-2', box: 'border-chart-2/40 bg-chart-2/10', title: 'Pembayaran diterima', text: 'Kuitansi sudah dikirim ke email Anda.' },
  peringatan: { Icon: TriangleAlert, color: 'text-chart-3', box: 'border-chart-3/40 bg-chart-3/10', title: 'Penyimpanan hampir penuh', text: 'Hapus file lama atau tambah kapasitas.' },
  error: { Icon: CircleX, color: 'text-chart-4', box: 'border-chart-4/40 bg-chart-4/10', title: 'Gagal menyimpan', text: 'Periksa koneksi, lalu coba lagi.' },
}

export default function Alert({ kind = 'peringatan' }) {
  const { Icon, color, box, title, text } = kinds[kind as keyof typeof kinds]
  return (
    <div role="status" className={`flex w-full max-w-sm gap-3 rounded-xl border p-4 text-sm ${box}`}>
      <Icon className={`mt-0.5 size-5 shrink-0 ${color}`} />
      <div>
        <p className="font-medium">{title}</p>
        <p className="mt-0.5 text-muted-foreground">{text}</p>
      </div>
    </div>
  )
}

export const controls = {
  kind: { type: 'select', label: 'Jenis', options: ['info', 'sukses', 'peringatan', 'error'], default: 'peringatan' },
} satisfies Controls

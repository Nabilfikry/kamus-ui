import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { Check, X } from 'lucide-react'

const files = [{ name: 'liburan.mp4', size: 184, color: 'var(--chart-3)' }, { name: 'poster.psd', size: 62, color: 'var(--chart-4)' }, { name: 'catatan.pdf', size: 8, color: 'var(--chart-2)' }]

export default function UploadProgress({ speed = 30, height = 6 }) {
  const [sent, setSent] = useState([20, 20, 4])
  const [stopped, setStopped] = useState<number[]>([])
  useEffect(() => { const id = setInterval(() => setSent((s) => s.map((v, i) => (stopped.includes(i) ? v : Math.min(files[i].size, v + speed / 10)))), 100); return () => clearInterval(id) }, [speed, stopped])
  return (
    <div className="w-full max-w-sm">
      <ul className="divide-y rounded-2xl border bg-card px-4">
        {files.map(({ name, size, color }, i) => { const p = Math.round((sent[i] / size) * 100), off = stopped.includes(i); return (
          <li key={name} className="py-4 text-sm">
            <div className="flex items-center gap-2"><span className="flex-1 truncate font-medium">{name}</span><span className="text-muted-foreground tabular-nums">{off ? 'Dibatalkan' : `${Math.round(sent[i])} dari ${size} MB`}</span>{p === 100 ? <Check aria-label="Selesai" className="size-5 text-chart-6" /> : <button disabled={off} onClick={() => setStopped([...stopped, i])} aria-label={`Batalkan ${name}`} className="disabled:opacity-30"><X className="size-5" /></button>}</div>
            <div role="progressbar" aria-label={name} aria-valuenow={p} style={{ height }} className="mt-3 overflow-hidden rounded-full bg-muted"><div style={{ width: `${p}%`, background: off ? 'var(--muted-foreground)' : color }} className="h-full rounded-full transition-[width]" /></div>
          </li>
        ) })}
      </ul>
      <button onClick={() => { setSent([0, 0, 0]); setStopped([]) }} className="mx-auto mt-4 block text-sm text-link">Unggah lagi</button>
    </div>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 2, max: 120, step: 2, default: 30, unit: ' MB/detik' },
  height: { type: 'range', label: 'Tebal garis', min: 2, max: 16, step: 1, default: 6, unit: ' px' },
} satisfies Controls

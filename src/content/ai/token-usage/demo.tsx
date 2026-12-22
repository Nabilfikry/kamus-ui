import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const start = [['Petunjuk', 8, 'bg-chart-1'], ['File', 46, 'bg-chart-3'], ['Percakapan', 27, 'bg-chart-4']] as const

export default function ContextMeter({ warning = 75 }) {
  const [files, setFiles] = useState(true)
  const parts = start.filter(([name]) => files || name !== 'File')
  const total = parts.reduce((sum, [, n]) => sum + n, 0)
  return (
    <div className="w-full max-w-sm text-sm">
      <div className="mb-2 flex justify-between"><span className="font-medium">Ingatan terpakai</span><output className="tabular-nums">{total}%</output></div>
      <div className="flex h-4 gap-0.5 overflow-hidden rounded-full bg-muted">{parts.map(([name, n, color]) => <span key={name} style={{ width: `${n}%` }} className={`transition-[width] duration-500 ${color}`} />)}</div>
      <ul className="mt-4 space-y-2">{parts.map(([name, n, color]) => <li key={name} className="flex items-center gap-2.5"><span className={`size-2.5 rounded-full ${color}`} />{name}<span className="ml-auto text-muted-foreground tabular-nums">{n}%</span></li>)}</ul>
      <p aria-live="polite" className="mt-4 flex min-h-6 justify-between gap-3 text-muted-foreground">{total >= warning ? 'Hampir penuh. Lepas file yang sudah tidak dipakai.' : 'Masih cukup ruang.'}<button onClick={() => setFiles(!files)} className="shrink-0 text-link">{files ? 'Lepas file' : 'Pasang lagi'}</button></p>
    </div>
  )
}

export const controls = {
  warning: { type: 'range', label: 'Batas peringatan', min: 30, max: 95, step: 5, default: 75, unit: ' %' },
} satisfies Controls

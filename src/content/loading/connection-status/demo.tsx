import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { RefreshCw, Wifi, WifiOff } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

const info = { tersambung: ['Tersambung kembali', Wifi, '#15803d'], putus: ['Luring. Tulisan disimpan di perangkat', WifiOff, '#b45309'], sambung: ['Menyambungkan lagi', RefreshCw, '#0369a1'] } as const

export default function ConnectionStatus({ retry = 1500, position = 'atas' }) {
  const [state, setState] = useState<keyof typeof info | null>('putus')
  useEffect(() => { if (state !== 'sambung' && state !== 'tersambung') return; const id = setTimeout(() => setState(state === 'sambung' ? 'tersambung' : null), retry); return () => clearTimeout(id) }, [state, retry])
  const top = position === 'atas', [text, Icon, color] = info[state ?? 'tersambung']
  return (
    <div className="relative flex h-72 w-full max-w-sm flex-col overflow-hidden rounded-2xl border bg-card">
      <div role="status" className={`absolute inset-x-0 z-10 ${top ? 'top-0' : 'bottom-0'}`}><AnimatePresence>{state && <motion.p initial={{ y: top ? '-100%' : '100%' }} animate={{ y: 0, backgroundColor: color }} exit={{ y: top ? '-100%' : '100%' }} transition={{ duration: 0.3 }} className="flex items-center justify-center gap-2.5 px-4 py-3 text-sm font-medium text-white"><Icon className={`size-4 shrink-0 ${state === 'sambung' ? 'animate-spin' : ''}`} />{text}</motion.p>}</AnimatePresence></div>
      <div aria-hidden className="grid flex-1 content-center gap-3 px-6">{[60, 95, 88, 70].map((w) => <span key={w} style={{ width: `${w}%` }} className="h-4 rounded bg-muted" />)}</div>
      <button onClick={() => setState(state === null ? 'putus' : 'sambung')} className={`mx-auto rounded-full border px-4 py-2 text-sm font-medium ${top ? 'mb-5' : 'mb-16'}`}>{state === null ? 'Putuskan koneksi' : 'Sambungkan'}</button>
    </div>
  )
}

export const controls = {
  retry: { type: 'range', label: 'Waktu menyambung', min: 500, max: 5000, step: 100, default: 1500, unit: ' ms' },
  position: { type: 'select', label: 'Posisi', options: ['atas', 'bawah'], default: 'atas' },
} satisfies Controls

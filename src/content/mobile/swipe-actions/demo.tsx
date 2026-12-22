import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Archive, Trash2 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

const all = ['Tagihan listrik', 'Undangan makan', 'Laporan mingguan']

export default function SwipeActions({ threshold = 90 }) {
  const [rows, setRows] = useState(all)
  const [status, setStatus] = useState('Geser baris ke kiri atau kanan.')
  const remove = (row: string, action: string) => { setRows((r) => r.filter((x) => x !== row)); setStatus(`${row} ${action}.`) }
  return (
    <div className="w-full max-w-80 text-sm">
      <ul className="overflow-hidden rounded-2xl border">
        <AnimatePresence>
          {rows.map((row) => (
            <motion.li key={row} exit={{ height: 0, opacity: 0 }} className="relative overflow-hidden border-b bg-[linear-gradient(90deg,var(--chart-2)_50%,var(--chart-4)_50%)] text-white last:border-0">
              <span className="absolute inset-0 flex items-center justify-between px-5"><button aria-label={`Arsipkan ${row}`} onClick={() => remove(row, 'diarsipkan')}><Archive className="size-5" /></button><button aria-label={`Hapus ${row}`} onClick={() => remove(row, 'dihapus')}><Trash2 className="size-5" /></button></span>
              <motion.div drag="x" dragSnapToOrigin dragConstraints={{ left: -150, right: 150 }} dragElastic={0.15} onDragEnd={(_, info) => { if (info.offset.x > threshold) remove(row, 'diarsipkan'); if (info.offset.x < -threshold) remove(row, 'dihapus') }} className="relative cursor-grab touch-pan-y bg-card px-4 py-4 font-medium text-foreground select-none">{row}</motion.div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p aria-live="polite" className="mt-3 flex justify-between text-muted-foreground">{status}{rows.length < 3 && <button onClick={() => { setRows(all); setStatus('Semua dikembalikan.') }} className="text-link">Kembalikan</button>}</p>
    </div>
  )
}

export const controls = {
  threshold: { type: 'range', label: 'Ambang geser', min: 40, max: 140, step: 10, default: 90, unit: ' px' },
} satisfies Controls

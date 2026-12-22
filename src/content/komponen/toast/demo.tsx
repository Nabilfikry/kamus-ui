import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { CircleCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

function Toast({ lifetime, onClose }: { lifetime: number; onClose: () => void }) {
  useEffect(() => {
    const id = setTimeout(onClose, lifetime * 1000)
    return () => clearTimeout(id)
    // Hitungan dimulai sekali, saat pesan muncul.
  }, [])
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', duration: 0.4, bounce: 0.1 }}
      className="flex items-center gap-3 rounded-xl border bg-popover p-3 text-sm shadow-lg"
    >
      <CircleCheck className="size-4 text-link" />
      <span className="flex-1">Perubahan disimpan</span>
      <button onClick={onClose} className="font-medium text-link">
        Urungkan
      </button>
    </motion.li>
  )
}

export default function ToastDemo({ lifetime = 4, max = 3 }) {
  const [ids, setIds] = useState<number[]>([])
  return (
    <>
      <button
        onClick={() => setIds((list) => [...list, Date.now()].slice(-max))}
        className="mb-24 h-9 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground"
      >
        Simpan perubahan
      </button>
      <ol aria-live="polite" className="absolute inset-x-4 bottom-4 ml-auto grid max-w-72 gap-2">
        <AnimatePresence mode="popLayout">
          {ids.map((id) => (
            <Toast key={id} lifetime={lifetime} onClose={() => setIds((list) => list.filter((x) => x !== id))} />
          ))}
        </AnimatePresence>
      </ol>
    </>
  )
}

export const controls = {
  lifetime: { type: 'range', label: 'Lama tampil', min: 1, max: 10, step: 1, default: 4, unit: ' s' },
  max: { type: 'range', label: 'Jumlah maksimum', min: 1, max: 3, step: 1, default: 3 },
} satisfies Controls

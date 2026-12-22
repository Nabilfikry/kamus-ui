import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const events = [['Pembayaran diterima', 'bg-chart-6'], ['Pesan dari Laras', 'bg-chart-4'], ['Paket dikirim', 'bg-chart-3'], ['Ulasan bintang lima', 'bg-chart-5'], ['Stok teh menipis', 'bg-chart-2']]

export default function AnimatedList({ interval = 1500, max = 4 }) {
  const [items, setItems] = useState([1, 0])
  useEffect(() => { const id = setInterval(() => setItems((list) => [list[0] + 1, ...list].slice(0, 8)), interval); return () => clearInterval(id) }, [interval])
  return (
    <ul className="h-72 w-full max-w-xs space-y-2.5 overflow-hidden">
      <AnimatePresence initial={false}>
        {items.slice(0, max).map((id) => { const [text, color] = events[id % events.length]; return <motion.li key={id} layout initial={{ opacity: 0, scale: 0.7, y: -30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 350, damping: 32 }} className="flex items-center gap-3 rounded-2xl border bg-card p-3.5 text-sm font-medium"><span className={`size-9 rounded-xl ${color}`} />{text}</motion.li> })}
      </AnimatePresence>
    </ul>
  )
}

export const controls = {
  interval: { type: 'range', label: 'Jarak item', min: 500, max: 4000, step: 100, default: 1500, unit: ' ms' },
  max: { type: 'range', label: 'Jumlah tampil', min: 1, max: 5, step: 1, default: 4 },
} satisfies Controls

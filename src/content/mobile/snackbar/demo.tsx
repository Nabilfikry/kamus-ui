import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const all = ['Beli kopi', 'Telepon ibu', 'Bayar listrik', 'Siram tanaman']

export default function Snackbar({ seconds = 4 }) {
  const [items, setItems] = useState(all)
  const [last, setLast] = useState<string | null>(null)
  useEffect(() => {
    if (!last) return
    const id = setTimeout(() => setLast(null), seconds * 1000)
    return () => clearTimeout(id)
  }, [last, seconds])
  return (
    <div className="relative h-full overflow-hidden p-5 text-sm">
      <ul className="mx-auto max-w-sm space-y-2">
        {items.map((item) => <motion.li layout key={item}><label className="flex items-center gap-3 rounded-xl border bg-card p-3.5"><input type="checkbox" checked={false} onChange={() => { setItems(items.filter((i) => i !== item)); setLast(item) }} className="size-5" />{item}</label></motion.li>)}
        {!items.length && <button onClick={() => setItems(all)} className="text-link">Isi lagi</button>}
      </ul>
      <AnimatePresence>
        {last && (
          <motion.div key={last} role="status" initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80, opacity: 0 }} className="absolute inset-x-4 bottom-4 mx-auto flex max-w-sm items-center justify-between overflow-hidden rounded-xl bg-foreground px-4 py-3 text-background">
            {last} selesai
            <button onClick={() => { setItems(all.filter((i) => items.includes(i) || i === last)); setLast(null) }} className="font-semibold underline underline-offset-4">Urungkan</button>
            <motion.span initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: seconds, ease: 'linear' }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-chart-3" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export const controls = {
  seconds: { type: 'range', label: 'Lama tampil', min: 2, max: 12, step: 1, default: 4, unit: ' detik' },
} satisfies Controls

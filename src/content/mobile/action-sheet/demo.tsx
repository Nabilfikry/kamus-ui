import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export default function ActionSheet({ duration = 0.4 }) {
  const [open, setOpen] = useState(true)
  return (
    <div onKeyDown={(e) => e.key === 'Escape' && setOpen(false)} className="relative h-full overflow-hidden text-sm">
      <div className="grid h-full grid-cols-3 content-start gap-1 p-1">{Array.from({ length: 12 }, (_, i) => <button key={i} aria-label={`Foto ${i + 1}`} onClick={() => setOpen(true)} style={{ background: `var(--chart-${(i % 6) + 1})` }} className="aspect-square" />)}</div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="absolute inset-0 bg-black/55" />
            <motion.div role="dialog" aria-label="Tindakan foto" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', duration, bounce: 0.1 }} className="absolute inset-x-3 bottom-3 mx-auto max-w-sm space-y-2 text-base">
              <div className="divide-y overflow-hidden rounded-2xl bg-popover">{['Bagikan', 'Simpan ke album', 'Hapus foto'].map((name) => <button key={name} onClick={() => setOpen(false)} className={`block h-13 w-full hover:bg-muted ${name.startsWith('Hapus') ? 'text-chart-4' : ''}`}>{name}</button>)}</div>
              <button onClick={() => setOpen(false)} className="h-13 w-full rounded-2xl bg-popover font-semibold">Batal</button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.2, step: 0.05, default: 0.4, unit: ' detik' },
} satisfies Controls

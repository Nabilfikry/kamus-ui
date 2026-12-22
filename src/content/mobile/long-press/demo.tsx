import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export default function LongPress({ hold = 500 }) {
  const timer = useRef(0)
  const [pressing, setPressing] = useState(false)
  const [open, setOpen] = useState(false)
  const cancel = () => { clearTimeout(timer.current); setPressing(false) }
  const show = () => { setOpen(true); setPressing(false); navigator.vibrate?.(10) }
  return (
    <div className="flex h-72 flex-col items-center justify-center text-sm">
      <motion.button
        aria-label="Foto, tahan untuk tindakan"
        animate={{ scale: open ? 1.06 : pressing ? 0.92 : 1 }}
        transition={{ duration: pressing ? hold / 1000 : 0.25 }}
        onPointerDown={() => { setPressing(true); timer.current = window.setTimeout(show, hold) }}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => e.key === 'Enter' && show()}
        className="size-32 touch-none rounded-3xl bg-[linear-gradient(140deg,#f59e0b,#db2777)] select-none"
      />
      <AnimatePresence mode="wait">
        {open ? (
          <motion.div key="menu" initial={{ opacity: 0, y: -8, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="mt-4 w-40 overflow-hidden rounded-2xl border bg-popover shadow-xl">{['Salin', 'Bagikan', 'Tutup'].map((name) => <button key={name} onClick={() => setOpen(false)} className="block w-full px-4 py-2 text-left hover:bg-muted">{name}</button>)}</motion.div>
        ) : <p key="petunjuk" className="mt-5 text-muted-foreground">Tahan fotonya</p>}
      </AnimatePresence>
    </div>
  )
}

export const controls = {
  hold: { type: 'range', label: 'Lama tahan', min: 200, max: 1500, step: 50, default: 500, unit: ' ms' },
} satisfies Controls

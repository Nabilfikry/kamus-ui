import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { motion } from 'motion/react'

export default function ShapeMorphing({ duration = 0.5, bounce = 0.2, radius = 24 }) {
  const [open, setOpen] = useState(false)
  const transition = { type: 'spring', duration, bounce } as const
  return (
    <motion.div
      layout
      transition={transition}
      style={{ borderRadius: open ? radius : 28 }}
      className="overflow-hidden bg-[#c2410c] text-white"
    >
      {open ? (
        <motion.form
          layout="position"
          transition={transition}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={(e) => {
            e.preventDefault()
            setOpen(false)
          }}
          className="w-64 p-4"
        >
          <label className="text-sm font-medium">
            Catatan baru
            <textarea autoFocus rows={3} className="mt-2 block w-full resize-none rounded-xl bg-white/15 p-3 text-base outline-white" />
          </label>
          <div className="mt-3 flex justify-end gap-2 text-sm font-medium">
            <button type="button" onClick={() => setOpen(false)} className="h-9 rounded-full px-4 outline-white hover:bg-white/15">
              Batal
            </button>
            <button className="h-9 rounded-full bg-white px-4 text-black outline-white">Simpan</button>
          </div>
        </motion.form>
      ) : (
        <motion.button
          layout="position"
          transition={transition}
          onClick={() => setOpen(true)}
          aria-label="Tulis catatan"
          className="grid size-14 place-items-center"
        >
          <Plus />
        </motion.button>
      )}
    </motion.div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 2, step: 0.1, default: 0.5, unit: ' s' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.8, step: 0.05, default: 0.2 },
  radius: { type: 'range', label: 'Radius saat terbuka', min: 0, max: 48, step: 2, default: 24, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Dialog } from 'radix-ui'

export default function DrawerDemo({ duration = 0.4, dragDistance = 100 }) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="h-9 rounded-full bg-[#4d7c0f] px-4 text-sm font-medium text-white">
        Buka saringan
      </Dialog.Trigger>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-black/65"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md touch-none rounded-t-3xl border bg-popover p-6 pt-3 outline-none"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', duration, bounce: 0 }}
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 1 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > dragDistance || info.velocity.y > 500) setOpen(false)
                }}
              >
                <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-input" />
                <Dialog.Title className="text-lg font-semibold">Saring produk</Dialog.Title>
                <div className="mt-4 flex flex-wrap gap-2 text-sm">
                  {['Kopi', 'Teh', 'Cokelat', 'Diskon'].map((name) => (
                    <label key={name} className="rounded-full bg-muted px-4 py-2 has-checked:bg-[#4d7c0f] has-checked:text-white">
                      <input type="checkbox" className="sr-only" /> {name}
                    </label>
                  ))}
                </div>
                <Dialog.Close className="mt-6 h-11 w-full rounded-full bg-[#4d7c0f] text-sm font-medium text-white">
                  Terapkan
                </Dialog.Close>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.2, step: 0.1, default: 0.4, unit: ' s' },
  dragDistance: { type: 'range', label: 'Jarak tarik untuk menutup', min: 40, max: 240, step: 10, default: 100, unit: ' px' },
} satisfies Controls

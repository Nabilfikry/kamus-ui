import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const photos = [
  { name: 'Senja', fill: 'linear-gradient(160deg,#f59e0b,#db2777 60%,#4c1d95)' },
  { name: 'Laguna', fill: 'linear-gradient(160deg,#a7f3d0,#0d9488 55%,#134e4a)' },
  { name: 'Anggrek', fill: 'linear-gradient(160deg,#fbcfe8,#c026d3 60%,#312e81)' },
]

export default function Lightbox() {
  const [open, setOpen] = useState<(typeof photos)[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  return (
    <>
      <div className="flex gap-3">
        {photos.map((photo) => (
          <motion.button
            key={photo.name}
            layoutId={photo.name}
            aria-label={`Perbesar foto ${photo.name}`}
            onClick={() => setOpen(photo)}
            style={{ backgroundImage: photo.fill, borderRadius: 14 }}
            className="size-24 cursor-zoom-in"
          />
        ))}
      </div>
      <AnimatePresence onExitComplete={() => dialog.current?.close()}>
        {open && (
          <dialog
            ref={dialog}
            aria-label={`Foto ${open.name}`}
            onCancel={(e) => { e.preventDefault(); setOpen(null) }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 m-0 grid size-full max-h-none max-w-none cursor-zoom-out place-items-center bg-transparent backdrop:bg-transparent"
          >
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80" />
            <motion.div
              layoutId={open.name}
              role="img"
              aria-label={open.name}
              style={{ backgroundImage: open.fill, borderRadius: 20 }}
              className="relative aspect-4/3 w-[min(36rem,88vw)]"
            />
          </dialog>
        )}
      </AnimatePresence>
    </>
  )
}

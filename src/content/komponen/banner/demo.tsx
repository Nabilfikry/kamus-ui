import { useState } from 'react'
import { X } from 'lucide-react'

export default function Banner() {
  const [open, setOpen] = useState(true)
  return (
    <div className="w-full max-w-lg overflow-hidden rounded-xl border bg-card">
      {open && (
        <div className="flex items-center gap-3 bg-[#115e59] px-4 py-2.5 text-sm text-white">
          <p className="flex-1">
            Pemeliharaan server Sabtu, 22.00. <a href="#jadwal" onClick={(e) => e.preventDefault()} className="font-medium underline underline-offset-4">Lihat jadwal</a>
          </p>
          <button aria-label="Tutup pengumuman" onClick={() => setOpen(false)} className="rounded p-1 hover:bg-white/15">
            <X className="size-4" />
          </button>
        </div>
      )}
      <div className="p-5">
        <p className="font-medium">Dashboard</p>
        <button disabled={open} onClick={() => setOpen(true)} className="mt-2 text-sm text-link disabled:text-muted-foreground">
          Tampilkan pengumuman lagi
        </button>
      </div>
    </div>
  )
}

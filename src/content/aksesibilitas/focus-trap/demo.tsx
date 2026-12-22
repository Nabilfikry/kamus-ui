import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'

export default function FocusTrap({ modal = true }) {
  const ref = useRef<HTMLDialogElement>(null), [open, setOpen] = useState(false)
  return (
    <div className="relative grid w-full max-w-sm gap-3">
      <button onClick={() => { if (modal) ref.current!.showModal(); else ref.current!.show(); setOpen(true) }} className="rounded-lg bg-[#6d28d9] px-5 py-3 font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-chart-3">Ganti nama</button>
      {['Tombol di belakang', 'Tombol lain'].map((t) => <button key={t} className="rounded-lg border px-5 py-3 focus-visible:outline-3 focus-visible:outline-chart-4">{t}</button>)}
      <dialog ref={ref} onClose={() => setOpen(false)} aria-label="Ganti nama" className="top-1/2 left-1/2 w-72 -translate-1/2 rounded-2xl border bg-popover p-5 text-foreground shadow-2xl backdrop:bg-black/50"><form method="dialog" className="grid gap-3"><label className="grid gap-1.5 font-medium">Nama baru<input defaultValue="Kebun" className="rounded-lg border border-input bg-transparent px-3 py-2 outline-chart-3" /></label><button className="rounded-lg bg-[#6d28d9] py-2 font-semibold text-white outline-offset-2 outline-chart-3">Simpan</button></form></dialog>
      <p role="status" className="text-center text-sm text-muted-foreground">{open ? (modal ? 'Fokus tertahan di dialog' : 'Fokus bisa bocor ke belakang') : 'Buka lalu tekan Tab'}</p>
    </div>
  )
}

export const controls = {
  modal: { type: 'toggle', label: 'Tahan fokus', default: true },
} satisfies Controls

import { useState } from 'react'

function Comment({ name, text, color }: { name: string; text: string; color: string }) {
  return (
    <div className="flex gap-3">
      <span className={`size-8 shrink-0 rounded-full ${color}`} />
      <div><p className="font-medium">{name}</p><p className="text-muted-foreground">{text}</p></div>
    </div>
  )
}

export default function CommentThread() {
  const [open, setOpen] = useState(true)
  return (
    <div className="w-full max-w-sm text-sm">
      <Comment name="Ayu" text="Warna tombolnya sudah pas?" color="bg-chart-4" />
      <button aria-expanded={open} onClick={() => setOpen(!open)} className="mt-2 ml-11 text-link">{open ? 'Sembunyikan' : 'Lihat'} 2 balasan</button>
      {open && (
        <ul className="mt-3 ml-4 space-y-4 border-l-2 pl-5">
          <li><Comment name="Bima" text="Kontrasnya kurang di mode terang." color="bg-chart-2" /></li>
          <li><Comment name="Citra" text="Setuju, saya gelapkan sedikit." color="bg-chart-5" /></li>
        </ul>
      )}
    </div>
  )
}

import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function JakobsLaw({ familiar = true }) {
  const [msg, setMsg] = useState('Cari keranjang belanjanya')
  const cart = <button key="k" aria-label="Keranjang" onClick={() => setMsg(familiar ? 'Langsung ketemu' : 'Ketemu, setelah mencari')} className="rounded-lg bg-[#c2410c] p-2 text-white"><svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2"><path d="M3 4h2l2 11h11l2-8H6" /><circle cx="9" cy="20" r="1" /><circle cx="17" cy="20" r="1" /></svg></button>
  const logo = <b key="l" className="text-lg">Pasar</b>, search = <span key="c" className="h-8 min-w-0 grow rounded-lg bg-muted" />
  return (
    <div className="grid w-full max-w-sm gap-4"><div className="overflow-hidden rounded-xl border"><div className="flex items-center gap-3 border-b p-3">{familiar ? [logo, search, cart] : [search, logo]}</div><div className="grid grid-cols-3 gap-2 p-3">{['#fde68a', '#a7f3d0', '#fbcfe8', '#ddd6fe', '#fed7aa', '#a5f3fc'].map((c) => <span key={c} style={{ background: c }} className="h-16 rounded-lg" />)}</div>{!familiar && <div className="flex justify-center border-t p-3 text-sm"><span className="mr-auto">Tentang</span>{cart}<span className="ml-auto">Bantuan</span></div>}</div><p role="status" className="text-center font-medium">{msg}</p></div>
  )
}

export const controls = {
  familiar: { type: 'toggle', label: 'Letak yang lazim', default: true },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useRef } from 'react'

export default function SkipLink({ visible = false }) {
  const main = useRef<HTMLDivElement>(null)
  return (
    <div tabIndex={-1} className="relative w-full max-w-sm overflow-hidden rounded-2xl border bg-card text-sm">
      <button onClick={() => main.current?.focus()} className={`absolute top-2 left-2 z-1 rounded-lg bg-chart-3 px-4 py-2 font-medium text-black transition-transform focus:translate-y-0 ${visible ? '' : '-translate-y-14'}`}>Lewati ke isi</button>
      <nav aria-label="Contoh" className="flex gap-4 border-b p-4">{['Satu', 'Dua', 'Tiga', 'Empat'].map((name) => <a key={name} href={`#${name}`} onClick={(e) => e.preventDefault()}>{name}</a>)}</nav>
      <div ref={main} tabIndex={-1} className="p-4 outline-none focus:bg-chart-3/15"><p className="font-medium">Isi utama</p><p className="mt-1 text-muted-foreground">Klik di sini, tekan Shift+Tab beberapa kali, lalu coba tautannya.</p></div>
    </div>
  )
}

export const controls = {
  visible: { type: 'toggle', label: 'Selalu tampil', default: false },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const tasks = ['Buat akun', 'Pilih bahasa', 'Unggah foto', 'Undang teman', 'Atur pengingat']

export default function Zeigarnik({ done = 2, color = '#65a30d' }) {
  const [extra, setExtra] = useState<number[]>([])
  const on = (i: number) => i < done || extra.includes(i), n = tasks.filter((_, i) => on(i)).length
  return (
    <div className="w-full max-w-xs rounded-2xl border p-5"><div className="flex items-center gap-4"><span role="img" aria-label={`${n} dari ${tasks.length} selesai`} style={{ background: `conic-gradient(${color} ${(n / tasks.length) * 360}deg, var(--muted) 0)` }} className="grid size-14 place-items-center rounded-full"><span className="grid size-10 place-items-center rounded-full bg-background text-sm font-semibold">{n}/{tasks.length}</span></span><b className="text-lg">{n === tasks.length ? 'Semua beres' : 'Tinggal sedikit lagi'}</b></div>
      <ul className="mt-4 space-y-1">{tasks.map((t, i) => <li key={t}><label className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-muted"><input type="checkbox" checked={on(i)} disabled={i < done} onChange={() => setExtra(on(i) ? extra.filter((e) => e !== i) : [...extra, i])} style={{ accentColor: color }} className="size-4.5" /><span className={on(i) ? 'text-muted-foreground line-through' : ''}>{t}</span></label></li>)}</ul></div>
  )
}

export const controls = {
  done: { type: 'range', label: 'Selesai sejak awal', min: 0, max: 4, step: 1, default: 2 },
  color: { type: 'color', label: 'Warna', default: '#65a30d' },
} satisfies Controls

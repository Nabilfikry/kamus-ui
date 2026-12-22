import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { flushSync } from 'react-dom'

const places = [['Rawa', '#4d7c0f'], ['Tebing', '#c2410c'], ['Dermaga', '#0e7490'], ['Kebun', '#be185d']]

export default function ViewTransition({ duration = 0.45 }) {
  const [open, setOpen] = useState<number | null>(null)
  const go = (next: number | null) => {
    const update = () => flushSync(() => setOpen(next))
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return update()
    document.startViewTransition(update)
  }
  return (
    <div className="h-72 w-full max-w-sm">
      <style>{`::view-transition-group(*) { animation-duration: ${duration}s } ::view-transition-old(root), ::view-transition-new(root) { animation: none }`}</style>
      {open === null ? (
        <ul className="grid h-full grid-cols-2 gap-3">{places.map(([name, color], i) => <li key={name}><button onClick={() => go(i)} style={{ background: color, viewTransitionName: `tempat-${i}` }} className="grid size-full place-items-center rounded-2xl text-xl font-semibold text-white">{name}</button></li>)}</ul>
      ) : (
        <article style={{ background: places[open][1], viewTransitionName: `tempat-${open}` }} className="flex h-full flex-col justify-between rounded-2xl p-6 text-white"><button autoFocus onClick={() => go(null)} className="w-fit rounded-full bg-black/30 px-4 py-1.5 text-sm font-medium">Kembali</button><div><h3 className="text-4xl font-semibold tracking-tight">{places[open][0]}</h3><p className="mt-2">Dua jam dari kota, paling sepi pada hari kerja.</p></div></article>
      )}
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 2, step: 0.05, default: 0.45, unit: ' detik' },
} satisfies Controls

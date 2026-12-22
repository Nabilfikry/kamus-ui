import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const stop = (e: { preventDefault(): void }) => e.preventDefault()
/** Isi halaman contoh supaya ada yang digulir. */
const Page = () => (
  <div className="mx-auto max-w-2xl space-y-3 p-5" aria-hidden>
    <div className="h-36 rounded-2xl bg-chart-5/80" />
    <div className="grid grid-cols-3 gap-3">
      <div className="h-24 rounded-xl bg-chart-3/80" /><div className="h-24 rounded-xl bg-chart-4/80" /><div className="h-24 rounded-xl bg-chart-2/80" />
    </div>
    {[70, 90, 60, 80].map((w) => <div key={w} className="h-3 rounded bg-muted" style={{ width: `${w}%` }} />)}
    <div className="h-52 rounded-2xl bg-chart-1/80" />
    <div className="grid grid-cols-2 gap-3"><div className="h-40 rounded-xl bg-chart-6/80" /><div className="h-40 rounded-xl bg-chart-4/80" /></div>
    <div className="h-52 rounded-2xl bg-chart-3/80" />
  </div>
)

export default function FullscreenMenu({ duration = 0.6, stagger = 0.07 }) {
  const [open, setOpen] = useState(false)
  return (
    <div onKeyDown={(e) => e.key === 'Escape' && setOpen(false)} className="relative h-full overflow-hidden">
      <header className={`absolute inset-x-0 top-0 z-20 flex h-14 items-center justify-between px-5 font-medium ${open ? 'text-white' : 'bg-background'}`}>
        Studio Awan
        <button aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg px-2 py-1 text-sm">{open ? 'Tutup' : 'Menu'}</button>
      </header>
      <div inert={open} className="h-full overflow-y-auto pt-14"><Page /></div>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Utama"
            initial={{ clipPath: 'circle(0% at 95% 5%)' }}
            animate={{ clipPath: 'circle(150% at 95% 5%)' }}
            exit={{ clipPath: 'circle(0% at 95% 5%)' }}
            transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 z-10 flex flex-col justify-center gap-1 bg-[#5b21b6] px-6 text-white"
          >
            {['Proyek', 'Tentang', 'Jurnal', 'Kontak'].map((name, i) => (
              <span key={name} className="overflow-hidden">
                <motion.a href={`#${name}`} onClick={(e) => { stop(e); setOpen(false) }} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: duration * 0.4 + i * stagger, duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="block w-fit text-4xl font-semibold tracking-tight hover:text-[#fcd34d]">{name}</motion.a>
              </span>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi buka', min: 0.2, max: 1.5, step: 0.1, default: 0.6, unit: ' detik' },
  stagger: { type: 'range', label: 'Jeda tautan', min: 0, max: 0.2, step: 0.01, default: 0.07, unit: ' detik' },
} satisfies Controls

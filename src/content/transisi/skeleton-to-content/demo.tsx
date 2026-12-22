import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export default function SkeletonToContent({ wait = 1200, duration = 0.35 }) {
  const [ready, setReady] = useState(false)
  useEffect(() => { if (ready) return; const id = setTimeout(() => setReady(true), wait); return () => clearTimeout(id) }, [ready, wait])
  const bone = 'animate-pulse rounded-md bg-muted'
  return (
    <div className="grid w-full max-w-xs gap-5">
      <article aria-busy={!ready} className="relative h-64 overflow-hidden rounded-2xl border bg-card">
        <AnimatePresence initial={false}>
          <motion.div key={String(ready)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration }} className="absolute inset-0">
            {ready ? <><div className="h-36 bg-[linear-gradient(120deg,var(--chart-3),var(--chart-4))]" /><div className="p-4"><h3 className="leading-6 font-semibold">Soto di ujung gang</h3><p className="mt-2 text-sm leading-5 text-muted-foreground">Buka pukul enam, habis sebelum tengah hari.</p></div></> : <><div className={`h-36 rounded-none ${bone}`} /><div className="p-4"><div className={`my-1 h-4 w-3/5 ${bone}`} /><div className={`mt-3 h-3.5 ${bone}`} /><div className={`mt-2 h-3.5 w-2/3 ${bone}`} /></div></>}
          </motion.div>
        </AnimatePresence>
      </article>
      <button onClick={() => setReady(false)} className="mx-auto rounded-full border px-4 py-1.5 text-sm font-medium">Muat ulang</button>
    </div>
  )
}

export const controls = {
  wait: { type: 'range', label: 'Waktu tunggu', min: 300, max: 4000, step: 100, default: 1200, unit: ' ms' },
  duration: { type: 'range', label: 'Durasi peralihan', min: 0, max: 1.5, step: 0.05, default: 0.35, unit: ' detik' },
} satisfies Controls

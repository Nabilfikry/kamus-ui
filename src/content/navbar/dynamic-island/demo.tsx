import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Music, Phone, Timer } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

const states = {
  diam: { width: 120, height: 36, content: null },
  timer: { width: 210, height: 44, content: <><Timer className="size-5 text-[#fbbf24]" /><span className="ml-auto text-[#fbbf24] tabular-nums">04:32</span></> },
  musik: { width: 300, height: 76, content: <><span className="grid size-11 place-items-center rounded-xl bg-[#db2777]"><Music className="size-5" /></span><span><b className="block font-medium">Hujan Sore</b><span className="text-white/65">Kelana</span></span></> },
  telepon: { width: 270, height: 60, content: <><span className="flex-1">Ayu menelepon</span><span className="grid size-9 place-items-center rounded-full bg-[#15803d]"><Phone className="size-4" /></span></> },
}

export default function DynamicIsland({ bounce = 0.3, duration = 0.6 }) {
  const [state, setState] = useState<keyof typeof states>('musik')
  const { width, height, content } = states[state]
  return (
    <div className="flex h-56 flex-col items-center justify-between text-sm">
      <motion.div aria-live="polite" initial={false} animate={{ width, height, borderRadius: height / 2.4 }} transition={{ type: 'spring', bounce, duration }} className="max-w-full overflow-hidden bg-black text-white ring-1 ring-white/15">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={state} initial={{ opacity: 0, filter: 'blur(6px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="flex h-full items-center gap-3 px-4">{content}</motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {(Object.keys(states) as (keyof typeof states)[]).map((name) => <button key={name} aria-pressed={state === name} onClick={() => setState(name)} className={`h-8 rounded-full px-3 capitalize ${state === name ? 'bg-accent' : 'bg-muted'}`}>{name}</button>)}
      </div>
    </div>
  )
}

export const controls = {
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.6, step: 0.05, default: 0.3 },
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 1.5, step: 0.1, default: 0.6, unit: ' detik' },
} satisfies Controls

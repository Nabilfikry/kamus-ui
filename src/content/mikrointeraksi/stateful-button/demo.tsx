import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Check, LoaderCircle, Send } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

const states = { siap: ['Kirim undangan', Send, '#6d28d9'], proses: ['Mengirim', LoaderCircle, '#57534e'], selesai: ['Terkirim', Check, '#15803d'] } as const

export default function StatefulButton({ wait = 1500, hold = 1600 }) {
  const [state, setState] = useState<keyof typeof states>('siap')
  const send = async () => {
    if (state !== 'siap') return
    const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms))
    setState('proses'); await sleep(wait); setState('selesai'); await sleep(hold); setState('siap')
  }
  const [label, Icon, backgroundColor] = states[state]
  return (
    <motion.button layout onClick={send} aria-disabled={state !== 'siap'} animate={{ backgroundColor }} transition={{ type: 'spring', stiffness: 420, damping: 34 }} style={{ borderRadius: 999 }} className="overflow-hidden px-8 py-4 text-lg font-semibold text-white">
      <span aria-live="polite" className="sr-only">{label}</span>
      <AnimatePresence mode="popLayout" initial={false}><motion.span layout key={state} aria-hidden initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} className="flex items-center gap-3 whitespace-nowrap"><Icon className={`size-5 ${state === 'proses' ? 'animate-spin' : ''}`} />{label}</motion.span></AnimatePresence>
    </motion.button>
  )
}

export const controls = {
  wait: { type: 'range', label: 'Lama proses', min: 300, max: 5000, step: 100, default: 1500, unit: ' ms' },
  hold: { type: 'range', label: 'Lama hasil', min: 500, max: 4000, step: 100, default: 1600, unit: ' ms' },
} satisfies Controls

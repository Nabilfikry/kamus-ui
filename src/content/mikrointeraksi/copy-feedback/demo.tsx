import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

export default function CopyFeedback({ hold = 1600, blur = 4 }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => { if (!copied) return; const id = setTimeout(() => setCopied(false), hold); return () => clearTimeout(id) }, [copied, hold])
  const copy = () => { navigator.clipboard?.writeText('RESI-2048-JKT').catch(() => {}); setCopied(true) }
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card py-2.5 pr-2.5 pl-5">
      <code className="font-mono text-lg">RESI-2048-JKT</code>
      <button onClick={copy} aria-label="Salin nomor resi" className={`relative grid size-11 place-items-center rounded-xl transition-colors ${copied ? 'bg-chart-6 text-black' : 'bg-muted'}`}>
        <AnimatePresence initial={false}><motion.span key={String(copied)} initial={{ scale: 0.4, opacity: 0, filter: `blur(${blur}px)` }} animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }} exit={{ scale: 0.4, opacity: 0, filter: `blur(${blur}px)` }} transition={{ duration: 0.2 }} className="absolute">{copied ? <Check className="size-5" /> : <Copy className="size-5" />}</motion.span></AnimatePresence>
      </button>
      <span aria-live="polite" className="sr-only">{copied ? 'Tersalin' : ''}</span>
    </div>
  )
}

export const controls = {
  hold: { type: 'range', label: 'Lama tampil', min: 500, max: 4000, step: 100, default: 1600, unit: ' ms' },
  blur: { type: 'range', label: 'Kabur', min: 0, max: 12, step: 1, default: 4, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'

const steps = [['Membaca laporan penjualan', 'bg-chart-1'], ['Membandingkan dua bulan terakhir', 'bg-chart-3'], ['Memeriksa stok yang habis', 'bg-chart-4']]

export default function ReasoningTrace({ duration = 0.3 }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="h-64 w-full max-w-sm text-sm">
      <button aria-expanded={open} onClick={() => setOpen(!open)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">Berpikir 6 detik<ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} /></button>
      <motion.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={{ duration }} inert={!open} className="overflow-hidden">
        <ol className="relative mt-3 space-y-3 before:absolute before:inset-y-2 before:left-1 before:w-px before:bg-border">
          {steps.map(([text, color]) => <li key={text} className="relative flex items-center gap-3"><span className={`size-2.25 rounded-full ring-4 ring-background ${color}`} />{text}</li>)}
        </ol>
      </motion.div>
      <p className="mt-5 text-base leading-7">Penjualan turun 8% karena kopi susu habis selama empat hari.</p>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0, max: 1, step: 0.05, default: 0.3, unit: ' detik' },
} satisfies Controls

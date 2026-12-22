import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Check } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

const steps = [
  { name: 'Alamat', text: 'Ke mana pesanan dikirim?', color: 'bg-chart-3' },
  { name: 'Bayar', text: 'Pilih cara pembayaran.', color: 'bg-chart-4' },
  { name: 'Tinjau', text: 'Periksa lagi sebelum memesan.', color: 'bg-chart-2' },
]

export default function Wizard({ distance = 40 }) {
  const [[step, direction], go] = useState([0, 1])
  return (
    <div className="w-full max-w-80 rounded-2xl border bg-card p-5 text-sm">
      <ol className="flex items-center">
        {steps.map((item, i) => (
          <li key={item.name} aria-current={i === step ? 'step' : undefined} className={`flex items-center ${i ? 'flex-1' : ''}`}>
            {i > 0 && <span className="mx-2 h-0.5 flex-1 overflow-hidden rounded bg-muted"><motion.span initial={false} animate={{ scaleX: i <= step ? 1 : 0 }} className={`block h-full origin-left ${item.color}`} /></span>}
            <span className={`grid size-7 place-items-center rounded-full border text-xs font-medium ${i <= step ? 'border-foreground' : 'border-input text-muted-foreground'}`}>{i < step ? <Check className="size-3.5" /> : i + 1}</span>
          </li>
        ))}
      </ol>
      <div className="relative h-20 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={{ in: (d: number) => ({ x: d * distance, opacity: 0 }), on: { x: 0, opacity: 1 }, out: (d: number) => ({ x: -d * distance, opacity: 0 }) }}
            initial="in"
            animate="on"
            exit="out"
            transition={{ duration: 0.22 }}
            className="absolute inset-0 pt-5"
          >
            <p className="font-medium">{steps[step].name}</p>
            <p className="mt-1 text-muted-foreground">{steps[step].text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex justify-between font-medium">
        <button disabled={step === 0} onClick={() => go([step - 1, -1])} className="h-9 disabled:opacity-30">Kembali</button>
        <button onClick={() => go(step < 2 ? [step + 1, 1] : [0, -1])} className="h-9 rounded-full bg-primary px-4 text-primary-foreground">{step < 2 ? 'Lanjut' : 'Mulai lagi'}</button>
      </div>
    </div>
  )
}

export const controls = {
  distance: { type: 'range', label: 'Jarak geser', min: 0, max: 120, step: 10, default: 40, unit: ' px' },
} satisfies Controls

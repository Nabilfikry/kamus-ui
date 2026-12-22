import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const steps = [
  { name: 'Cari', text: 'Temukan catatan lewat isinya.', color: 'bg-chart-1' },
  { name: 'Tulis', text: 'Mulai catatan baru di sini.', color: 'bg-chart-2' },
  { name: 'Arsip', text: 'Catatan lama tersimpan rapi.', color: 'bg-chart-5' },
]

export default function CoachMark({ darkness = 60 }) {
  const [step, setStep] = useState<number | null>(0)
  return (
    <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border bg-card p-4 text-sm">
      <div className="grid grid-cols-3 gap-3">
        {steps.map((item, i) => (
          <div key={item.name} className="relative grid h-20 place-items-center rounded-xl bg-background">
            <span className="flex flex-col items-center gap-2"><span className={`size-5 rounded-md ${item.color}`} />{item.name}</span>
            {step === i && (
              <motion.span layoutId="sorot" style={{ borderRadius: 12, boxShadow: `0 0 0 40rem rgb(0 0 0 / ${darkness / 100})` }} className="absolute inset-0 outline-2 outline-white" />
            )}
          </div>
        ))}
      </div>
      <div className="relative z-1 mt-4 min-h-24">
        {step === null ? (
          <button onClick={() => setStep(0)} className="text-link">Mulai tur lagi</button>
        ) : (
          <div role="dialog" aria-label={`Petunjuk ${step + 1} dari ${steps.length}`} className="rounded-xl border bg-popover p-4">
            <p>{steps[step].text}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{step + 1} dari {steps.length}</span>
              <span className="flex gap-3">
                <button onClick={() => setStep(null)} className="text-muted-foreground">Lewati</button>
                <button onClick={() => setStep(step < steps.length - 1 ? step + 1 : null)} className="font-medium text-link">{step < steps.length - 1 ? 'Lanjut' : 'Selesai'}</button>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export const controls = {
  darkness: { type: 'range', label: 'Kegelapan', min: 20, max: 90, step: 5, default: 60, unit: ' %' },
} satisfies Controls

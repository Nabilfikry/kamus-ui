import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

export default function FocusRing({ gap = 4, duration = 0.18, color = '#f59e0b' }) {
  const [focused, setFocused] = useState('Nama')
  return (
    <form onSubmit={(e) => e.preventDefault()} className="grid w-full max-w-xs grid-cols-2 gap-4">
      {[['Nama', 'col-span-2'], ['Kota', ''], ['Kode pos', ''], ['Kirim', 'col-span-2']].map(([name, span]) => (
        <div key={name} onFocus={() => setFocused(name)} className={`relative ${span}`}>
          {focused === name && <motion.span aria-hidden layoutId="fokus" transition={{ duration }} style={{ inset: -gap, borderColor: color, borderRadius: 12 + gap }} className="pointer-events-none absolute border-[3px]" />}
          {name === 'Kirim' ? <button className="h-12 w-full rounded-xl bg-foreground font-semibold text-background outline-none">Kirim</button> : <input aria-label={name} placeholder={name} className="h-12 w-full min-w-0 rounded-xl border border-input bg-card px-4 outline-none" />}
        </div>
      ))}
    </form>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak garis', min: 0, max: 10, step: 1, default: 4, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0, max: 0.8, step: 0.02, default: 0.18, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#f59e0b' },
} satisfies Controls

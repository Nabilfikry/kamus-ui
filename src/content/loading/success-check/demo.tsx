import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

export default function SuccessCheck({ wait = 1200, duration = 0.45, color = '#22c55e' }) {
  const [done, setDone] = useState(false)
  useEffect(() => { if (done) return; const id = setTimeout(() => setDone(true), wait); return () => clearTimeout(id) }, [done, wait])
  return (
    <button onClick={() => setDone(false)} className="grid justify-items-center gap-5">
      <motion.svg viewBox="0 0 100 100" aria-hidden animate={{ rotate: done ? 0 : 360 }} transition={done ? { duration: 0.2 } : { duration: 0.9, repeat: Infinity, ease: 'linear' }} className="size-36" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="50" cy="50" r="42" stroke="var(--muted)" />
        <motion.circle cx="50" cy="50" r="42" stroke={done ? color : 'var(--foreground)'} initial={false} animate={{ pathLength: done ? 1 : 0.25 }} transition={{ duration }} />
        {done && <motion.path d="M31 52L45 66L70 38" stroke={color} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: duration * 0.7, duration: duration * 0.8, ease: 'easeOut' }} />}
      </motion.svg>
      <span aria-live="polite" className="text-xl font-semibold">{done ? 'Pembayaran diterima' : 'Memproses pembayaran'}</span>
      <span className="text-sm text-link">Ulangi</span>
    </button>
  )
}

export const controls = {
  wait: { type: 'range', label: 'Lama proses', min: 300, max: 4000, step: 100, default: 1200, unit: ' ms' },
  duration: { type: 'range', label: 'Durasi gambar', min: 0.15, max: 1.5, step: 0.05, default: 0.45, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#22c55e' },
} satisfies Controls

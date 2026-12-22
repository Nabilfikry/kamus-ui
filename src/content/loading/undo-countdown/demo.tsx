import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

export default function UndoCountdown({ seconds = 6, color = '#8b5cf6' }) {
  const [left, setLeft] = useState<number>(seconds)
  const [state, setState] = useState<'jalan' | 'batal' | 'kirim'>('jalan')
  useEffect(() => { setLeft(seconds) }, [seconds])
  useEffect(() => { if (state !== 'jalan') return; const id = setTimeout(() => (left <= 1 ? setState('kirim') : setLeft(left - 1)), 1000); return () => clearTimeout(id) }, [left, state])
  const again = () => { setLeft(seconds); setState('jalan') }
  return (
    <div role="status" className="flex w-full max-w-sm items-center gap-4 rounded-2xl border bg-card p-4">
      <span className="relative grid size-12 shrink-0 place-items-center font-semibold tabular-nums">
        <svg viewBox="0 0 48 48" aria-hidden className="absolute inset-0 -rotate-90" fill="none" strokeWidth="4"><circle cx="24" cy="24" r="21" stroke="var(--muted)" /><motion.circle cx="24" cy="24" r="21" stroke={color} strokeLinecap="round" animate={{ pathLength: state === 'jalan' ? (left - 1) / seconds : 0 }} transition={{ duration: 1, ease: 'linear' }} /></svg>
        {state === 'jalan' ? left : ''}
      </span>
      <p className="flex-1 font-medium">{state === 'jalan' ? 'Surel akan dikirim' : state === 'batal' ? 'Pengiriman dibatalkan' : 'Surel terkirim'}</p>
      <button onClick={state === 'jalan' ? () => setState('batal') : again} className="rounded-full bg-muted px-4 py-2 text-sm font-semibold">{state === 'jalan' ? 'Batalkan' : 'Ulangi'}</button>
    </div>
  )
}

export const controls = {
  seconds: { type: 'range', label: 'Waktu', min: 3, max: 15, step: 1, default: 6, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#8b5cf6' },
} satisfies Controls

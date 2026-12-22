import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

const phrases = ['resep dari isi kulkas.', 'surat untuk pemilik kos.', 'rencana jalan ke Dieng.']

export default function Typewriter({ speed = 60, pause = 1400, cursor = true }) {
  const [{ index, length, erasing }, set] = useState({ index: 0, length: 0, erasing: false })
  const phrase = phrases[index]
  useEffect(() => {
    const full = length === phrase.length && !erasing
    const id = setTimeout(() => {
      if (full) set({ index, length, erasing: true })
      else if (erasing && length === 0) set({ index: (index + 1) % phrases.length, length: 0, erasing: false })
      else set({ index, length: length + (erasing ? -1 : 1), erasing })
    }, full ? pause : erasing ? speed / 2 : speed * (0.6 + Math.random() * 0.8))
    return () => clearTimeout(id)
  }, [index, length, erasing, phrase, speed, pause])
  return (
    <p className="min-h-24 w-full max-w-sm text-3xl leading-snug font-semibold tracking-tight">
      <span className="sr-only">Buatkan {phrases.join(', atau ')}</span>
      <span aria-hidden>Buatkan <span className="text-chart-2">{phrase.slice(0, length)}</span>{cursor && <span className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-1 animate-pulse bg-foreground" />}</span>
    </p>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan ketik', min: 15, max: 200, step: 5, default: 60, unit: ' ms' },
  pause: { type: 'range', label: 'Lama berhenti', min: 200, max: 4000, step: 100, default: 1400, unit: ' ms' },
  cursor: { type: 'toggle', label: 'Kursor', default: true },
} satisfies Controls

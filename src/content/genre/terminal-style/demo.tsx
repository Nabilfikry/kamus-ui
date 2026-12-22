import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const answers: Record<string, string> = { bantuan: 'coba: karya, kontak, bersih', karya: 'peta-hujan   radio-mini   kebun.sh', kontak: 'surat@contoh.id' }

export default function TerminalStyle({ color = '#4ade80', scanlines = true, glow = 6 }) {
  const [log, setLog] = useState<[string, string][]>([['bantuan', answers.bantuan]])
  return (
    <section style={{ color, textShadow: glow ? `0 0 ${glow}px ${color}` : undefined }} className="relative overflow-y-auto bg-[#030a05] p-6 font-mono">
      {scanlines && <span aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(transparent_0_2px,#0006_2px_4px)]" />}
      <pre aria-hidden className="text-[clamp(.5rem,2.2cqw,1rem)] leading-tight">{'█▀█ ▄▀█ █▄ █ █▀▀ █▀▀ ▄▀█\n█▀▄ █▀█ █ ▀█ █▄█ █▄█ █▀█'}</pre><h1 className="mt-3">Rangga, pembuat alat kecil</h1>
      <div aria-live="polite" className="mt-5 space-y-1">{log.map(([q, a], i) => <p key={i}>~ {q}<br />{a}</p>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); const input = e.currentTarget.elements.namedItem('cmd') as HTMLInputElement, q = input.value.trim(); if (q) setLog(q === 'bersih' ? [] : [...log, [q, answers[q] ?? `${q}: tidak dikenal, ketik bantuan`]]); input.value = '' }} className="mt-1 flex gap-2">~<input name="cmd" aria-label="Ketik perintah" autoComplete="off" placeholder="karya" className="grow bg-transparent caret-current outline-none placeholder:text-current placeholder:opacity-60" /></form>
    </section>
  )
}

export const controls = {
  color: { type: 'color', label: 'Warna', default: '#4ade80' },
  scanlines: { type: 'toggle', label: 'Garis layar', default: true },
  glow: { type: 'range', label: 'Pendar', min: 0, max: 20, step: 1, default: 6, unit: ' px' },
} satisfies Controls

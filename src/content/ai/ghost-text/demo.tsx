import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const endings = ['Terima kasih atas pesanan Anda.', 'Barang akan kami kirim besok pagi.', 'Selamat menikmati kopinya.']

export default function GhostText({ minimum = 2 }) {
  const [text, setText] = useState('Ter')
  const last = text.split(/(?<=[.] )/).at(-1) ?? ''
  const match = last.length >= minimum ? endings.find((e) => e.startsWith(last) && e !== last) : undefined
  const rest = match?.slice(last.length) ?? ''
  const box = 'p-3.5 text-base leading-7 whitespace-pre-wrap'
  return (
    <div className="w-full max-w-sm text-sm">
      <label htmlFor="balasan" className="font-medium">Balasan</label>
      <div className="relative mt-1.5 min-h-32 rounded-xl border border-input bg-card focus-within:border-chart-2">
        <p aria-hidden className={box}><span className="invisible">{text}</span><span className="text-muted-foreground">{rest}</span></p>
        <textarea
          id="balasan"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Tab' && rest) { e.preventDefault(); setText(text + rest + ' ') } }}
          className={`${box} absolute inset-0 size-full resize-none bg-transparent outline-none`}
        />
      </div>
      <p aria-live="polite" className="mt-2 h-5 text-muted-foreground">{rest ? 'Tekan Tab untuk memakai saran.' : 'Coba ketik "Ter", "Bar", atau "Sel".'}</p>
    </div>
  )
}

export const controls = {
  minimum: { type: 'range', label: 'Huruf minimum', min: 1, max: 6, step: 1, default: 2 },
} satisfies Controls

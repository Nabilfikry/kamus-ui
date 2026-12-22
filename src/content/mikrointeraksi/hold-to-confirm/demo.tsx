import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { Check, Trash2 } from 'lucide-react'

export default function HoldToConfirm({ duration = 1.4, color = '#dc2626' }) {
  const [holding, setHolding] = useState(false)
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  const start = () => { if (done || holding) return; setHolding(true); timer.current = window.setTimeout(() => { setDone(true); setHolding(false) }, duration * 1000) }
  const stop = () => { clearTimeout(timer.current); setHolding(false) }
  return (
    <div className="grid justify-items-center gap-4">
      <button onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && start()} onKeyUp={stop} onBlur={stop} onContextMenu={(e) => e.preventDefault()} style={{ borderColor: color }} className={`relative touch-none overflow-hidden rounded-full border-2 px-8 py-4 text-lg font-semibold transition-transform select-none ${holding ? 'scale-97' : ''}`}>
        <span className="flex items-center gap-3">{done ? <Check /> : <Trash2 />}{done ? 'Album dihapus' : 'Tahan untuk menghapus'}</span>
        <span aria-hidden style={{ background: color, clipPath: `inset(0 ${holding || done ? 0 : 100}% 0 0)`, transition: `clip-path ${holding ? duration : 0.2}s linear` }} className="absolute inset-0 flex items-center justify-center gap-3 text-white">{done ? <Check /> : <Trash2 />}{done ? 'Album dihapus' : 'Tahan untuk menghapus'}</span>
      </button>
      <button onClick={() => setDone(false)} className={`text-sm text-link ${done ? '' : 'invisible'}`}>Kembalikan</button>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Lama menahan', min: 0.5, max: 4, step: 0.1, default: 1.4, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#dc2626' },
} satisfies Controls

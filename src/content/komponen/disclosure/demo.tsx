import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Disclosure({ duration = 280 }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="w-full max-w-sm rounded-xl border bg-card p-5 text-sm">
      <p className="font-medium">Ongkos kirim Rp18.000</p>
      <div
        id="rincian"
        inert={!open}
        style={{ gridTemplateRows: open ? '1fr' : '0fr', transitionDuration: `${duration}ms` }}
        className="grid transition-[grid-template-rows] ease-out"
      >
        <p className="overflow-hidden leading-6 text-muted-foreground">
          <span className="block pt-2">Tarif dasar Rp12.000, asuransi Rp4.000, dan kemasan Rp2.000. Gratis untuk pesanan di atas Rp250.000.</span>
        </p>
      </div>
      <button aria-expanded={open} aria-controls="rincian" onClick={() => setOpen(!open)} className="mt-3 flex items-center gap-1 text-link">
        {open ? 'Tutup rincian' : 'Lihat rincian'}
        <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0, max: 800, step: 40, default: 280, unit: ' ms' },
} satisfies Controls

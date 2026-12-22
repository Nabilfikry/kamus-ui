import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const tabs = ['Semua', 'Kopi', 'Teh', 'Cokelat', 'Roti', 'Kue', 'Es krim', 'Camilan', 'Hadiah']

export default function ScrollableTabs({ fade = 36, gap = 8 }) {
  const [active, setActive] = useState('Teh')
  const mask = `linear-gradient(90deg,transparent,#000 ${fade}px,#000 calc(100% - ${fade}px),transparent)`
  return (
    <div role="tablist" aria-label="Kategori" style={{ gap, maskImage: mask, paddingInline: fade }} className="flex w-full max-w-80 overflow-x-auto py-2 text-sm [scrollbar-width:none]">
      {tabs.map((tab) => (
        <button key={tab} role="tab" aria-selected={active === tab} onClick={(e) => { setActive(tab); const el = e.currentTarget; el.parentElement!.scrollTo({ left: el.offsetLeft - el.parentElement!.offsetLeft - 120, behavior: 'smooth' }) }} className={`h-10 shrink-0 rounded-full border px-4 font-medium ${active === tab ? 'border-transparent bg-chart-3 text-black' : 'border-input hover:bg-muted'}`}>{tab}</button>
      ))}
    </div>
  )
}

export const controls = {
  fade: { type: 'range', label: 'Pudar tepi', min: 0, max: 80, step: 4, default: 36, unit: ' px' },
  gap: { type: 'range', label: 'Jarak', min: 0, max: 24, step: 2, default: 8, unit: ' px' },
} satisfies Controls

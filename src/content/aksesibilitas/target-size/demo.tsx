import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function TargetSize({ area = 44, icon = 20, show = true }) {
  const [hits, setHits] = useState(0)
  return (
    <div className="grid justify-items-center gap-6"><div className="flex gap-2">{['M5 12h14', 'M12 5v14M5 12h14', 'M6 6l12 12M18 6L6 18'].map((d, i) => <button key={d} aria-label={['Kurangi', 'Tambah', 'Hapus'][i]} onClick={() => setHits(hits + 1)} style={{ width: area, height: area, background: show ? `color-mix(in oklab, ${area < 24 ? '#dc2626' : area < 44 ? '#d97706' : '#16a34a'} 35%, transparent)` : undefined }} className="grid place-items-center rounded-lg"><svg aria-hidden viewBox="0 0 24 24" style={{ width: icon }} className="shrink-0 fill-none stroke-current stroke-2"><path d={d} /></svg></button>)}</div>
      <p role="status" className="text-center"><b>{area} px</b>, {area < 24 ? 'di bawah batas WCAG AA' : area < 44 ? 'memenuhi AA, masih sempit untuk jari' : 'nyaman untuk jari'}<br /><span className="text-muted-foreground">Kena {hits} kali</span></p></div>
  )
}

export const controls = {
  area: { type: 'range', label: 'Area ketuk', min: 12, max: 64, step: 2, default: 44, unit: ' px' },
  icon: { type: 'range', label: 'Ukuran ikon', min: 10, max: 32, step: 1, default: 20, unit: ' px' },
  show: { type: 'toggle', label: 'Perlihatkan area', default: true },
} satisfies Controls

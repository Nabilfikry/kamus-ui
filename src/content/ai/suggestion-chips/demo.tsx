import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const next: Record<string, string[]> = {
  Awal: ['Rencanakan menu seminggu', 'Resep tanpa oven', 'Hemat belanja dapur'],
  'Rencanakan menu seminggu': ['Buat daftar belanjanya', 'Ganti menu hari Rabu'],
  'Resep tanpa oven': ['Yang selesai 20 menit', 'Untuk dua orang'],
  'Hemat belanja dapur': ['Bahan yang tahan lama', 'Cara menyimpan sayur'],
}
const colors = ['border-chart-3', 'border-chart-2', 'border-chart-4']

export default function SuggestionChips({ stagger = 0.08 }) {
  const [asked, setAsked] = useState('Awal')
  return (
    <div className="flex h-56 w-full max-w-sm flex-col justify-end text-sm">
      {asked !== 'Awal' && <p className="mb-4 self-end rounded-2xl rounded-br-sm bg-chart-5/25 px-4 py-2.5">{asked}</p>}
      <div key={asked} className="flex flex-wrap gap-2">
        {(next[asked] ?? next.Awal).map((text, i) => (
          <motion.button key={text} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * stagger }} onClick={() => setAsked(text)} className={`rounded-full border px-4 py-2 hover:bg-muted ${colors[i]}`}>{text}</motion.button>
        ))}
      </div>
    </div>
  )
}

export const controls = {
  stagger: { type: 'range', label: 'Jeda', min: 0, max: 0.4, step: 0.02, default: 0.08, unit: ' detik' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { motion } from 'motion/react'

const looks = [{ background: '#fef3c7', color: '#451a03' }, { background: '#1e1b4b', color: '#e0e7ff' }]

export default function IrisWipe({ duration = 0.7, edge = 'halus' }) {
  const [{ step, at }, set] = useState({ step: 0, at: '85% 15%' })
  const flip = (e: React.MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget.parentElement!.getBoundingClientRect(), b = e.currentTarget.getBoundingClientRect()
    set({ step: step + 1, at: `${b.left - card.left + b.width / 2}px ${b.top - card.top + b.height / 2}px` })
  }
  const Face = ({ n }: { n: number }) => <><h3 className="text-4xl font-semibold tracking-tight">{n % 2 ? 'Malam' : 'Siang'}</h3><p className="mt-2">Tekan tombol di pojok.</p></>
  return (
    <div className="relative h-64 w-full max-w-sm overflow-hidden rounded-3xl">
      <div style={looks[(step + 1) % 2]} className="absolute inset-0 flex flex-col justify-end p-6"><Face n={step + 1} /></div>
      <motion.div key={step} initial={step ? { clipPath: `circle(0% at ${at})` } : false} animate={{ clipPath: `circle(150% at ${at})` }} transition={{ duration, ease: edge === 'halus' ? [0.4, 0, 0.2, 1] : 'linear' }} style={looks[step % 2]} className="absolute inset-0 flex flex-col justify-end p-6"><Face n={step} /></motion.div>
      <button onClick={flip} aria-label="Ganti tema" style={{ background: looks[step % 2].color, color: looks[step % 2].background }} className="absolute top-5 right-5 grid size-12 place-items-center rounded-full">{step % 2 ? <Sun /> : <Moon />}</button>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 2, step: 0.1, default: 0.7, unit: ' detik' },
  edge: { type: 'select', label: 'Laju', options: ['halus', 'linear'], default: 'halus' },
} satisfies Controls

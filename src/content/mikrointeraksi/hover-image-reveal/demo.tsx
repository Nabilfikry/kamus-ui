import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const works = [['Rumah Kayu', 'linear-gradient(135deg,#fbbf24,#78350f)'], ['Toko Buku', 'linear-gradient(135deg,#34d399,#064e3b)'], ['Galeri Batu', 'linear-gradient(135deg,#c4b5fd,#4c1d95)'], ['Kedai Teh', 'linear-gradient(135deg,#fda4af,#881337)']]

export default function HoverImageReveal({ size = 130, stiffness = 220 }) {
  const [active, setActive] = useState<number | null>(0)
  const px = useMotionValue(290), py = useMotionValue(60)
  const x = useSpring(px, { stiffness, damping: 24 }), y = useSpring(py, { stiffness, damping: 24 })
  return (
    <ul onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); px.set(e.clientX - b.left); py.set(e.clientY - b.top) }} onPointerLeave={() => setActive(null)} className="relative w-full max-w-sm">
      {works.map(([name], i) => <li key={name} onPointerEnter={() => setActive(i)} className="border-b"><a href="#karya" onClick={(e) => e.preventDefault()} onFocus={() => setActive(i)} className={`block py-4 text-3xl font-semibold tracking-tight transition-opacity ${active === null || active === i ? '' : 'opacity-40'}`}>{name}</a></li>)}
      <motion.span aria-hidden style={{ x, y, width: size, height: size * 1.2, marginLeft: -size / 2, marginTop: -size * 0.6 }} animate={{ scale: active === null ? 0 : 1 }} className="pointer-events-none absolute top-0 left-0 overflow-hidden rounded-xl"><motion.span animate={{ y: `${-(active ?? 0) * 100}%` }} transition={{ type: 'spring', stiffness: 260, damping: 30 }} className="block h-full">{works.map(([name, background]) => <span key={name} style={{ background }} className="block h-full" />)}</motion.span></motion.span>
    </ul>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran gambar', min: 70, max: 220, step: 10, default: 130, unit: ' px' },
  stiffness: { type: 'range', label: 'Kelincahan', min: 40, max: 600, step: 20, default: 220 },
} satisfies Controls

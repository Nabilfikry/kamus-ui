import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const friends = [['#fb7185', 'M10 50a40 40 0 0180 0v40H10z'], ['#fbbf24', 'M50 8L92 90H8z'], ['#34d399', 'M8 20h84v70H8z']]

export default function Playful({ bounce = 0.6, height = 46, sky = '#c4b5fd' }) {
  const [happy, setHappy] = useState<number | null>(null)
  return (
    <section style={{ background: sky }} className="flex flex-col justify-between overflow-hidden pt-8 text-center text-[#1e1b4b]">
      <h1 className="mx-auto max-w-[14ch] text-4xl leading-none font-extrabold tracking-tight sm:text-6xl">Camilan yang ikut tertawa</h1>
      <div className="flex items-end justify-center gap-3 px-4">{friends.map(([c, d], i) => <motion.button key={c} aria-label={`Sapa teman ${i + 1}`} onPointerEnter={() => setHappy(i)} onPointerLeave={() => setHappy(null)} onClick={() => setHappy(happy === i ? null : i)} animate={{ y: happy === i ? -height : 12, scaleY: happy === i ? 1.08 : 1 }} transition={{ type: 'spring', bounce, duration: 0.7 }} className="w-1/3 max-w-52 origin-bottom"><svg aria-hidden viewBox="0 0 100 100" className="overflow-visible"><path d={d} fill={c} stroke={c} strokeWidth="14" strokeLinejoin="round" /><path d="M20 90h60v60H20z" fill={c} /><g fill="#1e1b4b"><circle cx="38" cy="58" r="5" /><circle cx="62" cy="58" r="5" /></g><motion.path animate={{ d: happy === i ? 'M36 68Q50 92 64 68Z' : 'M40 72Q50 77 60 72Z' }} fill="#1e1b4b" /></svg></motion.button>)}</div>
    </section>
  )
}

export const controls = {
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.9, step: 0.05, default: 0.6 },
  height: { type: 'range', label: 'Tinggi lompat', min: 0, max: 100, step: 2, default: 46, unit: ' px' },
  sky: { type: 'color', label: 'Warna latar', default: '#c4b5fd' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const items = ['Rasa', 'Resep', 'Toko', 'Tanya']

export default function GooeyNav({ goo = 10, lag = 0.55 }) {
  const [active, setActive] = useState(0)
  const blob = 'absolute top-0 h-11 w-20 rounded-full bg-chart-4'
  return (
    <nav aria-label="Utama" className="relative">
      <svg aria-hidden className="absolute size-0">
        <filter id="kental">
          <feGaussianBlur in="SourceGraphic" stdDeviation={goo} />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
        </filter>
      </svg>
      <div aria-hidden className="absolute -inset-6" style={{ filter: 'url(#kental)' }}>
        <div className="absolute inset-6">
          <motion.span animate={{ x: active * 80 }} transition={{ type: 'spring', duration: 0.45, bounce: 0.25 }} className={blob} />
          <motion.span animate={{ x: active * 80 }} transition={{ type: 'spring', duration: 0.45 + lag, bounce: 0.1 }} className={`${blob} scale-75`} />
        </div>
      </div>
      <ul className="relative flex text-sm font-medium">
        {items.map((name, i) => (
          <li key={name}><button aria-current={i === active ? 'page' : undefined} onClick={() => setActive(i)} className={`h-11 w-20 rounded-full transition-colors ${i === active ? 'text-black' : ''}`}>{name}</button></li>
        ))}
      </ul>
    </nav>
  )
}

export const controls = {
  goo: { type: 'range', label: 'Kekentalan', min: 2, max: 18, step: 1, default: 10 },
  lag: { type: 'range', label: 'Jeda ekor', min: 0, max: 1.5, step: 0.05, default: 0.55, unit: ' detik' },
} satisfies Controls

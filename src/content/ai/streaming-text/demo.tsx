import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const words = 'Kontras yang baik membuat teks terbaca di bawah sinar matahari. Mulailah dari warna latar, lalu cari warna teks dengan rasio minimal 4,5 banding 1.'.split(' ')

export default function StreamingText({ speed = 14, fade = 0.35 }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (count >= words.length) return
    const id = setTimeout(() => setCount((n) => n + 1), 1000 / speed)
    return () => clearTimeout(id)
  }, [count, speed])
  const done = count >= words.length
  return (
    <div className="w-full max-w-sm">
      <p aria-hidden={!done} className="min-h-36 text-lg leading-8">
        {words.slice(0, count).map((word, i) => <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: fade }}>{word} </motion.span>)}
        {!done && <span className="inline-block size-3.5 translate-y-0.5 rounded-full bg-chart-4" />}
      </p>
      <button disabled={!done} onClick={() => setCount(0)} className="mt-3 text-sm text-link disabled:opacity-0">Ulangi</button>
    </div>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kata per detik', min: 3, max: 40, step: 1, default: 14 },
  fade: { type: 'range', label: 'Lama pudar', min: 0, max: 1, step: 0.05, default: 0.35, unit: ' detik' },
} satisfies Controls

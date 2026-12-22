import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const versions = [
  { ask: 'Buat poster kopi', bg: '#7c2d12', title: 'Kopi Pagi', size: '1.6rem' },
  { ask: 'Lebih cerah', bg: '#d97706', title: 'Kopi Pagi', size: '1.6rem' },
  { ask: 'Judul lebih besar', bg: '#d97706', title: 'Kopi Pagi', size: '2.6rem' },
]

export default function ArtifactPanel({ chat = 42 }) {
  const [at, setAt] = useState(0)
  const { bg, title, size } = versions[at]
  return (
    <div className="flex h-full text-sm">
      <div style={{ width: `${chat}%` }} className="flex flex-col justify-end gap-2 border-r p-4">
        {versions.slice(0, at + 1).map(({ ask }, i) => <motion.button key={ask} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onClick={() => setAt(i)} className="self-end rounded-2xl rounded-br-sm bg-chart-5/25 px-3.5 py-2 text-left">{ask}</motion.button>)}
        <button onClick={() => setAt((at + 1) % 3)} className="mt-3 rounded-full border border-input px-4 py-2 text-left hover:bg-muted">{at < 2 ? versions[at + 1].ask : 'Mulai lagi'}</button>
      </div>
      <div className="grid min-w-0 flex-1 place-items-center bg-card p-5">
        <AnimatePresence mode="wait">
          <motion.div key={at} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} style={{ background: bg }} className="flex aspect-3/4 h-full max-h-80 max-w-full flex-col justify-between overflow-hidden rounded-lg p-4 text-white">
            <span className="size-14 rounded-full bg-[#fef3c7]" />
            <b style={{ fontSize: size }} className="leading-none font-bold tracking-tight">{title}</b>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export const controls = {
  chat: { type: 'range', label: 'Lebar percakapan', min: 25, max: 60, step: 1, default: 42, unit: ' %' },
} satisfies Controls

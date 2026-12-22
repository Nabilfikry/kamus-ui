import { useState } from 'react'
import { motion } from 'motion/react'

const patterns = [
  { name: 'Ketuk', pattern: [15], color: 'var(--chart-1)' },
  { name: 'Berhasil', pattern: [20, 60, 40], color: 'var(--chart-2)' },
  { name: 'Peringatan', pattern: [40, 60, 40], color: 'var(--chart-3)' },
  { name: 'Gagal', pattern: [60, 40, 60, 40, 90], color: 'var(--chart-4)' },
]

export default function HapticFeedback() {
  const [run, setRun] = useState(0)
  const [active, setActive] = useState(1)
  const { pattern, color } = patterns[active]
  return (
    <div className="text-center text-sm">
      <motion.div key={run} animate={run ? { x: pattern.flatMap((ms, i) => (i % 2 ? [0] : [-ms / 10, ms / 10])).concat(0) } : undefined} transition={{ duration: pattern.reduce((a, b) => a + b, 0) / 400 }} className="mx-auto flex h-28 items-center justify-center gap-1.5 rounded-3xl border bg-card">
        {pattern.map((ms, i) => <span key={i} style={{ width: ms / 2, height: i % 2 ? 3 : 14 + ms / 2, background: i % 2 ? 'var(--input)' : color }} className="rounded-full" />)}
      </motion.div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">{patterns.map(({ name, pattern: p }, i) => <button key={name} aria-pressed={i === active} onClick={() => { setActive(i); setRun(run + 1); navigator.vibrate?.(p) }} className={`h-10 rounded-full px-4 ${i === active ? 'bg-accent' : 'bg-muted'}`}>{name}</button>)}</div>
    </div>
  )
}

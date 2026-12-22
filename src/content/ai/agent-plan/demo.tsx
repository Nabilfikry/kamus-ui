import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const tasks = ['Kumpulkan 40 ulasan', 'Kelompokkan keluhan', 'Hitung yang paling sering', 'Tulis ringkasan']

export default function AgentPlan({ seconds = 1.3 }) {
  const [done, setDone] = useState(1)
  const [running, setRunning] = useState(true)
  useEffect(() => {
    if (!running || done >= tasks.length) return
    const id = setTimeout(() => setDone((d) => d + 1), seconds * 1000)
    return () => clearTimeout(id)
  }, [done, running, seconds])
  return (
    <div className="w-full max-w-80 rounded-2xl border bg-card p-5 text-sm">
      <div className="flex justify-between"><b className="font-medium">Ringkas ulasan</b><span className="text-muted-foreground tabular-nums">{done}/{tasks.length}</span></div>
      <div className="my-4 h-1.5 overflow-hidden rounded-full bg-muted"><motion.div animate={{ width: `${(done / tasks.length) * 100}%` }} className="h-full bg-chart-2" /></div>
      <ol className="space-y-3">
        {tasks.map((task, i) => (
          <li key={task} aria-current={i === done ? 'step' : undefined} className="flex items-center gap-3">
            <svg viewBox="0 0 20 20" className={`size-5 rounded-full border-2 ${i < done ? 'border-chart-2 bg-chart-2' : i === done ? 'border-chart-3' : 'border-input'}`}>{i < done && <motion.path d="M5 10.5l3.2 3.2L15 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} fill="none" stroke="#fff" strokeWidth="2.4" />}</svg>
            <span className={i < done ? 'text-muted-foreground line-through' : ''}>{task}</span>
          </li>
        ))}
      </ol>
      <button onClick={() => { if (done >= tasks.length) { setDone(0); setRunning(true) } else setRunning(!running) }} className="mt-5 text-link">{done >= tasks.length ? 'Ulangi' : running ? 'Jeda' : 'Lanjutkan'}</button>
    </div>
  )
}

export const controls = {
  seconds: { type: 'range', label: 'Lama per langkah', min: 0.4, max: 4, step: 0.1, default: 1.3, unit: ' detik' },
} satisfies Controls

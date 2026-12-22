import type { Controls } from '@/lib/controls'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate } from 'motion/react'

const stats = [{ to: 1280, label: 'pohon ditanam', color: 'text-chart-6' }, { to: 47, label: 'desa', color: 'text-chart-3' }, { to: 96, label: '% tumbuh', color: 'text-chart-2' }]

/** Memutar ulang animasi saat tombolnya diklik. */
function Replay({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0)
  return (
    <div className="grid w-full justify-items-center gap-7 text-center">
      <div key={run} className="max-w-full">{children}</div>
      <button onClick={() => setRun(run + 1)} className="rounded-full border px-4 py-1.5 text-sm font-medium hover:bg-muted">Putar lagi</button>
    </div>
  )
}

function Count({ to, duration }: { to: number; duration: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current!
    const controls = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { el.textContent = Math.round(v).toLocaleString('id-ID') } })
    return () => controls.stop()
  }, [to, duration])
  return <span ref={ref} aria-hidden className="tabular-nums">0</span>
}

export default function CountUp({ duration = 1.6 }) {
  return (
    <Replay>
      <dl className="grid grid-cols-3 gap-6">
        {stats.map(({ to, label, color }) => <div key={label} className="flex flex-col-reverse"><dt className="text-sm text-muted-foreground">{label}</dt><dd className={`text-4xl font-semibold tracking-tight sm:text-5xl ${color}`}><span className="sr-only">{to}</span><Count to={to} duration={duration} /></dd></div>)}
      </dl>
    </Replay>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.3, max: 5, step: 0.1, default: 1.6, unit: ' detik' },
} satisfies Controls

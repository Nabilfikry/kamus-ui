import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'

const parts = [['Biji', 'bg-chart-3'], ['Giling', 'bg-chart-4'], ['Seduh', 'bg-chart-2'], ['Saji', 'bg-chart-5']]

export default function Scrollspy({ line = 80 }) {
  const box = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const sync = () => {
    const top = box.current!.getBoundingClientRect().top + line
    const passed = [...box.current!.querySelectorAll('section')].filter((el) => el.getBoundingClientRect().top <= top)
    setActive(Math.max(0, passed.length - 1))
  }
  return (
    <div className="flex h-full">
      <nav aria-label="Daftar isi" className="w-28 shrink-0 p-5 text-sm">
        {parts.map(([name], i) => (
          <button key={name} aria-current={i === active ? 'location' : undefined} onClick={() => { const el = box.current!; el.scrollTo({ top: el.querySelectorAll('section')[i].offsetTop - el.offsetTop, behavior: 'smooth' }) }} className={`block w-full border-l-2 py-1.5 pl-3 text-left transition-colors ${i === active ? 'border-chart-4 font-medium' : 'text-muted-foreground'}`}>{name}</button>
        ))}
      </nav>
      <div ref={box} tabIndex={0} onScroll={sync} className="min-w-0 flex-1 overflow-y-auto pr-5">
        {parts.map(([name, color]) => (
          <section key={name} className="py-5"><h3 className="mb-3 text-xl font-semibold">{name}</h3><div className={`h-40 rounded-2xl ${color}`} />{[95, 80, 60].map((w) => <div key={w} style={{ width: `${w}%` }} className="mt-3 h-2.5 rounded bg-muted" />)}</section>
        ))}
        <div className="h-32" />
      </div>
    </div>
  )
}

export const controls = {
  line: { type: 'range', label: 'Garis acuan', min: 0, max: 250, step: 10, default: 80, unit: ' px' },
} satisfies Controls

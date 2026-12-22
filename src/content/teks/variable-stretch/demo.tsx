import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const rows = [['GOYANG', '--chart-4'], ['TERUS', '--chart-3'], ['MALAM', '--chart-2']]

export default function KineticStretch({ speed = 1.2, stretch = 3 }) {
  const root = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lines = [...root.current!.children] as HTMLElement[]
    let frame = requestAnimationFrame(function tick(now) {
      lines.forEach((line, r) => [...line.children].forEach((char, i) => { (char as HTMLElement).style.flexGrow = `${1 + (stretch - 1) * (Math.sin((now / 1000) * speed * 2 + i * 0.9 + r * 2) * 0.5 + 0.5) ** 2 * 2}` }))
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [speed, stretch])
  return (
    <h2 ref={root} aria-label="Goyang terus malam" className="w-full max-w-md space-y-1.5">
      {rows.map(([word, color]) => (
        <span key={word} aria-hidden className="flex h-20 gap-1">{[...word].map((char, i) => <svg key={i} viewBox="0 0 60 80" preserveAspectRatio="none" style={{ background: `var(${color})` }} className="h-full w-0 min-w-0 flex-1 rounded-md"><text x="30" y="68" textAnchor="middle" fontSize="80" fontWeight="900" textLength="50" lengthAdjust="spacingAndGlyphs" fill="black">{char}</text></svg>)}</span>
      ))}
    </h2>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0.2, max: 4, step: 0.1, default: 1.2 },
  stretch: { type: 'range', label: 'Kelenturan', min: 1, max: 8, step: 0.5, default: 3 },
} satisfies Controls

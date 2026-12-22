import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const phrase = 'segar setiap pagi ✦ '

export default function CurvedLoop({ speed = 40, curve = 90 }) {
  const path = useRef<SVGTextPathElement>(null)
  const measure = useRef<SVGTextElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const width = measure.current!.getComputedTextLength(), start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      path.current?.setAttribute('startOffset', `${-(((now - start) / 1000) * speed) % width}`)
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [speed])
  return (
    <svg viewBox="0 0 600 240" role="img" aria-label={phrase} className="w-full max-w-xl overflow-hidden text-[46px] font-bold whitespace-pre">
      <text ref={measure} aria-hidden visibility="hidden" xmlSpace="preserve">{phrase}</text>
      <path id="lengkung" d={`M-60 ${125 + curve / 2}Q300 ${125 - curve} 660 ${125 + curve / 2}`} fill="none" />
      <path d={`M-60 ${110 + curve / 2}Q300 ${110 - curve} 660 ${110 + curve / 2}`} fill="none" stroke="var(--chart-6)" strokeWidth="70" />
      <text fill="#052e16" xmlSpace="preserve"><textPath ref={path} href="#lengkung">{phrase.repeat(6)}</textPath></text>
    </svg>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 200, step: 5, default: 40, unit: ' px/detik' },
  curve: { type: 'range', label: 'Lengkungan', min: -120, max: 160, step: 10, default: 90 },
} satisfies Controls

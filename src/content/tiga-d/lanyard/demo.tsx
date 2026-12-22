import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const count = 12

export default function Lanyard({ gravity = 0.6, stiffness = 12 }) {
  const root = useRef<SVGSVGElement>(null), rope = useRef<SVGPathElement>(null), card = useRef<SVGGElement>(null)
  useEffect(() => {
    const pts = Array.from({ length: count }, (_, i) => ({ x: 200 + i * 9, y: i * 9, ox: 200 + i * 9, oy: i * 9 }))
    let grab: { x: number; y: number } | null = null
    const svg = root.current!, handle = card.current!
    const at = (e: PointerEvent) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
    const down = (e: PointerEvent) => { handle.setPointerCapture(e.pointerId); grab = at(e) }, move = (e: PointerEvent) => { if (grab) grab = at(e) }, up = () => { grab = null }
    handle.addEventListener('pointerdown', down); handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up)
    let frame = requestAnimationFrame(function tick() {
      const last = pts[count - 1]
      pts.forEach((p, i) => { if (!i) return; const vx = (p.x - p.ox) * 0.985, vy = (p.y - p.oy) * 0.985; p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + gravity * (i === count - 1 ? 1.6 : 1) })
      if (grab) { last.x = grab.x; last.y = grab.y - 40 }
      for (let k = 0; k < stiffness; k++) for (let i = 1; i < count; i++) { const a = pts[i - 1], b = pts[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, push = (d - 11) / d; if (i > 1) { a.x += dx * push * 0.5; a.y += dy * push * 0.5 } const share = i === 1 ? 1 : 0.5; b.x -= dx * push * share; b.y -= dy * push * share }
      rope.current!.setAttribute('d', `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`)
      const prev = pts[count - 3], angle = Math.atan2(last.x - prev.x, last.y - prev.y) * -57.3
      handle.setAttribute('transform', `translate(${last.x} ${last.y}) rotate(${angle})`)
      frame = requestAnimationFrame(tick)
    })
    return () => { cancelAnimationFrame(frame); handle.removeEventListener('pointerdown', down); handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up) }
  }, [gravity, stiffness])
  return (
    <svg ref={root} viewBox="0 0 400 360" role="img" aria-label="Kartu peserta bernama Sekar yang tergantung pada tali" className="h-96 max-w-full">
      <path ref={rope} fill="none" stroke="var(--chart-3)" strokeWidth="11" strokeLinejoin="round" />
      <g ref={card} className="cursor-grab touch-none active:cursor-grabbing"><rect x="-9" y="-6" width="18" height="20" rx="4" fill="#a1a1aa" /><rect x="-62" y="10" width="124" height="168" rx="14" fill="#fafaf9" /><rect x="-62" y="10" width="124" height="52" rx="14" fill="#0f766e" /><rect x="-62" y="44" width="124" height="20" fill="#0f766e" /><circle cx="0" cy="78" r="30" fill="#fb7185" stroke="#fafaf9" strokeWidth="5" /><text y="134" textAnchor="middle" fontSize="20" fontWeight="700" fill="#1c1917">Sekar</text><text y="154" textAnchor="middle" fontSize="12" fill="#57534e">Pembicara</text></g>
    </svg>
  )
}

export const controls = {
  gravity: { type: 'range', label: 'Gravitasi', min: 0.1, max: 2, step: 0.1, default: 0.6 },
  stiffness: { type: 'range', label: 'Kekakuan tali', min: 2, max: 40, step: 1, default: 12 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function Y2k({ horizon = 50, spin = 14, sky = '#f472b6' }) {
  return (
    <section style={{ background: `radial-gradient(circle at 30% 20%, #e0f2fe, ${sky} 55%, #6d28d9)` }} className="relative grid place-items-center overflow-hidden">
      <style>{'@keyframes putar { to { rotate: 360deg } }'}</style>
      <svg aria-hidden viewBox="0 0 400 300" className="absolute size-full"><g fill="none" stroke="#f0f9ff" strokeWidth="3">{[0, 60, 120].map((a) => <ellipse key={a} cx="200" cy="150" rx="180" ry="54" transform={`rotate(${a} 200 150)`} />)}</g>{[[60, 60, 26], [340, 230, 34], [320, 60, 16], [84, 240, 14]].map(([x, y, s]) => <path key={x} d={`M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`} fill="white" style={{ transformOrigin: `${x}px ${y}px`, animation: spin ? `putar ${spin}s linear infinite` : undefined }} />)}</svg>
      <h1 style={{ backgroundImage: `linear-gradient(#f8fafc, #93c5fd ${horizon - 14}%, #1e293b ${horizon}%, #94a3b8 ${horizon + 3}%, #f8fafc 85%)`, WebkitTextStroke: '1.5px #1e1b4b' }} className="relative bg-clip-text px-3 text-[clamp(4rem,22cqw,11rem)] leading-none font-black tracking-tighter text-transparent italic">pixie</h1>
    </section>
  )
}

export const controls = {
  horizon: { type: 'range', label: 'Garis cakrawala', min: 25, max: 75, step: 1, default: 50, unit: '%' },
  spin: { type: 'range', label: 'Putaran bintang', min: 0, max: 40, step: 1, default: 14, unit: ' detik' },
  sky: { type: 'color', label: 'Warna', default: '#f472b6' },
} satisfies Controls
